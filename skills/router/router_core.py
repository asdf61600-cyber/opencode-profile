#!/usr/bin/env python3
"""Task-graph router state machine for OpenCode (SQLite, stdlib only).

State lives in the existing tickets.db as additive tables only:
router_runs, router_nodes, router_edges, router_events.

The main agent dispatches ready nodes through the ``subagent`` tool; this
module never spawns anything itself.
"""
import json
import os
import sqlite3
import uuid
from datetime import datetime, timezone

DEFAULT_DB = os.path.join(
    os.path.expanduser("~"), ".config", "opencode", "tickets", "tickets.db"
)
ALLOWED_AGENTS = ("scout", "implementer", "reviewer", "ui-drafter")
FAILED_LIKE = ("failed", "skipped", "replanned", "abandoned")


class RouterError(Exception):
    def __init__(self, message, code=2):
        super().__init__(message)
        self.code = code


def now():
    return datetime.now(timezone.utc).astimezone().isoformat(timespec="seconds")


def connect(path=DEFAULT_DB):
    os.makedirs(os.path.dirname(os.path.abspath(path)), exist_ok=True)
    con = sqlite3.connect(path)
    con.row_factory = sqlite3.Row
    return con


DDL = """
PRAGMA journal_mode = WAL;
CREATE TABLE IF NOT EXISTS router_runs (
    run_id TEXT PRIMARY KEY,
    goal TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('active','done','failed','cancelled')),
    max_parallel INTEGER NOT NULL DEFAULT 4,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS router_nodes (
    run_id TEXT NOT NULL,
    node_id TEXT NOT NULL,
    seq INTEGER NOT NULL,
    agent TEXT NOT NULL,
    kind TEXT NOT NULL CHECK (kind IN ('read','write')),
    prompt TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN
        ('pending','running','done','failed','skipped','replanned','abandoned')),
    attempts INTEGER NOT NULL DEFAULT 0,
    max_attempts INTEGER NOT NULL DEFAULT 2,
    assigned_agent TEXT,
    owns TEXT NOT NULL DEFAULT '[]',
    use_worktree INTEGER NOT NULL DEFAULT 0,
    worktree_path TEXT,
    summary TEXT,
    result TEXT,
    output_path TEXT,
    error TEXT,
    created_at TEXT NOT NULL,
    started_at TEXT,
    finished_at TEXT,
    PRIMARY KEY (run_id, node_id)
);
CREATE TABLE IF NOT EXISTS router_edges (
    run_id TEXT NOT NULL,
    node_id TEXT NOT NULL,
    depends_on TEXT NOT NULL,
    PRIMARY KEY (run_id, node_id, depends_on)
);
CREATE TABLE IF NOT EXISTS router_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    run_id TEXT NOT NULL,
    node_id TEXT,
    event TEXT NOT NULL,
    detail TEXT,
    created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_router_nodes_run ON router_nodes(run_id, seq);
CREATE INDEX IF NOT EXISTS idx_router_events_run ON router_events(run_id, id);
"""


def ensure_schema(con):
    con.executescript(DDL)
    con.commit()


def create_run(con, goal, max_parallel=4):
    if not goal or not goal.strip():
        raise RouterError("goal required")
    if max_parallel < 1:
        raise RouterError("max_parallel must be >= 1")
    ensure_schema(con)
    run_id = "run-" + datetime.now().strftime("%Y%m%d-%H%M%S") + "-" + uuid.uuid4().hex[:4]
    t = now()
    con.execute(
        "INSERT INTO router_runs(run_id, goal, status, max_parallel, created_at, updated_at)"
        " VALUES (?, ?, 'active', ?, ?, ?)",
        (run_id, goal, max_parallel, t, t),
    )
    con.commit()
    return get_run(con, run_id)


def get_run(con, run_id):
    row = con.execute("SELECT * FROM router_runs WHERE run_id = ?", (run_id,)).fetchone()
    if not row:
        raise RouterError("run not found: %s" % run_id, 3)
    return dict(row)


