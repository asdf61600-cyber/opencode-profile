#!/usr/bin/env python3
"""Verify that a review report actually covered every changed file.

The failure this catches: an AI says "reviewed the changes, found 3 issues"
while never looking at half the files. Prose can claim coverage; this script
only accepts evidence.

Usage:
  python check-review-coverage.py --report report.md [--from main]
  python check-review-coverage.py --report report.md --staged

Rule: every file that review-coverage.py marks "must review" has to appear
somewhere in the report (by path, or basename when unambiguous). Files listed
as excluded may be named with a reason, or omitted entirely.

Exit 0 = full coverage. Exit 1 = gaps found (the review is incomplete).
"""
import argparse
import json
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
COVERAGE = os.path.join(HERE, "review-coverage.py")


def load_required(args):
    cmd = [sys.executable, COVERAGE, "--json"]
    if args.staged:
        cmd.append("--staged")
    else:
        cmd += ["--from", args.from_ref]
    r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
    if r.returncode != 0:
        print(r.stderr.strip() or "coverage enumeration failed", file=sys.stderr)
        return None
    return json.loads(r.stdout)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--report", required=True)
    ap.add_argument("--from", dest="from_ref", default="main")
    ap.add_argument("--staged", action="store_true")
    args = ap.parse_args()

    data = load_required(args)
    if data is None:
        return 2

    if not os.path.isfile(args.report):
        print(f"report not found: {args.report}", file=sys.stderr)
        return 2

    with open(args.report, encoding="utf-8", errors="replace") as fh:
        report = fh.read()

    required = data["review"]
    if not required:
        print("nothing required review; coverage trivially complete")
        return 0

    missing, covered = [], []
    for item in required:
        path = item["path"]
        base = os.path.basename(path)
        if path in report or (base and base in report):
            covered.append(path)
        else:
            missing.append(item)

    print(f"required: {len(required)}  covered: {len(covered)}  missing: {len(missing)}")
    for item in missing:
        flag = ""
        if item["risks"]:
            flag = "  [RISK:" + "/".join(item["risks"]) + "]"
        print(f"  MISSING {item['status']:<2} {item['path']}{flag}")

    if missing:
        print()
        print("This review is incomplete: the files above are never mentioned.")
        print("Either review them, or add a line saying why each is out of scope.")
        return 1

    print("PASS full coverage")
    return 0


if __name__ == "__main__":
    sys.exit(main())
