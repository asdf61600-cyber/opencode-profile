# -*- coding: utf-8 -*-
"""memory-pages-dream.py — 把高价值记忆蒸馏成 memory-pages 活文档。

数据源（全部只读）：
  - engram DB:  sqlite URI mode=ro，读 observations 表
  - EverOS:     ~/.everos/**/episodes/*.md 与 **/.atomic_facts/*.md
  - keep 清单:  memory-keep.json（只读，标记 L0 保护）

产物（只写 PAGES_DIR，绝不删除/修改记忆库）：
  - digest-<yyyyMM>.md : 按 topic_key/type/scope 分组的 top-N 记忆
  - index.md           : 所有页 + 最近更新时间 + 来源数

分层/打分与 memory-forget.py 一致：L0-L4 + TAU/PRIOR 衰减。

用法:
  python memory-pages-dream.py                 # --mode apply（默认，写 pages）
  python memory-pages-dream.py --mode report   # 只打印将写哪些文件
"""

import argparse
import json
import math
import re
import sqlite3
import sys
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import quote

# ------------------------------------------------------------------ 常量
HOME = Path.home()
DEFAULT_DB = HOME / ".engram" / "engram.db"
DEFAULT_EVEROS = HOME / ".everos"
DEFAULT_PAGES = HOME / ".config" / "opencode" / "memory-pages"
DEFAULT_KEEP = HOME / ".opencode" / "bin" / "memory-keep.json"

L0_TYPES = {"preference"}
L1_TYPES = {"architecture", "decision", "policy"}
L2_TYPES = {"bugfix", "pattern", "discovery", "config", "learning"}
L3_TYPES = {"session_summary", "manual"}
L4_TYPES = {"tool_use", "file_read", "command", "search"}

TAU = {"L0": 3650.0, "L1": 365.0, "L2": 120.0, "L3": 60.0, "L4": 14.0}
PRIOR = {"L0": 1.0, "L1": 0.8, "L2": 0.6, "L3": 0.35, "L4": 0.15}

CONTENT_SNIPPET = 400  # digest 里每条 content 截断长度


# ------------------------------------------------------------------ 工具
def parse_ts(value):
    if not value:
        return None
    text = str(value).strip().replace("Z", "+00:00")
    try:
        dt = datetime.fromisoformat(text)
    except ValueError:
        for fmt in ("%Y-%m-%d %H:%M:%S", "%Y-%m-%d"):
            try:
                dt = datetime.strptime(text[:19] if "%H" in fmt else text[:10], fmt)
                break
            except ValueError:
                continue
        else:
            return None
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    return dt


def fmt_date(value):
    dt = parse_ts(value)
    return dt.strftime("%Y-%m-%d") if dt else "?"


def classify(obs_type: str, scope: str) -> str:
    """与 memory-forget.py classify 一致：L0 优先。"""
    obs_type = (obs_type or "").strip().lower()
    scope = (scope or "project").strip().lower()
    if obs_type in L0_TYPES or scope == "global":
        return "L0"
    if obs_type in L1_TYPES:
        return "L1"
    if obs_type in L2_TYPES:
        return "L2"
    if obs_type in L3_TYPES:
        return "L3"
    if obs_type in L4_TYPES:
        return "L4"
    return "L2"


def score_item(age_days: float, layer: str, revision_count: int, duplicate_count: int) -> float:
    r = math.pow(2.0, -age_days / TAU[layer])
    i = PRIOR[layer]
    u = min(1.0, max(0.0, (revision_count + duplicate_count - 1) / 5.0))
    return 0.45 * r + 0.35 * i + 0.20 * u


def snippet(text: str, limit: int = CONTENT_SNIPPET) -> str:
    text = re.sub(r"<!--.*?-->", "", (text or ""), flags=re.S)
    text = re.sub(r"\s+", " ", text).strip()
    if len(text) <= limit:
        return text
    return text[: limit - 1].rstrip() + "…"


def frontmatter(title: str, sources: list[str], extra: dict | None = None) -> str:
    lines = ["---", f"title: {title}", f"updated: {datetime.now().strftime('%Y-%m-%d')}"]
    if sources:
        lines.append("sources:")
        for s in sources:
            lines.append(f"  - {s}")
    else:
        lines.append("sources: []")
    if extra:
        for k, v in extra.items():
            lines.append(f"{k}: {v}")
    lines.append("---")
    return "\n".join(lines) + "\n"