def _nodes(con, run_id):
    rows = con.execute(
        "SELECT * FROM router_nodes WHERE run_id = ? ORDER BY seq", (run_id,)
    ).fetchall()
    nodes = []
    for row in rows:
        d = dict(row)
        d["depends_on"] = [
            r["depends_on"] for r in con.execute(
                "SELECT depends_on FROM router_edges"
                " WHERE run_id = ? AND node_id = ? ORDER BY rowid",
                (run_id, d["node_id"]),
            )
        ]
        d["owns"] = json.loads(d["owns"])
        nodes.append(d)
    return nodes


def _node(con, run_id, node_id):
    for n in _nodes(con, run_id):
        if n["node_id"].lower() == node_id.lower():
            return n
    raise RouterError("node not found: %s" % node_id, 3)


def _event(con, run_id, node_id, event, detail=None):
    con.execute(
        "INSERT INTO router_events(run_id, node_id, event, detail, created_at)"
        " VALUES (?, ?, ?, ?, ?)",
        (run_id, node_id, event, detail, now()),
    )


def _insert_node(con, run_id, node_id, agent, kind, prompt, depends_on=(),
                 owns=(), use_worktree=False, max_attempts=2):
    seq = con.execute(
        "SELECT COALESCE(MAX(seq), 0) + 1 FROM router_nodes WHERE run_id = ?",
        (run_id,),
    ).fetchone()[0]
    con.execute(
        "INSERT INTO router_nodes(run_id, node_id, seq, agent, kind, prompt, status,"
        " attempts, max_attempts, owns, use_worktree, created_at)"
        " VALUES (?, ?, ?, ?, ?, ?, 'pending', 0, ?, ?, ?, ?)",
        (run_id, node_id, seq, agent, kind, prompt, max_attempts,
         json.dumps(list(owns)), int(bool(use_worktree)), now()),
    )
    for dep in depends_on:
        con.execute(
            "INSERT INTO router_edges(run_id, node_id, depends_on) VALUES (?, ?, ?)",
            (run_id, node_id, dep),
        )
    _event(con, run_id, node_id, "added",
           json.dumps({"agent": agent, "kind": kind,
                       "depends_on": list(depends_on)}, ensure_ascii=False))


def add_node(con, run_id, node_id, agent, kind, prompt, depends_on=(),
             owns=(), use_worktree=False, max_attempts=2):
    get_run(con, run_id)
    if not node_id or not node_id.strip():
        raise RouterError("node id required")
    if agent not in ALLOWED_AGENTS:
        raise RouterError("agent must be one of %s" % (ALLOWED_AGENTS,))
    if kind not in ("read", "write"):
        raise RouterError("kind must be read or write")
    if not prompt or not prompt.strip():
        raise RouterError("prompt required")
    if max_attempts < 1:
        raise RouterError("max_attempts must be >= 1")
    existing = _nodes(con, run_id)
    if any(n["node_id"].lower() == node_id.lower() for n in existing):
        raise RouterError("duplicate node id (case-insensitive): %s" % node_id, 4)
    if kind == "write" and not use_worktree and not owns:
        raise RouterError("write node must declare owns paths or use_worktree")
    for dep in depends_on:
        if not any(n["node_id"].lower() == dep.lower() for n in existing):
            raise RouterError("unknown dependency: %s" % dep)
        if dep.lower() == node_id.lower():
            raise RouterError("node cannot depend on itself")
    _insert_node(con, run_id, node_id, agent, kind, prompt, depends_on, owns,
                 use_worktree, max_attempts)
    con.commit()
    return _node(con, run_id, node_id)


def _adjacency(nodes):
    return {n["node_id"].lower(): [d.lower() for d in n["depends_on"]]
            for n in nodes}


def _ancestors(adj, start):
    seen, stack = set(), list(adj.get(start, []))
    while stack:
        cur = stack.pop()
        if cur in seen:
            continue
        seen.add(cur)
        stack.extend(adj.get(cur, []))
    return seen


def _has_cycle(adj):
    white, gray, black = 0, 1, 2
    color = {k: white for k in adj}

    def visit(u):
        color[u] = gray
        for v in adj.get(u, []):
            if v not in color:
                continue
            if color[v] == gray:
                return True
            if color[v] == white and visit(v):
                return True
        color[u] = black
        return False

    return any(color[k] == white and visit(k) for k in list(color))


