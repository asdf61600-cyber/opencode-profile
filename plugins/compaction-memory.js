// compaction.memory: keep durable notes of a session across context compaction.
//
// Why: OpenCode summarizes the transcript when the context fills up, and the
// summary reliably loses what matters most — file paths, commands, decisions and
// open ends. This plugin records those *before* the summary is produced and
// leaves a short pointer in the session instructions, so the agent can read the
// detail back instead of guessing.
//
// Cumulative on purpose: after a compaction the transcript holds the *summary*,
// not the original detail. A per-compaction snapshot would therefore lose
// everything from before the previous one. State is merged per session instead,
// so paths and instructions survive repeated compactions.
//
// Hook used: session.hook("compaction") — runs with the transcript being
// summarized, before OpenCode appends its own summary prompt. See
// https://opencode.ai/docs/build/plugins/server/#model-requests
import { mkdir, readFile, readdir, rm, stat, writeFile } from "node:fs/promises"
import { homedir } from "node:os"
import { join } from "node:path"

const DIR = join(homedir(), ".config", "opencode", "compaction-snapshots")
const ENTRY_KEY = "compaction-snapshot"
const MAX_FILES = 60
const MAX_DIRS = 30
const MAX_TOOLS = 30
const MAX_USER = 12
const MAX_AGE_DAYS = 60

const str = (v) => (typeof v === "string" ? v : "")
const clip = (s, n) => (s.length <= n ? s : s.slice(0, n) + " …")
const safeName = (s) => s.replace(/[^A-Za-z0-9_-]/g, "_")

// A snapshot must never take the session down with it.
const safe = (fn) => async (...args) => {
  try {
    return await fn(...args)
  } catch (error) {
    console.error(`[compaction-memory] ${error?.message ?? error}`)
  }
}

const partText = (part) => {
  if (typeof part === "string") return part
  if (!part || typeof part !== "object") return ""
  if (part.type === "text") return str(part.text)
  return ""
}

const toolName = (part) => {
  if (!part || typeof part !== "object") return ""
  const raw = part.tool ?? part.name ?? part.toolName
  if (typeof raw === "string") return raw
  if (raw && typeof raw === "object") return str(raw.name)
  return ""
}

const toolArg = (part) => {
  const input = part?.input ?? part?.args ?? part?.state?.input ?? {}
  if (!input || typeof input !== "object") return ""
  const pick =
    str(input.filePath) ||
    str(input.path) ||
    str(input.file) ||
    str(input.command) ||
    str(input.pattern) ||
    str(input.query)
  return clip(pick.replace(/\s+/g, " ").trim(), 160)
}

const dirOf = (path) => {
  const cut = Math.max(path.lastIndexOf("\\"), path.lastIndexOf("/"))
  return cut > 0 ? path.slice(0, cut) : ""
}

const collect = (messages) => {
  const files = []
  const dirs = []
  const tools = []
  const user = []

  for (const message of messages ?? []) {
    const info = message?.info ?? message ?? {}
    const role = str(info.role)
    const parts = message?.parts
    if (!Array.isArray(parts)) continue

    const said = []
    for (const part of parts) {
      const text = partText(part)
      if (text) said.push(text)

      const name = toolName(part)
      if (!name) continue
      const arg = toolArg(part)
      tools.push({ name, arg })
      if (!arg) continue
      if (/read|write|edit|patch|create|mv|rm|grep|glob/i.test(name) && /[\\/]/.test(arg)) {
        files.push({ path: arg, via: name })
        const dir = dirOf(arg)
        if (dir) dirs.push(dir)
      }
    }

    const body = said.join("\n").trim()
    if (body && role === "user") user.push(clip(body.replace(/\n+/g, " / "), 400))
  }

  return { files, dirs, tools, user }
}

// Newest N, de-duplicated by key, oldest dropped first.
const mergeList = (prev, next, key, cap) => {
  const seen = new Map()
  for (const item of [...(prev ?? []), ...next]) {
    const k = key(item)
    seen.delete(k)
    seen.set(k, item)
  }
  return [...seen.values()].slice(-cap)
}

const mergeState = (prev, next) => ({
  files: mergeList(prev?.files, next.files, (f) => f.path, MAX_FILES),
  dirs: mergeList(prev?.dirs, next.dirs, (d) => d, MAX_DIRS),
  tools: mergeList(prev?.tools, next.tools, (t) => `${t.name}|${t.arg}`, MAX_TOOLS),
  user: mergeList(prev?.user, next.user, (u) => u, MAX_USER),
  compactions: (prev?.compactions ?? 0) + 1,
  updated: new Date().toISOString(),
})

