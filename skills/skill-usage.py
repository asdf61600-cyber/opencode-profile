#!/usr/bin/env python3
"""Append a skill-usage record. Called when a skill is loaded.

Usage:
  python skill-usage.py <skill-id> [session-id]

Writes one JSON line to skills/usage.jsonl. Cheap, append-only, no locking
beyond the OS default; a lost line is acceptable.
"""
import json
import os
import sys
from datetime import datetime, timezone

LOG = os.path.expanduser(r"~\.config\opencode\skills\usage.jsonl")


def main():
    if len(sys.argv) < 2:
        print("usage: skill-usage.py <skill-id> [session-id]", file=sys.stderr)
        return 2

    skill = sys.argv[1].strip()
    session = sys.argv[2].strip() if len(sys.argv) > 2 else os.environ.get(
        "OPENCODE_SESSION_ID", ""
    )
    record = {
        "skill": skill,
        "session": session,
        "ts": datetime.now(timezone.utc).astimezone().isoformat(timespec="seconds"),
    }

    os.makedirs(os.path.dirname(LOG), exist_ok=True)
    with open(LOG, "a", encoding="utf-8") as fh:
        fh.write(json.dumps(record, ensure_ascii=False) + "\n")

    print(json.dumps(record, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