def validate_run(con, run_id):
    get_run(con, run_id)
    nodes = _nodes(con, run_id)
    ids = {n["node_id"].lower() for n in nodes}
    adj = _adjacency(nodes)
    errors = []
    for n in nodes:
        for dep in n["depends_on"]:
            if dep.lower() not in ids:
                errors.append("%s: unknown dependency %s" % (n["node_id"], dep))
    if _has_cycle(adj):
        errors.append("cycle detected in dependency graph")
    for i, a in enumerate(nodes):
        for b in nodes[i + 1:]:
            if a["kind"] != "write" or b["kind"] != "write":
                continue
            if a["use_worktree"] or b["use_worktree"]:
                continue
            overlap = set(a["owns"]) & set(b["owns"])
            if not overlap:
                continue
            al, bl = a["node_id"].lower(), b["node_id"].lower()
            if bl in _ancestors(adj, al) or al in _ancestors(adj, bl):
                continue
            errors.append(
                "ownership overlap between %s and %s (not ordered): %s"
                % (a["node_id"], b["node_id"], sorted(overlap)))
    return errors


def ready_nodes(con, run_id):
    run = get_run(con, run_id)
    nodes = _nodes(con, run_id)
    running = [n for n in nodes if n["status"] == "running"]
    slots = max(0, run["max_parallel"] - len(running))
    result = {"ready": [], "blocked": [], "running": len(running), "slots": slots}
    if run["status"] != "active":
        return result
    by_id = {n["node_id"].lower(): n for n in nodes}
    running_write = [set(n["owns"]) for n in running
                     if n["kind"] == "write" and not n["use_worktree"]]
    chosen_write = []
    for n in nodes:
        if n["status"] != "pending":
            continue
        deps = [by_id[d.lower()] for d in n["depends_on"] if d.lower() in by_id]
        if any(d["status"] in FAILED_LIKE for d in deps):
            result["blocked"].append(
                {"node_id": n["node_id"], "reason": "dependency failed"})
            continue
        if not all(d["status"] == "done" for d in deps):
            continue
        if len(result["ready"]) >= slots:
            continue
        if n["kind"] == "write" and not n["use_worktree"]:
            owns = set(n["owns"])
            clash = (any(owns & o for o in running_write)
                     or any(owns & o for o in chosen_write))
            if clash:
                result["blocked"].append(
                    {"node_id": n["node_id"],
                     "reason": "ownership conflict with running/ready write node"})
                continue
            chosen_write.append(owns)
        result["ready"].append(n["node_id"])
    return result


def _refresh_run(con, run_id):
    nodes = _nodes(con, run_id)
    if any(n["status"] in ("pending", "running") for n in nodes):
        status = "active"
    elif any(n["status"] in ("failed", "abandoned") for n in nodes):
        status = "failed"
    else:
        status = "done"
    con.execute(
        "UPDATE router_runs SET status = ?, updated_at = ? WHERE run_id = ?",
        (status, now(), run_id))


def start_node(con, run_id, node_id, worktree_path=None):
    n = _node(con, run_id, node_id)
    if n["status"] != "pending":
        raise RouterError("node %s is %s, not pending" % (n["node_id"], n["status"]), 4)
    ready = ready_nodes(con, run_id)
    if n["node_id"] not in ready["ready"]:
        raise RouterError("node %s is not ready: %s" % (n["node_id"], ready), 4)
    con.execute(
        "UPDATE router_nodes SET status = 'running', attempts = attempts + 1,"
        " started_at = ?, assigned_agent = COALESCE(assigned_agent, agent),"
        " worktree_path = COALESCE(?, worktree_path)"
        " WHERE run_id = ? AND node_id = ?",
        (now(), worktree_path, run_id, n["node_id"]))
    _event(con, run_id, n["node_id"], "started")
    con.commit()
    return _node(con, run_id, n["node_id"])


def finish_node(con, run_id, node_id, status, summary=None, result=None,
                output_path=None, error=None):
    if status not in ("done", "failed"):
        raise RouterError("finish status must be done or failed")
    for key, value in (("summary", summary), ("result", result),
                       ("output_path", output_path), ("error", error)):
        if value is not None and not isinstance(value, str):
            raise RouterError("%s must be a string" % key)
    n = _node(con, run_id, node_id)
    if n["status"] != "running":
        raise RouterError("node %s is %s, not running" % (n["node_id"], n["status"]), 4)
    con.execute(
        "UPDATE router_nodes SET status = ?, summary = COALESCE(?, summary),"
        " result = COALESCE(?, result), output_path = COALESCE(?, output_path),"
        " error = COALESCE(?, error), finished_at = ?"
        " WHERE run_id = ? AND node_id = ?",
        (status, summary, result, output_path, error, now(), run_id, n["node_id"]))
    _event(con, run_id, n["node_id"], status, error)
    _refresh_run(con, run_id)
    con.commit()
    return _node(con, run_id, n["node_id"])


