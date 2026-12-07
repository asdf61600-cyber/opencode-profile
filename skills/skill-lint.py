#!/usr/bin/env python3
"""Lint the skills directory: unique first sentence, size ceiling, when-to-use.

Exit 0 = clean, 1 = problems found.
"""
import json
import os
import re
import sys

SKILLS_DIR = os.path.expanduser(r"~\.config\opencode\skills")
MAX_SKILL_BYTES = 2 * 1024 * 1024  # 2 MB per skill folder
NAME_RE = re.compile(r"^name:\s*(.+)$", re.M)


def read_frontmatter(text):
    """Return (name, description) from a YAML frontmatter block, handling >- and |."""
    if not text.startswith("---"):
        return None, ""
    end = text.find("\n---", 3)
    if end == -1:
        return None, ""
    block = text[3:end]

    name = None
    name_m = re.search(r"^name:\s*(.+)$", block, re.M)
    if name_m:
        name = name_m.group(1).strip().strip("\"'")

    # description may be inline, or a folded/literal block on following lines
    desc_m = re.search(r"^description:\s*(.*)$", block, re.M)
    if not desc_m:
        return name, ""

    inline = desc_m.group(1).strip()
    if inline and inline not in (">-", ">", "|", "|-", "|+"):
        return name, inline.strip("\"'")

    # block scalar: take following indented lines until the next top-level key
    rest = block[desc_m.end():]
    lines = []
    for line in rest.splitlines():
        if line and not line.startswith((" ", "\t")):
            break
        lines.append(line.strip())
    return name, " ".join(l for l in lines if l)


def first_sentence(text):
    text = " ".join(text.split())
    m = re.split(r"[。．.!?！？]", text, maxsplit=1)
    return (m[0] if m else text)[:120]


def main():
    problems = []
    seen = {}
    rows = []

    for entry in sorted(os.listdir(SKILLS_DIR)):
        path = os.path.join(SKILLS_DIR, entry)
        skill_md = os.path.join(path, "SKILL.md")
        if not os.path.isdir(path) or not os.path.isfile(skill_md):
            continue

        size = sum(
            os.path.getsize(os.path.join(root, f))
            for root, _, files in os.walk(path)
            for f in files
        )
        with open(skill_md, encoding="utf-8", errors="ignore") as fh:
            body = fh.read()

        fname, desc = read_frontmatter(body)
        name = fname or entry

        sentence = first_sentence(desc)
        if not sentence:
            problems.append(f"{entry}: missing description")
        else:
            key = sentence.lower()
            if key in seen and seen[key] != entry:
                problems.append(
                    f"{entry}: duplicate trigger sentence with {seen[key]} -> {sentence[:60]}"
                )
            seen.setdefault(key, entry)

        if size > MAX_SKILL_BYTES:
            problems.append(
                f"{entry}: {size / 1024 / 1024:.1f} MB exceeds {MAX_SKILL_BYTES / 1024 / 1024:.0f} MB"
            )

        rows.append(
            {
                "name": entry,
                "trigger": sentence,
                "mb": round(size / 1024 / 1024, 2),
                "files": sum(len(f) for _, _, f in os.walk(path)),
            }
        )

    index_path = os.path.join(SKILLS_DIR, "INDEX.md")
    with open(index_path, "w", encoding="utf-8") as fh:
        fh.write("# 技能索引\n\n")
        fh.write(f"共 {len(rows)} 个技能。由 skill-lint.py 自动生成，不要手改。\n\n")
        fh.write("| 技能 | 触发词（首句） | 体积 MB | 文件数 |\n")
        fh.write("|---|---|---|---|\n")
        for r in rows:
            trigger = r["trigger"].replace("|", "\\|")
            fh.write(f"| `{r['name']}` | {trigger} | {r['mb']} | {r['files']} |\n")

    print(f"indexed {len(rows)} skills -> {index_path}")

    if problems:
        print(f"FAIL {len(problems)} problem(s):")
        for p in problems:
            print(f"  - {p}")
        return 1

    print("PASS skill lint clean")
    return 0


if __name__ == "__main__":
    sys.exit(main())