const render = (state, sessionID) => {
  const lines = [
    `# 会话快照（累计）`,
    ``,
    `- 会话：\`${sessionID}\``,
    `- 压缩次数：${state.compactions}`,
    `- 最后更新：${state.updated}`,
    `- 用途：上下文压缩后按需回读；路径、命令、未完成事项以此为准`,
    ``,
  ]

  if (state.files.length) {
    lines.push(`## 涉及的文件（${state.files.length}）`, ``)
    for (const { path, via } of state.files) lines.push(`- \`${path}\`  ← ${via}`)
    lines.push(``)
  }

  if (state.dirs.length) {
    lines.push(`## 涉及的目录（${state.dirs.length}）`, ``)
    for (const dir of state.dirs) lines.push(`- \`${dir}\``)
    lines.push(``)
  }

  if (state.tools.length) {
    lines.push(`## 最近的工具调用（${state.tools.length}）`, ``)
    for (const { name, arg } of state.tools) lines.push(`- ${name}${arg ? `: \`${arg}\`` : ""}`)
    lines.push(``)
  }

  if (state.user.length) {
    lines.push(`## 用户指令（最近 ${state.user.length} 条）`, ``)
    for (const said of state.user) lines.push(`- ${said}`)
    lines.push(``)
  }

  return lines.join("\n")
}

const pointer = (path) =>
  `本会话发生过上下文压缩。压缩前的累计快照（涉及文件、目录、最近工具调用、用户指令）保存在：\`${path}\`。涉及具体路径、命令或「之前说过 / 改过什么」时，先用 read 工具读取该文件，不要凭空推断。`

// Steer the summarizer itself: a summary that keeps paths, commands and open
// ends loses far less than a generic narrative recap.
const SUMMARY_RULES = [
  "写这份总结时，下列内容必须逐条保留，不得概括成「修改了相关文件」这类空话：",
  "1. 所有出现过的绝对文件路径与目录，原样照抄。",
  "2. 执行过的关键命令（构建、测试、git），原样照抄，并写明结果。",
  "3. 用户提出的约束、偏好、否决意见，逐条列出。",
  "4. 尚未完成的事项与下一步动作，写成可执行的待办。",
  "5. 已经排除的方案及其原因，避免重复试错。",
]

// Snapshots for sessions nobody has compacted in months are dead weight.
const prune = async (now) => {
  const cutoff = now.getTime() - MAX_AGE_DAYS * 24 * 60 * 60 * 1000
  for (const name of await readdir(DIR)) {
    if (!name.endsWith(".json") && !name.endsWith(".md")) continue
    const path = join(DIR, name)
    try {
      const info = await stat(path)
      if (info.mtimeMs < cutoff) await rm(path, { force: true })
    } catch {}
  }
}

export default {
  id: "compaction.memory",

  setup: async (ctx) => {
    const stamp = () => new Date().toISOString()

    // A load report on disk is the only reliable way to tell "the plugin loaded"
    // apart from "the hook actually registered" — server consoles are not kept.
    const report = async (ok, detail) => {
      try {
        await mkdir(DIR, { recursive: true })
        await writeFile(join(DIR, "status.json"), JSON.stringify({ ok, detail, at: stamp() }, null, 2), "utf8")
      } catch {}
    }

    const hook = ctx?.session?.hook
    if (typeof hook !== "function") {
      console.warn("[compaction-memory] session.hook unavailable; snapshot disabled")
      await report(false, "session.hook unavailable")
      return
    }

    try {
      await hook(
        "compaction",
        safe(async (event) => {
          const sessionID = str(event?.sessionID) || "unknown"
          const now = new Date()
          const data = collect(event?.messages)

          // Steer the summary itself, even when there is nothing to record.
          if (Array.isArray(event?.system)) {
            event.system.push({ type: "text", text: SUMMARY_RULES.join("\n") })
          }

          if (!data.user.length && !data.files.length && !data.tools.length) return

          const base = safeName(sessionID)
          const statePath = join(DIR, `${base}.json`)
          const docPath = join(DIR, `${base}.md`)

          await mkdir(DIR, { recursive: true })

          let prev
          try {
            prev = JSON.parse(await readFile(statePath, "utf8"))
          } catch {}

          const state = mergeState(prev, data)
          await writeFile(statePath, JSON.stringify(state), "utf8")
          await writeFile(docPath, render(state, sessionID), "utf8")

          // Short pointer in the session instructions, announced at the next step
          // boundary. Full detail stays on disk.
          try {
            await ctx.session.instructions.entry.put({
              sessionID,
              key: ENTRY_KEY,
              value: pointer(docPath),
            })
          } catch {}
        }),
      )
    } catch (error) {
      await report(false, `hook registration failed: ${error?.message ?? error}`)
      return
    }

    await report(true, "compaction hook registered")
    safe(prune)(new Date())
    console.log("[compaction-memory] compaction hook registered")
  },
}