def retry_node(con, run_id, node_id):
    n = _node(con, run_id, node_id)
    if n["status"] != "failed":
        raise RouterError("node %s is %s, not failed" % (n["node_id"], n["status"]), 4)
    if n["attempts"] >= n["max_attempts"]:
        raise RouterError(
            "attempts exhausted (%s/%s); reassign or replan"
            % (n["attempts"], n["max_attempts"]), 4)
    con.execute(
        "UPDATE router_nodes SET status = 'pending', started_at = NULL,"
        " finished_at = NULL WHERE run_id = ? AND node_id = ?",
        (run_id, n["node_id"]))
    _event(con, run_id, n["node_id"], "retry")
    _refresh_run(con, run_id)
    con.commit()
    return _node(con, run_id, n["node_id"])


def reassign_node(con, run_id, node_id, agent):
    if agent not in ALLOWED_AGENTS:
        raise RouterError("agent must be one of %s" % (ALLOWED_AGENTS,))
    n = _node(con, run_id, node_id)
    if n["status"] != "failed":
        raise RouterError("node %s is %s, not failed" % (n["node_id"], n["status"]), 4)
    con.execute(
        "UPDATE router_nodes SET status = 'pending', assigned_agent = ?,"
        " attempts = 0, started_at = NULL, finished_at = NULL"
        " WHERE run_id = ? AND node_id = ?",
        (agent, run_id, n["node_id"]))
    _event(con, run_id, n["node_id"], "reassigned", agent)
    _refresh_run(con, run_id)
    con.commit()
    return _node(con, run_id, n["node_id"])


def _spec_to_kwargs(spec):
    node_id = spec.get("id") or spec.get("node_id")
    if not node_id:
        raise RouterError("replan node needs id")
    agent = spec.get("agent", "scout")
    kind = spec.get("kind", "read")
    prompt = spec.get("prompt", "")
    owns = list(spec.get("owns", []))
    use_worktree = bool(spec.get("worktree", spec.get("use_worktree", False)))
    if agent not in ALLOWED_AGENTS:
        raise RouterError("agent must be one of %s" % (ALLOWED_AGENTS,))
    if kind not in ("read", "write"):
        raise RouterError("kind must be read or write")
    if not prompt.strip():
        raise RouterError("prompt required for replan node %s" % node_id)
    if kind == "write" and not use_worktree and not owns:
        raise RouterError("write node %s must declare owns or worktree" % node_id)
    return dict(
        node_id=node_id,
        agent=agent,
        kind=kind,
        prompt=prompt,
        depends_on=list(spec.get("depends_on", [])),
        owns=owns,
        use_worktree=use_worktree,
        max_attempts=int(spec.get("max_attempts", 2)),
    )


