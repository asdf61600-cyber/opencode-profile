#!/usr/bin/env python3
"""Deterministic review coverage: decide which changed files MUST be reviewed.

Problem it solves: when an AI reviews a big diff it silently skips files, and
nobody notices. This script enumerates every changed file, classifies it, and
emits a checklist that must be accounted for. Skipping a file becomes an
explicit, visible decision instead of a silent one.

Usage:
  python review-coverage.py [--from main] [--to HEAD]
  python review-coverage.py --staged
  python review-coverage.py --json

Output: a checklist with per-file status and a final coverage line.
Exit 0 = checklist produced. Exit 2 = bad git state.
"""
import argparse
import json
import os
import re
import subprocess
import sys

# Files that never need human/agent review, with the reason.
SKIP_PATTERNS = [
    (r"(^|/)node_modules/", "dependency tree"),
    (r"(^|/)vendor/", "vendored deps"),
    (r"(^|/)dist/", "build output"),
    (r"(^|/)build/", "build output"),
    (r"\.min\.(js|css)$", "minified"),
    (r"\.map$", "source map"),
    (r"(^|/)package-lock\.json$", "lockfile"),
    (r"(^|/)pnpm-lock\.yaml$", "lockfile"),
    (r"(^|/)yarn\.lock$", "lockfile"),
    (r"\.(png|jpe?g|gif|webp|ico|svg|psd|psb|ai|mp4|mov|zip|7z|exe|dll)$", "binary asset"),
    (r"__pycache__/", "compiled cache"),
    (r"\.pyc$", "compiled cache"),
]

# Things worth an explicit higher bar.
RISK_PATTERNS = [
    (r"(^|/)(auth|login|session|token|permission)", "auth/permission surface"),
    (r"(^|/)migrations?/", "schema migration"),
    (r"\.sql$", "raw SQL"),
    (r"(^|/)(Dockerfile|docker-compose)", "deploy config"),
    (r"\.(ya?ml)$", "config file"),
    (r"(^|/)\.github/workflows/", "CI pipeline"),
    (r"(^|/)(AGENTS|CLAUDE)\.md$", "agent rules"),
    (r"\.env", "env / secrets"),
]

BUNDLE_THRESHOLD = 400  # changed lines in one file worth splitting into sub-reviews


def run(args):
    return subprocess.run(args, capture_output=True, text=True, encoding="utf-8", errors="replace")


def changed_files(mode, from_ref, to_ref):
    if mode == "staged":
        r = run(["git", "diff", "--cached", "--name-status", "-M"])
    else:
        r = run(["git", "diff", "--name-status", "-M", f"{from_ref}...{to_ref}"])
    if r.returncode != 0:
        print(f"git diff failed: {r.stderr.strip()}", file=sys.stderr)
        return None
    rows = []
    for line in r.stdout.splitlines():
        if not line.strip():
            continue
        parts = line.split("\t")
        status = parts[0]
        path = parts[-1]
        rows.append((status, path))
    return rows


def numstat(mode, from_ref, to_ref):
    if mode == "staged":
        r = run(["git", "diff", "--cached", "--numstat"])
    else:
        r = run(["git", "diff", "--numstat", f"{from_ref}...{to_ref}"])
    counts = {}
    if r.returncode == 0:
        for line in r.stdout.splitlines():
            parts = line.split("\t")
            if len(parts) < 3:
                continue
            added, deleted, path = parts[0], parts[1], parts[2]
            try:
                counts[path] = int(added) + int(deleted)
            except ValueError:
                counts[path] = 0
    return counts


def classify(path):
    for pattern, reason in SKIP_PATTERNS:
        if re.search(pattern, path, re.I):
            return "skip", reason
    return "review", ""


def risks(path):
    return [reason for pattern, reason in RISK_PATTERNS if re.search(pattern, path, re.I)]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--from", dest="from_ref", default="main")
    ap.add_argument("--to", dest="to_ref", default="HEAD")
    ap.add_argument("--staged", action="store_true")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()

    # Fail fast on a non-repo or bad ref.
    probe = run(["git", "rev-parse", "--is-inside-work-tree"])
    if probe.returncode != 0 or probe.stdout.strip() != "true":
        print("not a git repository", file=sys.stderr)
        return 2
    if not args.staged:
        ref = run(["git", "rev-parse", "--verify", args.from_ref])
        if ref.returncode != 0:
            print(f"bad ref: {args.from_ref}", file=sys.stderr)
            return 2

    mode = "staged" if args.staged else "range"
    rows = changed_files(mode, args.from_ref, args.to_ref)
    if rows is None:
        return 2
    if not rows:
        print("empty diff: nothing to review")
        return 0

    counts = numstat(mode, args.from_ref, args.to_ref)

    review_items, skip_items = [], []
    for status, path in rows:
        verdict, reason = classify(path)
        lines = counts.get(path, 0)
        item = {
            "status": status,
            "path": path,
            "lines": lines,
            "risks": risks(path),
            "bundle": lines >= BUNDLE_THRESHOLD,
        }
        (review_items if verdict == "review" else skip_items).append({**item, "reason": reason})

    if args.json:
        print(json.dumps({"review": review_items, "skip": skip_items}, ensure_ascii=False, indent=2))
        return 0

    total = len(review_items)
    print(f"Changed files: {len(rows)}  |  must review: {total}  |  excluded: {len(skip_items)}")
    print()
    for i, it in enumerate(review_items, 1):
        flags = []
        if it["risks"]:
            flags.append("RISK:" + "/".join(it["risks"]))
        if it["bundle"]:
            flags.append(f"SPLIT({it['lines']} lines)")
        suffix = "  [" + ", ".join(flags) + "]" if flags else ""
        print(f"  [ ] {i:>2}. {it['status']:<2} {it['path']}  (+/-{it['lines']}){suffix}")

    if skip_items:
        print()
        print("Excluded (state the reason out loud if you disagree):")
        for it in skip_items:
            print(f"  - {it['path']}  ({it['reason']})")

    print()
    print(f"COVERAGE RULE: all {total} file(s) above must be marked reviewed or explicitly")
    print("declared out-of-scope with a reason. A report that never mentions a file")
    print("in this list is an incomplete review.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
