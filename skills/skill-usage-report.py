#!/usr/bin/env python3
"""Report which skills are actually used, from usage.jsonl.

Usage:
  python skill-usage-report.py [--days N]
"""
import argparse
import json
import os
from collections import Counter
from datetime import datetime, timedelta, timezone

LOG = os.path.expanduser(r"~\.config\opencode\skills\usage.jsonl")
SKILLS_DIR = os.path.expanduser(r"~\.config\opencode\skills")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--days", type=int, default=30)
    args = ap.parse_args()

    cutoff = datetime.now(timezone.utc) - timedelta(days=args.days)
    counts = Counter()
    sessions = {}

    if os.path.exists(LOG):
        with open(LOG, encoding="utf-8") as fh:
            for line in fh:
                line = line.strip()
                if not line:
                    continue
                try:
                    rec = json.loads(line)
                    ts = datetime.fromisoformat(rec["ts"])
                except (ValueError, KeyError):
                    continue
                if ts < cutoff:
                    continue
                counts[rec["skill"]] += 1
                if rec.get("session"):
                    sessions.setdefault(rec["skill"], set()).add(rec["session"])

    installed = sorted(
        d for d in os.listdir(SKILLS_DIR)
        if os.path.isdir(os.path.join(SKILLS_DIR, d))
        and os.path.isfile(os.path.join(SKILLS_DIR, d, "SKILL.md"))
    )

    print(f"window: last {args.days} days")
    print(f"installed: {len(installed)} | used: {len(counts)} | never used: {len(installed) - len(counts)}")
    print()
    print("| skill | loads | sessions |")
    print("|---|---|---|")
    for name, n in counts.most_common():
        print(f"| {name} | {n} | {len(sessions.get(name, ()))} |")

    unused = [s for s in installed if s not in counts]
    if unused:
        print()
        print(f"never used ({len(unused)}):")
        for name in unused:
            print(f"  - {name}")


if __name__ == "__main__":
    main()