# ------------------------------------------------------------------ 数据源
def open_engram_ro(db_path: Path) -> sqlite3.Connection:
    if not db_path.exists():
        raise SystemExit(f"engram 数据库不存在: {db_path}")
    uri = "file:" + quote(db_path.as_posix(), safe="/:") + "?mode=ro"
    conn = sqlite3.connect(uri, uri=True, timeout=10.0)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA query_only=1")
    return conn


def fetch_observations(conn: sqlite3.Connection) -> list[dict]:
    rows = conn.execute(
        """
        SELECT id, project, type, scope, topic_key, title, content,
               revision_count, duplicate_count, pinned,
               created_at, updated_at, last_seen_at, deleted_at
        FROM observations
        WHERE deleted_at IS NULL
        ORDER BY id
        """
    ).fetchall()
    return [dict(r) for r in rows]


def load_keep(path: Path) -> dict:
    keep = {"ids": set(), "topic_keys": set(), "keywords": []}
    if not path.exists():
        return keep
    try:
        data = json.loads(path.read_text(encoding="utf-8-sig"))
    except Exception:
        return keep
    if isinstance(data, list):
        keep["ids"] = {str(x) for x in data}
        return keep
    if not isinstance(data, dict):
        return keep
    keep["ids"] = {str(x) for x in (data.get("ids") or [])}
    keep["topic_keys"] = {str(x) for x in (data.get("topic_keys") or [])}
    keep["keywords"] = [str(x) for x in (data.get("keywords") or [])]
    for entry in data.get("entries") or []:
        if not isinstance(entry, dict):
            continue
        if entry.get("id") is not None:
            keep["ids"].add(str(entry["id"]))
        if entry.get("topic_key"):
            keep["topic_keys"].add(str(entry["topic_key"]))
        for kw in entry.get("keywords") or []:
            keep["keywords"].append(str(kw))
    return keep


def is_kept(obs: dict, keep: dict) -> bool:
    if str(obs["id"]) in keep["ids"]:
        return True
    topic = (obs.get("topic_key") or "").strip()
    if topic and topic in keep["topic_keys"]:
        return True
    haystack = " ".join([topic, obs.get("title") or ""]).lower()
    return any(kw.lower() in haystack for kw in keep["keywords"])


# EverOS Markdown 解析 -------------------------------------------------------
ENTRY_RE = re.compile(r"^##\s+(\S+)\s*$", re.M)
FIELD_RE = re.compile(r"^\*\*(\w+)\*\*:\s*(.*)$")
SECTION_RE = re.compile(r"^###\s+(\w+)\s*$", re.M)


def parse_everos_entries(path: Path) -> list[dict]:
    """解析一个 episode/atomic_fact 日文件，返回 entry 列表。"""
    try:
        text = path.read_text(encoding="utf-8", errors="replace")
    except OSError:
        return []
    entries = []
    matches = list(ENTRY_RE.finditer(text))
    for i, m in enumerate(matches):
        start = m.end()
        end = matches[i + 1].start() if i + 1 < len(matches) else len(text)
        block = text[start:end]
        meta = {}
        for fm in FIELD_RE.finditer(block):
            meta[fm.group(1).lower()] = fm.group(2).strip()
        timestamp_match = re.search(r"^\*\*timestamp\*\*:\s*(.+?)\s*$", block, re.M)
        if timestamp_match:
            meta["timestamp"] = timestamp_match.group(1).strip()
        sections = {}
        sm = list(SECTION_RE.finditer(block))
        for j, s in enumerate(sm):
            s_end = sm[j + 1].start() if j + 1 < len(sm) else len(block)
            sections[s.group(1).lower()] = block[s.end():s_end].strip()
        body = " ".join(
            v for k, v in sections.items() if k in ("subject", "summary", "content", "fact")
        )
        if not body:
            body = re.sub(r"<!--.*?-->", "", block, flags=re.S).strip()
        entries.append(
            {
                "id": m.group(1),
                "timestamp": parse_ts(meta.get("timestamp", "")).isoformat() if parse_ts(meta.get("timestamp", "")) else "",
                "session_id": meta.get("session_id", ""),
                "text": snippet(body, 500),
                "file": str(path),
            }
        )
    return entries


def fetch_everos(base: Path) -> list[dict]:
    entries = []
    if not base.exists():
        return entries
    for pattern in ("**/episodes/*.md", "**/.atomic_facts/*.md"):
        for path in sorted(base.glob(pattern)):
            entries.extend(parse_everos_entries(path))
    return entries


