// opencode-pty V2 wrapper.
//
// Why: opencode-pty@0.4.0 (latest on npm) ships a V2 entry at ./v2 that only
// registers slash commands — the pty_* tools and exit notifications are not
// wired up. Upstream fixed this in PR #61 (merged 2026-09-19) but has not
// published a release yet. This wrapper backports that fix on top of the
// vendored 0.4.0 build in ~/.config/opencode/vendor/node_modules/opencode-pty.
//
// Remove this wrapper once opencode-pty publishes a release containing PR #61,
// then switch the plugin entry back to the package's own ./v2 export.
import { createV2Adapter } from "../../vendor/node_modules/opencode-pty/dist/src/adapters/v2/index.js"
import { installHostAdapter } from "../../vendor/node_modules/opencode-pty/dist/src/adapters/index.js"
import {
  getOrCreateServer,
  handleOpenClientCommand,
  handleShowServerUrlCommand,
  PTY_OPEN_CLIENT_COMMAND,
  PTY_SHOW_SERVER_URL_COMMAND,
} from "../../vendor/node_modules/opencode-pty/dist/src/v2/commands.js"
import { ptyTools } from "../../vendor/node_modules/opencode-pty/dist/src/v2/tools.js"
import { tool } from "../../vendor/node_modules/@opencode-ai/plugin/dist/tool.js"

const LINE_TRUNCATE = 250
const TITLE_TRUNCATE = 64

function buildExitNotification(session, exitCode) {
  const lineCount = session.buffer.length
  let lastLine = ""
  if (lineCount > 0) {
    for (let i = lineCount - 1; i >= 0; i--) {
      const line = session.buffer.read(i, 1)[0]
      if (line !== undefined && line.trim() !== "") {
        lastLine = line.length > LINE_TRUNCATE ? `${line.slice(0, LINE_TRUNCATE)}...` : line
        break
      }
    }
  }
  const displayTitle = session.description ?? session.title
  const truncatedTitle =
    displayTitle.length > TITLE_TRUNCATE
      ? `${displayTitle.slice(0, TITLE_TRUNCATE)}...`
      : displayTitle
  const lines = [
    "<pty_exited>",
    `ID: ${session.id}`,
    `Description: ${truncatedTitle}`,
    `Exit Code: ${exitCode}`,
    `TimeoutSeconds: ${session.timeoutSeconds ?? "none"}`,
    `Timed Out: ${session.timedOut ? "yes" : "no"}`,
    `Output Lines: ${lineCount}`,
    `Last Line: ${lastLine}`,
    "</pty_exited>",
    "",
  ]
  if (session.timedOut) {
    lines.push(
      "Process reached its PTY timeout and was stopped automatically. Use pty_read to inspect the final output."
    )
  } else if (exitCode === 0) {
    lines.push("Use pty_read to check the full output.")
  } else {
    lines.push(
      "Process failed. Use pty_read with the pattern parameter to search for errors in the output."
    )
  }
  return lines.join("\n")
}

class V2SessionNotifier {
  constructor(session) {
    this.session = session
  }
  async sendExitNotification(session, exitCode) {
    if (!session.parentSessionId) {
      console.warn(`[opencode-pty] cannot notify: session ${session.id} has no parent session`)
      return
    }
    try {
      await this.session.prompt({
        sessionID: session.parentSessionId,
        id: `pty_${session.id}_exited`,
        text: buildExitNotification(session, exitCode),
      })
    } catch (error) {
      console.error(
        `[opencode-pty] failed to deliver exit notification for ${session.id}:`,
        error instanceof Error ? error.message : String(error)
      )
    }
  }
}

function registerV2Tools(draft) {
  if (typeof draft.add !== "function") return
  for (const [name, definition] of Object.entries(ptyTools)) {
    draft.add({
      name,
      description: definition.description,
      input: tool.schema.toJSONSchema(tool.schema.object(definition.args)),
      execute: async (input, context) => {
        const result = await definition.execute(input, context)
        return typeof result === "string" ? { content: result } : result
      },
    })
  }
}

function registerV2Commands(draft, options) {
  if (typeof draft.add !== "function") return
  const add = draft.add.bind(draft)
  add({
    name: PTY_OPEN_CLIENT_COMMAND,
    description: "Open PTY Sessions Web Interface",
    execute: async () => {
      await handleOpenClientCommand(options)
    },
  })
  add({
    name: PTY_SHOW_SERVER_URL_COMMAND,
    description: "Show PTY Sessions Web Interface URL",
    execute: async () => {
      await handleShowServerUrlCommand(options)
    },
  })
}

export default {
  id: "opencode-pty",
  async setup(ctx) {
    const options = ctx.options
    const notifier =
      typeof ctx.session?.prompt === "function" ? new V2SessionNotifier(ctx.session) : undefined
    if (!notifier) {
      console.warn(
        "[opencode-pty] host does not expose ctx.session.prompt — exit notifications disabled"
      )
    }
    installHostAdapter(createV2Adapter({ notifier }))

    if (ctx.tool && typeof ctx.tool.transform === "function") {
      await ctx.tool.transform((draft) => registerV2Tools(draft))
    }
    if (ctx.command && typeof ctx.command.transform === "function") {
      await ctx.command.transform((draft) => registerV2Commands(draft, options))
    }
    if (options?.autostart) {
      await getOrCreateServer({ port: options.port, hostname: options.hostname })
    }
  },
}
