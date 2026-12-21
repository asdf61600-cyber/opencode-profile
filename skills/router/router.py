#!/usr/bin/env python3
"""CLI for the Router task-graph state machine.

Examples:
  python router.py init --goal "Review the parser"
  python router.py add-node --run RUN --id audit --agent scout --kind read --prompt "..."
  python router.py validate --run RUN
  python router.py ready --run RUN
  python router.py start --run RUN --node audit
  python router.py finish --run RUN --node audit --status done --summary "..."
  python router.py report --run RUN
"""
import argparse
import json
import sys

import router_core as rc


def emit(obj):
    print(json.dumps(obj, ensure_ascii=False, indent=2))


def _csv(value):
    return [part.strip() for part in (value or "").split(",") if part.strip()]


def build_parser():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--db", default=rc.DEFAULT_DB)
    sub = parser.add_subparsers(dest="command", required=True)

    p = sub.add_parser("init")
    p.add_argument("--goal", required=True)
    p.add_argument("--max-parallel", type=int, default=4)

    p = sub.add_parser("add-node")
    p.add_argument("--run", required=True)
    p.add_argument("--id", required=True)
    p.add_argument("--agent", required=True)
    p.add_argument("--kind", required=True)
    p.add_argument("--prompt", required=True)
    p.add_argument("--depends-on", default="")
    p.add_argument("--owns", default="")
    p.add_argument("--worktree", action="store_true")
    p.add_argument("--max-attempts", type=int, default=2)

    p = sub.add_parser("validate")
    p.add_argument("--run", required=True)

    p = sub.add_parser("ready")
    p.add_argument("--run", required=True)

    p = sub.add_parser("start")
    p.add_argument("--run", required=True)
    p.add_argument("--node", required=True)
    p.add_argument("--worktree-path")

    p = sub.add_parser("finish")
    p.add_argument("--run", required=True)
    p.add_argument("--node", required=True)
    p.add_argument("--status", required=True, choices=["done", "failed"])
    p.add_argument("--summary")
    p.add_argument("--result")
    p.add_argument("--output-file")
    p.add_argument("--error")

    p = sub.add_parser("retry")
    p.add_argument("--run", required=True)
    p.add_argument("--node", required=True)

    p = sub.add_parser("reassign")
    p.add_argument("--run", required=True)
    p.add_argument("--node", required=True)
    p.add_argument("--agent", required=True)

    p = sub.add_parser("replan")
    p.add_argument("--run", required=True)
    p.add_argument("--node", required=True)
    p.add_argument("--file", required=True)
    p.add_argument("--reason")

    p = sub.add_parser("status")
    p.add_argument("--run", required=True)

    p = sub.add_parser("resume")
    p.add_argument("--run", required=True)

    p = sub.add_parser("report")
    p.add_argument("--run", required=True)
    return parser


def main(argv=None):
    for stream in (sys.stdout, sys.stderr):
        if hasattr(stream, "reconfigure"):
            stream.reconfigure(encoding="utf-8")
    args = build_parser().parse_args(argv)
    con = rc.connect(args.db)
    rc.ensure_schema(con)
    try:
        if args.command == "init":
            emit(rc.create_run(con, args.goal, args.max_parallel))
        elif args.command == "add-node":
            emit(rc.add_node(
                con, args.run, args.id, args.agent, args.kind, args.prompt,
                depends_on=_csv(args.depends_on), owns=_csv(args.owns),
                use_worktree=args.worktree, max_attempts=args.max_attempts))
        elif args.command == "validate":
            errors = rc.validate_run(con, args.run)
            emit({"ok": not errors, "errors": errors})
            return 0 if not errors else 2
        elif args.command == "ready":
            emit(rc.ready_nodes(con, args.run))
        elif args.command == "start":
            emit(rc.start_node(con, args.run, args.node, args.worktree_path))
        elif args.command == "finish":
            emit(rc.finish_node(
                con, args.run, args.node, args.status, summary=args.summary,
                result=args.result, output_path=args.output_file, error=args.error))
        elif args.command == "retry":
            emit(rc.retry_node(con, args.run, args.node))
        elif args.command == "reassign":
            emit(rc.reassign_node(con, args.run, args.node, args.agent))
        elif args.command == "replan":
            with open(args.file, encoding="utf-8") as fh:
                plan = json.load(fh)
            emit(rc.replan_node(con, args.run, args.node, plan, args.reason))
        elif args.command == "status":
            emit(rc.run_status(con, args.run))
        elif args.command == "resume":
            emit(rc.resume(con, args.run))
        elif args.command == "report":
            sys.stdout.write(rc.report(con, args.run))
        return 0
    except rc.RouterError as exc:
        print(json.dumps({"error": str(exc), "code": exc.code}, ensure_ascii=False),
              file=sys.stderr)
        return exc.code
    finally:
        con.close()


if __name__ == "__main__":
    sys.exit(main())
