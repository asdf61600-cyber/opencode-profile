#!/usr/bin/env python3
"""Observation-mode ticket ledger (SQLite, no third-party deps).

Commands:
  init                         create schema (idempotent)
  gate --source --sender --in-scope --at-mentioned
                               deterministic metadata-only admission decision
  observe ...                  record a "would accept / ignore" observation (NO ticket)
  list [--limit N]             print recent observations as JSON
  stats                        print counts

Use --db PATH for a throwaway test database.
"""
import argparse
import json
import os
import sqlite3
import sys
from datetime import datetime, timezone

DEFAULT_DB = os.path.join(
    os.path.expanduser("~"), ".config", "opencode", "tickets", "tickets.db"
)
TRUSTED_SOURCES = {"manual"}
TRUSTED_SENDERS = {"owner"}
POLICY_VERSION = "observe-v0"
SCHEMA_VERSION = "1"


def now():
    return datetime.now(timezone.utc).astimezone().isoformat(timespec="seconds")


def connect(path):
    os.makedirs(os.path.dirname(os.path.abspath(path)), exist_ok=True)
    con = sqlite3.connect(path)
    con.row_factory = sqlite3.Row
    return con


def init(con):
    con.executescript(
        """
        PRAGMA journal_mode = WAL;
        CREATE TABLE IF NOT EXISTS meta (
            key TEXT PRIMARY KEY,
            value TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS observations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            created_at TEXT NOT NULL,
            source TEXT NOT NULL,
            sender TEXT NOT NULL,
            thread_id TEXT,
            in_scope INTEGER NOT NULL CHECK (in_scope IN (0, 1)),
            at_mentioned INTEGER NOT NULL CHECK (at_mentioned IN (0, 1)),
            gate_verdict TEXT NOT NULL CHECK (gate_verdict IN ('drop', 'direct', 'candidate')),
            summary TEXT,
            verdict TEXT NOT NULL CHECK (verdict IN ('would_accept', 'ignore', 'direct')),
            reason TEXT NOT NULL,
            rule_version TEXT NOT NULL,
            evidence TEXT
        );
        CREATE TABLE IF NOT EXISTS tickets (
            id TEXT PRIMARY KEY,
            source TEXT NOT NULL,
            sender TEXT,
            thread_id TEXT,
            session_id TEXT,
            status TEXT NOT NULL CHECK (status IN
                ('observing', 'running', 'needs_human', 'dormant', 'closed')),
            mandate TEXT,
            policy_version TEXT NOT NULL,
            evidence TEXT,
            created_at TEXT NOT NULL,
            updated_at TEXT NOT NULL
        );
        CREATE INDEX IF NOT EXISTS idx_observations_created
            ON observations(created_at);
        """
    )
    con.execute(
        "INSERT OR IGNORE INTO meta(key, value) VALUES('schema_version', ?)",
        (SCHEMA_VERSION,),
    )
    con.commit()


def gate_decision(source, sender, in_scope, at_mentioned):
    """Metadata-only. Never inspects message text."""
    if source not in TRUSTED_SOURCES:
        return "drop", ["source not in allowlist"]
    if sender not in TRUSTED_SENDERS:
        return "drop", ["sender not in allowlist"]
    if not in_scope:
        return "drop", ["source out of receive scope"]
    if at_mentioned:
        return "direct", ["trusted identity + explicit mention"]
    return "candidate", ["trusted identity, no mention -> needs assessment"]


def cmd_gate(args):
    verdict, reasons = gate_decision(
        args.source, args.sender, bool(args.in_scope), bool(args.at_mentioned)
    )
    print(json.dumps({"verdict": verdict, "reasons": reasons}, ensure_ascii=False))