# ------------------------------------------------------------------ 生成
def group_key(obs: dict) -> str:
    if obs.get("topic_key"):
        return f"topic:{obs['topic_key']}"
    return f"type:{obs.get('type') or 'unknown'}"


def render_digest(obs_items: list[dict], everos_items: list[dict], now: datetime) -> str:
    month = now.strftime("%Y%m")
    sources = [f"engram#{o['id']}" for o in obs_items] + [
        f"everos:{e['id']}" for e in everos_items
    ]
    out = [
        frontmatter(
            f"Memory Digest {month}",
            sources=sources[:50] + ([f"…共{len(sources)}条来源"] if len(sources) > 50 else []),
            extra={"kind": "digest", "month": month},
        ),
        f"# Memory Digest {month}",
        "",
        f"> 由 memory-pages-dream.py 于 {now.strftime('%Y-%m-%d %H:%M')} 生成；",
        "> 只读 engram + EverOS 蒸馏，勿手改。每条带来源 ID 与日期。",
        "",
    ]

    # ---- engram 观察 ----
    out.append("## engram 观察")
    if not obs_items:
        out.extend(["", "（无）", ""])
    else:
        groups: dict[str, list[dict]] = {}
        for o in obs_items:
            groups.setdefault(group_key(o), []).append(o)
        for key in sorted(groups):
            out.extend(["", f"### {key}", ""])
            for o in sorted(groups[key], key=lambda x: -x["score"]):
                layer = o["layer"]
                kept = " 🔒" if o["kept"] else ""
                pinned = " 📌" if o.get("pinned") else ""
                title = o.get("title") or "(untitled)"
                body = snippet(o.get("content") or "")
                out.append(
                    f"- **[{layer}]** {title}{pinned}{kept} — {body} "
                    f"`(engram#{o['id']}, {fmt_date(o.get('updated_at') or o.get('created_at'))}, "
                    f"score={o['score']:.2f})`"
                )
        out.append("")

    # ---- EverOS episodes / atomic facts ----
    out.append("## EverOS 情景记忆")
    if not everos_items:
        out.extend(["", "（无）", ""])
    else:
        for e in everos_items:
            out.append(
                f"- {e['text']} `(everos:{e['id']}, {fmt_date(e['timestamp'])})`"
            )
        out.append("")
    return "\n".join(out)


def render_index(pages: list[dict]) -> str:
    out = [
        frontmatter("Memory Pages 索引", sources=["memory-pages-dream.py"]),
        "# Memory Pages 索引",
        "",
        "| 页面 | 更新时间 | 来源数 | 说明 |",
        "| --- | --- | ---: | --- |",
    ]
    desc = {
        "README.md": "体系说明与更新规则",
        "preferences.md": "称呼/语言/沟通偏好",
        "environment.md": "环境与配置位置",
        "decisions.md": "技术决策记录",
        "ops-runbook.md": "记忆运维手册",
        "lessons.md": "接入踩坑",
    }
    for p in pages:
        out.append(
            f"| [{p['name']}]({p['name']}) | {p['updated']} | {p['sources']} | {desc.get(p['name'], '自动生成')} |"
        )
    out.append("")
    return "\n".join(out)


def scan_pages(pages_dir: Path) -> list[dict]:
    """扫描 pages 目录所有 .md，提取 frontmatter updated/sources。"""
    result = []
    if not pages_dir.exists():
        return result
    for path in sorted(pages_dir.glob("*.md")):
        updated = ""
        sources = 0
        try:
            head = path.read_text(encoding="utf-8", errors="replace")[:4000]
        except OSError:
            head = ""
        m = re.search(r"^updated:\s*(\S+)", head, re.M)
        if m:
            updated = m.group(1)
        if not updated:
            updated = datetime.fromtimestamp(path.stat().st_mtime).strftime("%Y-%m-%d")
        in_sources = False
        for line in head.splitlines():
            if line.startswith("sources:"):
                in_sources = True
                continue
            if in_sources:
                if line.startswith("  - "):
                    sources += 1
                elif line.strip() and not line.startswith(" "):
                    break
        result.append({"name": path.name, "updated": updated, "sources": sources})
    return result


def ensure_inside(path: Path, root: Path) -> Path:
    resolved = path.resolve()
    if root.resolve() not in resolved.parents and resolved != root.resolve():
        raise SystemExit(f"拒绝写入 pages 目录之外: {resolved}")
    return resolved


