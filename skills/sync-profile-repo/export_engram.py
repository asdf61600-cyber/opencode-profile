#!/usr/bin/env python3
"""Build a redacted Markdown export of the engram database.

Keeps technical config notes and preference rules. Drops:
  - business assets (product models, VI specs, Amazon image sizes)
  - internal file-server paths
  - other people's names

Usage: python export_engram.py [--db PATH] [--out PATH]
"""
import argparse
import os
import re
import sqlite3
import sys
from datetime import datetime

DEFAULT_DB = os.path.expanduser(r"~\.engram\engram.db")
DEFAULT_OUT = os.path.expanduser(r"~\opencode-profile\engram-export.md")

# Rows to drop entirely (matched against title).
DROP_TITLE_PATTERNS = [
    r"oedro",              # product VI baselines / image specs
    r"work-light",
    r"image-size",
]

# Extra scrubbing applied to kept rows.
SCRUB = [
    (re.compile(r"\\\\192\.168\.\d+\.\d+\\[^\s|]*"), "${INTERNAL_SHARE}"),
    (re.compile(r"192\.168\.\d+\.\d+(?::\d+)?"), "${PRIVATE_IP}"),
    (re.compile(r"10\.\d+\.\d+\.\d+"), "${PRIVATE_IP}"),
    (re.compile(r"廖南香|陈家俊"), "${COLLEAGUE}"),
    (re.compile(r"Administrator"), "${USER}"),
    (re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}"), "${EMAIL}"),
]


def scrub(text):
    for pattern, placeholder in SCRUB:
        text = pattern.sub(placeholder, text)
    return text


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--db", default=DEFAULT_DB)
    ap.add_argument("--out", default=DEFAULT_OUT)
    args = ap.parse_args()

    con = sqlite3.connect(f"file:{args.db}?mode=ro", uri=True)
    con.row_factory = sqlite3.Row
    rows = con.execute(
        "SELECT title, type, scope, topic_key, content, created_at "
        "FROM observations WHERE deleted_at IS NULL ORDER BY created_at"
    ).fetchall()

    kept, dropped = [], []
    for row in rows:
        title = row["title"] or ""
        if any(re.search(p, title, re.I) for p in DROP_TITLE_PATTERNS):
            dropped.append(title)
            continue
        kept.append(row)

    lines = [
        "# engram 记忆导出（脱敏）",
        "",
        f"> 从本机 engram 数据库导出，共 {len(rows)} 条，保留 {len(kept)} 条，"
        f"剔除 {len(dropped)} 条。生成时间：{datetime.now().strftime('%Y-%m-%d %H:%M')}。",
        "",
        "剔除内容：产品视觉规范、内部文件服务器路径、同事姓名。",
        "脱敏标记：`${PRIVATE_IP}` `${USER}` `${EMAIL}` `${COLLEAGUE}` `${INTERNAL_SHARE}`。",
        "",
        "> 这是**只读快照**。还原机器后不会自动写回 engram 数据库，"
        "如需重建请人工阅读后重新保存。",
        "",
        "---",
        "",
    ]

    for i, row in enumerate(kept, 1):
        title = scrub(row["title"] or "(无标题)")
        body = scrub(row["content"] or "")
        lines.append(f"## {i}. {title}")
        lines.append("")
        meta = [f"类型 `{row['type'] or '-'}`", f"范围 `{row['scope'] or '-'}`"]
        if row["topic_key"]:
            meta.append(f"topic `{row['topic_key']}`")
        lines.append(" · ".join(meta))
        lines.append("")
        lines.append(body.strip())
        lines.append("")

    os.makedirs(os.path.dirname(args.out), exist_ok=True)
    with open(args.out, "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines))

    print(f"exported {len(kept)} of {len(rows)} rows -> {args.out}")
    if dropped:
        print("dropped:")
        for t in dropped:
            print(f"  - {t}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