def replan_node(con, run_id, node_id, plan, reason=None):
    if not isinstance(plan, dict):
        raise RouterError("replan plan must be a JSON object")
    answered = _node(con, run_id, node_id)
    if answered["status"] != "failed":
        raise RouterError(
            "replan only from a failed node, not %s" % answered["status"], 4)
    if any(n["status"] == "running" for n in _nodes(con, run_id)):
        raise RouterError("cannot replan while nodes are running", 4)
    specs = [_spec_to_kwargs(s) for s in plan.get("nodes", [])]
    if not specs:
        raise RouterError("replan plan must contain at least one node")
    existing = {n["node_id"].lower(): n for n in _nodes(con, run_id)}
    plan_ids = {s["node_id"].lower() for s in specs}
    allowed_deps = (set(existing) - {answered["node_id"].lower()}) | plan_ids
    for spec in specs:
        if spec["node_id"].lower() == answered["node_id"].lower():
            raise RouterError("replan cannot redefine the answered node", 4)
        old = existing.get(spec["node_id"].lower())
        if old and old["status"] != "pending":
            raise RouterError(
                "cannot redefine node %s in status %s"
                % (old["node_id"], old["status"]), 4)
        for dep in spec["depends_on"]:
            if dep.lower() == answered["node_id"].lower():
                raise RouterError("replan node cannot depend on the replanned node")
            if dep.lower() not in allowed_deps:
                raise RouterError("unknown replan dependency: %s" % dep)
    con.execute(
        "UPDATE router_nodes SET status = 'replanned', finished_at = ?"
        " WHERE run_id = ? AND node_id = ?",
        (now(), run_id, answered["node_id"]))
    for spec in specs:
        old = existing.get(spec["node_id"].lower())
        if old:
            con.execute(
                "UPDATE router_nodes SET agent = ?, kind = ?, prompt = ?, owns = ?,"
                " use_worktree = ?, max_attempts = ? WHERE run_id = ? AND node_id = ?",
                (spec["agent"], spec["kind"], spec["prompt"],
                 json.dumps(spec["owns"]), int(spec["use_worktree"]),
                 spec["max_attempts"], run_id, old["node_id"]))
            con.execute(
                "DELETE FROM router_edges WHERE run_id = ? AND node_id = ?",
                (run_id, old["node_id"]))
            for dep in spec["depends_on"]:
                con.execute(
                    "INSERT INTO router_edges(run_id, node_id, depends_on)"
                    " VALUES (?, ?, ?)", (run_id, old["node_id"], dep))
        else:
            _insert_node(con, run_id, **spec)
    adj = _adjacency(_nodes(con, run_id))
    carry = set(plan_ids)
    for nid in list(carry):
        carry |= _ancestors(adj, nid)
    for n in _nodes(con, run_id):
        if n["status"] == "pending" and n["node_id"].lower() not in carry:
            con.execute(
                "UPDATE router_nodes SET status = 'skipped', error = ?, finished_at = ?"
                " WHERE run_id = ? AND node_id = ?",
                ("not carried by replan", now(), run_id, n["node_id"]))
    _event(con, run_id, answered["node_id"], "replanned", reason)
    _refresh_run(con, run_id)
    con.commit()
    return {"node": _node(con, run_id, answered["node_id"]),
            "added": [s["node_id"] for s in specs]}


_STATUS_FIELDS = ("node_id", "agent", "assigned_agent", "kind", "status", "attempts",
                  "max_attempts", "depends_on", "owns", "use_worktree",
                  "worktree_path", "summary", "output_path", "error")


def run_status(con, run_id):
    run = get_run(con, run_id)
    nodes = _nodes(con, run_id)
    counts = {}
    for n in nodes:
        counts[n["status"]] = counts.get(n["status"], 0) + 1
    return {"run": run, "counts": counts,
            "nodes": [{k: n[k] for k in _STATUS_FIELDS} for n in nodes]}


def resume(con, run_id):
    return {"status": run_status(con, run_id), "ready": ready_nodes(con, run_id)}


def _cell(value):
    if value is None:
        return ""
    return str(value).replace("|", "\\|").replace("\r", " ").replace("\n", " ")


def report(con, run_id):
    st = run_status(con, run_id)
    run = st["run"]
    lines = [
        "# Router run %s" % run["run_id"], "",
        "- Goal: %s" % run["goal"],
        "- Status: %s" % run["status"],
        "- Created: %s" % run["created_at"],
        "- Updated: %s" % run["updated_at"],
        "- Counts: %s" % json.dumps(st["counts"], ensure_ascii=False), "",
        "| Node | Agent | Kind | Status | Attempts | Summary | Output |",
        "|---|---|---|---|---|---|---|",
    ]
    for n in st["nodes"]:
        lines.append(
            "| %s | %s | %s | %s | %s/%s | %s | %s |"
            % (_cell(n["node_id"]), _cell(n["assigned_agent"]), _cell(n["kind"]),
               _cell(n["status"]), n["attempts"], n["max_attempts"],
               _cell(n["summary"]), _cell(n["output_path"])))
    failed = [n for n in st["nodes"] if n["status"] in ("failed", "abandoned")]
    if failed:
        lines += ["", "## Failed nodes", ""]
        for n in failed:
            lines.append("- %s: %s" % (n["node_id"], n["error"] or "(no error recorded)"))
    return "\n".join(lines) + "\n"