def cmd_observe(args):
    gate_verdict, _ = gate_decision(
        args.source, args.sender, bool(args.in_scope), bool(args.at_mentioned)
    )
    if gate_verdict == "drop" and args.verdict != "ignore":
        print("WARNING: divergent observation (gate=drop, verdict=%s)"
              % args.verdict, file=sys.stderr)
    con = connect(args.db)
    init(con)
    con.execute(
        """INSERT INTO observations
           (created_at, source, sender, thread_id, in_scope, at_mentioned,
            gate_verdict, summary, verdict, reason, rule_version, evidence)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
        (
            now(), args.source, args.sender, args.thread_id,
            int(bool(args.in_scope)), int(bool(args.at_mentioned)),
            gate_verdict, args.summary, args.verdict, args.reason,
            args.rule_version or POLICY_VERSION, args.evidence,
        ),
    )
    con.commit()
    row_id = con.execute("SELECT last_insert_rowid()").fetchone()[0]
    print(json.dumps({"observation_id": row_id, "gate_verdict": gate_verdict},
                     ensure_ascii=False))
    con.close()
    return 0


def cmd_list(args):
    if args.limit < 0:
        print("ERROR: --limit must be >= 0", file=sys.stderr)
        return 2
    con = connect(args.db)
    init(con)
    rows = con.execute(
        "SELECT * FROM observations ORDER BY id DESC LIMIT ?", (args.limit,)
    ).fetchall()
    con.close()
    print(json.dumps([dict(row) for row in rows], ensure_ascii=False, indent=2))


def cmd_stats(args):
    con = connect(args.db)
    init(con)
    observations = con.execute("SELECT COUNT(*) FROM observations").fetchone()[0]
    tickets = con.execute("SELECT COUNT(*) FROM tickets").fetchone()[0]
    by_verdict = {
        row["verdict"]: row["n"]
        for row in con.execute(
            "SELECT verdict, COUNT(*) AS n FROM observations GROUP BY verdict"
        )
    }
    con.close()
    print(json.dumps(
        {"observations": observations, "tickets": tickets,
         "by_verdict": by_verdict}, ensure_ascii=False
    ))


def cmd_init(args):
    con = connect(args.db)
    init(con)
    con.close()
    print(json.dumps({"db": args.db, "initialized": True}, ensure_ascii=False))


def build_parser():
    root_db = argparse.ArgumentParser(add_help=False)
    root_db.add_argument("--db", default=DEFAULT_DB, help="SQLite database path")
    sub_db = argparse.ArgumentParser(add_help=False)
    sub_db.add_argument("--db", default=argparse.SUPPRESS,
                        help="SQLite database path")
    parser = argparse.ArgumentParser(description=__doc__, parents=[root_db])
    sub = parser.add_subparsers(dest="command", required=True)

    sub.add_parser("init", parents=[sub_db]).set_defaults(func=cmd_init)

    g = sub.add_parser("gate", parents=[sub_db])
    g.add_argument("--source", default="manual")
    g.add_argument("--sender", default="owner")
    g.add_argument("--in-scope", type=int, choices=[0, 1], default=1)
    g.add_argument("--at-mentioned", type=int, choices=[0, 1], default=0)
    g.set_defaults(func=cmd_gate)

    o = sub.add_parser("observe", parents=[sub_db])
    o.add_argument("--source", default="manual")
    o.add_argument("--sender", default="owner")
    o.add_argument("--thread-id")
    o.add_argument("--in-scope", type=int, choices=[0, 1], default=1)
    o.add_argument("--at-mentioned", type=int, choices=[0, 1], default=0)
    o.add_argument("--summary", default="")
    o.add_argument("--verdict", required=True,
                   choices=["would_accept", "ignore", "direct"])
    o.add_argument("--reason", required=True)
    o.add_argument("--rule-version")
    o.add_argument("--evidence")
    o.set_defaults(func=cmd_observe)

    l = sub.add_parser("list", parents=[sub_db])
    l.add_argument("--limit", type=int, default=20)
    l.set_defaults(func=cmd_list)

    sub.add_parser("stats", parents=[sub_db]).set_defaults(func=cmd_stats)
    return parser


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    if hasattr(sys.stderr, "reconfigure"):
        sys.stderr.reconfigure(encoding="utf-8")
    args = build_parser().parse_args()
    return args.func(args) or 0


if __name__ == "__main__":
    sys.exit(main())
