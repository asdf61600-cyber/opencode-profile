#!/usr/bin/env python3
"""Redact personal identifiers in the profile repo before publishing.

Targets (text files only):
  - private IPv4 addresses (192.168.x.x / 10.x.x.x / 172.16-31.x.x)
  - email addresses
  - DingTalk internal ids (openDingtalkId / openConversationId style values)

Usage:
  python redact.py [--repo PATH] [--check]

  --check  report what would change without writing
Exit 0 = clean or successfully redacted, 1 = --check found hits.
"""
import argparse
import os
import re
import sys

DEFAULT_REPO = os.path.expanduser(r"~\opencode-profile")

TEXT_EXT = {".md", ".txt", ".json", ".jsonl", ".ps1", ".py", ".js", ".yml", ".yaml", ".cmd", ".vbs", ".ini", ".xml", ".log"}

# Files that are pure logs or machine exports: redact but don't fail if they vanish.
SKIP_DIRS = {".git", "node_modules", "vendor", "__pycache__", ".index"}

PRIVATE_IP = re.compile(
    r"\b(?:192\.168\.\d{1,3}\.\d{1,3}|10\.\d{1,3}\.\d{1,3}\.\d{1,3}|"
    r"172\.(?:1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})\b"
)
# Keep loopback as-is (harmless and often meaningful).
EMAIL = re.compile(r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b")
DINGTALK_ID = re.compile(r"\b(?:\$[A-Za-z0-9]{10,}|@[A-Za-z0-9]{12,}|[A-Za-z0-9]{8,}\$[A-Za-z0-9]{6,})\b")
DINGTALK_FIELD = re.compile(
    r'("?(?:openDingtalkId|openConversationId|openTaskId|userId|unionId)"?\s*[:=]\s*")([^"]{4,})(")'
)

REPLACEMENTS = [
    (PRIVATE_IP, "${PRIVATE_IP}"),
    (EMAIL, "${EMAIL}"),
    (DINGTALK_ID, "${DINGTALK_ID}"),
]

# Windows user name inside paths (run after generic rules).
USER_PATH = re.compile(r"[A-Za-z]:\\Users\\[^\\\"'\s|]+")


def redact_text(text):
    hits = []
    for pattern, placeholder in REPLACEMENTS:
        for m in pattern.finditer(text):
            hits.append((placeholder, m.group(0)))
        text = pattern.sub(placeholder, text)

    def field_sub(m):
        hits.append((m.group(1).split('"')[0], m.group(2)))
        return f'{m.group(1)}${{DINGTALK_ID}}{m.group(3)}'

    text = DINGTALK_FIELD.sub(field_sub, text)

    for m in USER_PATH.finditer(text):
        hits.append(("${USER}", m.group(0)))
    text = USER_PATH.sub(lambda m: m.group(0).split("\\")[0] + "\\Users\\${USER}", text)

    return text, hits


def iter_text_files(repo):
    for root, dirs, files in os.walk(repo):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
        for name in files:
            ext = os.path.splitext(name)[1].lower()
            if ext not in TEXT_EXT:
                continue
            path = os.path.join(root, name)
            if os.path.getsize(path) > 4 * 1024 * 1024:
                continue
            yield path


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--repo", default=DEFAULT_REPO)
    ap.add_argument("--check", action="store_true")
    args = ap.parse_args()

    total_files = 0
    total_hits = 0
    details = []

    for path in iter_text_files(args.repo):
        try:
            with open(path, encoding="utf-8") as fh:
                original = fh.read()
        except (UnicodeDecodeError, OSError):
            continue

        new, hits = redact_text(original)
        if not hits:
            continue

        total_files += 1
        total_hits += len(hits)
        details.append((os.path.relpath(path, args.repo), hits))

        if not args.check and new != original:
            with open(path, "w", encoding="utf-8", newline="") as fh:
                fh.write(new)

    if not total_hits:
        print("PASS nothing to redact")
        return 0

    print(f"{'WOULD REDACT' if args.check else 'REDACTED'} {total_hits} item(s) in {total_files} file(s)")
    for rel, hits in details[:25]:
        kinds = sorted({h[0] for h in hits})
        print(f"  {rel}: {len(hits)} ({', '.join(kinds)})")
    if len(details) > 25:
        print(f"  ... and {len(details) - 25} more files")

    return 1 if args.check else 0


if __name__ == "__main__":
    sys.exit(main())