# ------------------------------------------------------------------ main
def main() -> int:
    ap = argparse.ArgumentParser(description="蒸馏 engram+EverOS 高价值记忆到 memory-pages")
    ap.add_argument("--mode", choices=["apply", "report"], default="apply")
    ap.add_argument("--top", type=int, default=40, help="engram 观察最多入选条数（L0/L1 全收）")
    ap.add_argument("--everos-top", type=int, default=30, help="EverOS 条目最多入选数")
    ap.add_argument("--db", type=Path, default=DEFAULT_DB)
    ap.add_argument("--everos-dir", type=Path, default=DEFAULT_EVEROS)
    ap.add_argument("--pages-dir", type=Path, default=DEFAULT_PAGES)
    ap.add_argument("--keep", type=Path, default=DEFAULT_KEEP)
    ap.add_argument("--now", default="", help="覆盖当前时间（测试用），ISO 格式")
    args = ap.parse_args()

    now = parse_ts(args.now) or datetime.now(timezone.utc)
    pages_dir = args.pages_dir

    # ---- 读 engram（只读）----
    conn = open_engram_ro(args.db)
    try:
        observations = fetch_observations(conn)
    finally:
        conn.close()

    keep = load_keep(args.keep)
    now_naive_utc = now.astimezone(timezone.utc)

    scored = []
    for o in observations:
        layer = classify(o.get("type"), o.get("scope"))
        base = parse_ts(o.get("created_at")) or now_naive_utc
        age = max(0.0, (now_naive_utc - base).total_seconds() / 86400.0)
        s = score_item(age, layer, o.get("revision_count") or 1, o.get("duplicate_count") or 1)
        o["layer"] = layer
        o["score"] = s
        o["kept"] = is_kept(o, keep) or bool(o.get("pinned"))
        scored.append(o)

    # 入选：L0/L1 全收 + pinned/kept + 其余按 score top-N（去重）
    must = [o for o in scored if o["layer"] in ("L0", "L1") or o["kept"]]
    must_ids = {o["id"] for o in must}
    rest = sorted(
        (o for o in scored if o["id"] not in must_ids),
        key=lambda x: -x["score"],
    )[: max(0, args.top - len(must))]
    obs_items = sorted(must + rest, key=lambda x: (-x["score"], x["id"]))

    # ---- 读 EverOS ----
    everos_all = fetch_everos(args.everos_dir)
    everos_items = everos_all[-args.everos_top :] if args.everos_top else []

    # ---- 渲染 ----
    month = now.strftime("%Y%m")
    digest_path = pages_dir / f"digest-{month}.md"
    index_path = pages_dir / "index.md"

    digest_text = render_digest(obs_items, everos_items, now)

    # index 在写 digest 之后扫描，保证包含新 digest
    if args.mode == "report":
        # report 模式用临时渲染：先假设 digest/index 已更新
        existing = scan_pages(pages_dir)
        names = {p["name"] for p in existing}
        if digest_path.name not in names:
            existing.append({"name": digest_path.name, "updated": now.strftime("%Y-%m-%d"), "sources": len(obs_items) + len(everos_items)})
        existing = [p for p in existing if p["name"] != "index.md"]
        existing.append({"name": "index.md", "updated": now.strftime("%Y-%m-%d"), "sources": 1})
        existing.sort(key=lambda p: p["name"])
        index_text = render_index(existing)
    else:
        pages_dir.mkdir(parents=True, exist_ok=True)
        ensure_inside(digest_path, pages_dir)
        ensure_inside(index_path, pages_dir)
        digest_path.write_text(digest_text, encoding="utf-8")
        existing = scan_pages(pages_dir)
        index_text = render_index(existing)
        index_path.write_text(index_text, encoding="utf-8")

    # ---- 输出 ----
    planned = [digest_path.name, "index.md"]
    if args.mode == "report":
        print(f"[report] 将写入 {pages_dir}:")
        for name in planned:
            print(f"  - {name}")
        print(f"[report] engram 观察 {len(observations)} 条 → 入选 {len(obs_items)} 条；EverOS 条目 {len(everos_all)} 条 → 入选 {len(everos_items)} 条")
    else:
        print(f"[apply] 已写入 {pages_dir}:")
        for name in planned:
            print(f"  - {name}")
        print(f"[apply] engram 观察 {len(observations)} 条 → 入选 {len(obs_items)} 条；EverOS 条目 {len(everos_all)} 条 → 入选 {len(everos_items)} 条")
    return 0


if __name__ == "__main__":
    sys.exit(main())
