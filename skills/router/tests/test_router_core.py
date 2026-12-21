import os
import sys
import tempfile
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)

from router_core import (  # noqa: E402
    RouterError, _node, add_node, connect, create_run, ensure_schema, finish_node,
    get_run, ready_nodes, reassign_node, replan_node, report, resume, retry_node,
    run_status, start_node, validate_run,
)


class Base(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.db = os.path.join(self.tmp.name, "t.db")
        self.con = connect(self.db)
        ensure_schema(self.con)

    def tearDown(self):
        self.con.close()
        self.tmp.cleanup()


class SchemaTest(Base):
    def test_idempotent_and_additive(self):
        self.con.execute("CREATE TABLE observations (id INTEGER PRIMARY KEY, summary TEXT)")
        self.con.execute("INSERT INTO observations(summary) VALUES ('keep me')")
        self.con.commit()
        ensure_schema(self.con)
        ensure_schema(self.con)
        tables = {r[0] for r in self.con.execute(
            "SELECT name FROM sqlite_master WHERE type='table'")}
        self.assertTrue({"router_runs", "router_nodes", "router_edges",
                         "router_events", "observations"} <= tables)
        self.assertEqual(
            self.con.execute("SELECT summary FROM observations").fetchone()[0], "keep me")

    def test_create_and_get_run(self):
        run = create_run(self.con, "demo", max_parallel=3)
        self.assertTrue(run["run_id"].startswith("run-"))
        self.assertEqual(run["status"], "active")
        self.assertEqual(run["max_parallel"], 3)
        self.assertEqual(get_run(self.con, run["run_id"])["goal"], "demo")

    def test_missing_run(self):
        with self.assertRaises(RouterError) as cm:
            get_run(self.con, "nope")
        self.assertEqual(cm.exception.code, 3)


class AddNodeTest(Base):
    def setUp(self):
        super().setUp()
        self.run = create_run(self.con, "demo")["run_id"]

    def test_add_and_read_back(self):
        n = add_node(self.con, self.run, "api_audit", "scout", "read", "inspect API")
        self.assertEqual(n["status"], "pending")
        self.assertEqual(n["owns"], [])
        self.assertEqual(n["depends_on"], [])

    def test_case_insensitive_duplicate(self):
        add_node(self.con, self.run, "API", "scout", "read", "x")
        with self.assertRaises(RouterError) as cm:
            add_node(self.con, self.run, "api", "scout", "read", "y")
        self.assertEqual(cm.exception.code, 4)

    def test_rejects_bad_agent_kind_and_prompt(self):
        for kwargs in (
            dict(agent="hacker", kind="read", prompt="x"),
            dict(agent="scout", kind="exec", prompt="x"),
            dict(agent="scout", kind="read", prompt="  "),
        ):
            with self.assertRaises(RouterError):
                add_node(self.con, self.run, "n1", **kwargs)

    def test_write_node_needs_owns_or_worktree(self):
        with self.assertRaises(RouterError):
            add_node(self.con, self.run, "w1", "implementer", "write", "edit")
        n = add_node(self.con, self.run, "w1", "implementer", "write", "edit",
                     owns=["src/a.py"])
        self.assertEqual(n["owns"], ["src/a.py"])

    def test_unknown_and_self_dependency(self):
        with self.assertRaises(RouterError):
            add_node(self.con, self.run, "a", "scout", "read", "x",
                     depends_on=["ghost"])
        with self.assertRaises(RouterError):
            add_node(self.con, self.run, "b", "scout", "read", "x", depends_on=["b"])

    def test_dependency_recorded(self):
        add_node(self.con, self.run, "a", "scout", "read", "x")
        n = add_node(self.con, self.run, "b", "scout", "read", "y", depends_on=["a"])
        self.assertEqual(n["depends_on"], ["a"])


class ValidateTest(Base):
    def setUp(self):
        super().setUp()
        self.run = create_run(self.con, "demo")["run_id"]

    def test_clean_graph(self):
        add_node(self.con, self.run, "a", "scout", "read", "x")
        add_node(self.con, self.run, "b", "scout", "read", "y", depends_on=["a"])
        self.assertEqual(validate_run(self.con, self.run), [])

    def test_cycle_detected(self):
        add_node(self.con, self.run, "a", "scout", "read", "x")
        add_node(self.con, self.run, "b", "scout", "read", "y", depends_on=["a"])
        # add_node prevents a new edge that would close a cycle, so plant it directly
        self.con.execute(
            "INSERT INTO router_edges(run_id, node_id, depends_on) VALUES (?, ?, ?)",
            (self.run, "a", "b"))
        self.con.commit()
        self.assertTrue(any("cycle" in e.lower()
                            for e in validate_run(self.con, self.run)))

    def test_unordered_ownership_overlap_rejected(self):
        add_node(self.con, self.run, "a", "implementer", "write", "x",
                 owns=["src/m.py"])
        add_node(self.con, self.run, "b", "implementer", "write", "y",
                 owns=["src/m.py"])
        self.assertTrue(any("overlap" in e for e in validate_run(self.con, self.run)))

    def test_ordered_ownership_overlap_allowed(self):
        add_node(self.con, self.run, "a", "implementer", "write", "x",
                 owns=["src/m.py"])
        add_node(self.con, self.run, "b", "implementer", "write", "y",
                 owns=["src/m.py"], depends_on=["a"])
        self.assertEqual(validate_run(self.con, self.run), [])

    def test_worktree_write_exempt(self):
        add_node(self.con, self.run, "a", "implementer", "write", "x",
                 owns=["src/m.py"])
        add_node(self.con, self.run, "b", "implementer", "write", "y",
                 owns=["src/m.py"], use_worktree=True)
        self.assertEqual(validate_run(self.con, self.run), [])


class ReadyTest(Base):
    def setUp(self):
        super().setUp()
        self.run = create_run(self.con, "demo", max_parallel=2)["run_id"]

    def mark(self, node, status):
        self.con.execute(
            "UPDATE router_nodes SET status=? WHERE run_id=? AND node_id=?",
            (status, self.run, node))
        self.con.commit()

    def test_dependency_order(self):
        add_node(self.con, self.run, "a", "scout", "read", "x")
        add_node(self.con, self.run, "b", "scout", "read", "y", depends_on=["a"])
        self.assertEqual(ready_nodes(self.con, self.run)["ready"], ["a"])
        self.mark("a", "done")
        self.assertEqual(ready_nodes(self.con, self.run)["ready"], ["b"])

    def test_parallel_cap(self):
        for n in "abc":
            add_node(self.con, self.run, n, "scout", "read", "x")
        self.assertEqual(ready_nodes(self.con, self.run)["ready"], ["a", "b"])

    def test_running_node_consumes_slot(self):
        add_node(self.con, self.run, "a", "scout", "read", "x")
        add_node(self.con, self.run, "b", "scout", "read", "y")
        add_node(self.con, self.run, "c", "scout", "read", "z")
        self.mark("a", "running")
        self.assertEqual(ready_nodes(self.con, self.run)["ready"], ["b"])

    def test_overlapping_write_blocked(self):
        add_node(self.con, self.run, "w1", "implementer", "write", "x",
                 owns=["src/m.py"])
        add_node(self.con, self.run, "w2", "implementer", "write", "y",
                 owns=["src/m.py"])
        r = ready_nodes(self.con, self.run)
        self.assertEqual(r["ready"], ["w1"])
        self.assertTrue(any(b["node_id"] == "w2" for b in r["blocked"]))

    def test_disjoint_writes_both_ready(self):
        add_node(self.con, self.run, "w1", "implementer", "write", "x",
                 owns=["src/a.py"])
        add_node(self.con, self.run, "w2", "implementer", "write", "y",
                 owns=["src/b.py"])
        self.assertEqual(ready_nodes(self.con, self.run)["ready"], ["w1", "w2"])

    def test_failed_dependency_blocks(self):
        add_node(self.con, self.run, "a", "scout", "read", "x")
        add_node(self.con, self.run, "b", "scout", "read", "y", depends_on=["a"])
        self.mark("a", "failed")
        r = ready_nodes(self.con, self.run)
        self.assertEqual(r["ready"], [])
        self.assertTrue(any(b["node_id"] == "b" for b in r["blocked"]))


class LifecycleTest(Base):
    def setUp(self):
        super().setUp()
        self.run = create_run(self.con, "demo")["run_id"]
        add_node(self.con, self.run, "a", "scout", "read", "x")
        add_node(self.con, self.run, "b", "scout", "read", "y", depends_on=["a"])

    def test_start_and_finish(self):
        self.assertEqual(start_node(self.con, self.run, "a")["status"], "running")
        done = finish_node(self.con, self.run, "a", "done", summary="ok")
        self.assertEqual(done["status"], "done")
        self.assertEqual(ready_nodes(self.con, self.run)["ready"], ["b"])

    def test_start_not_ready(self):
        with self.assertRaises(RouterError) as cm:
            start_node(self.con, self.run, "b")
        self.assertEqual(cm.exception.code, 4)

    def test_finish_requires_running(self):
        with self.assertRaises(RouterError):
            finish_node(self.con, self.run, "a", "done")

    def test_retry_and_exhaustion(self):
        start_node(self.con, self.run, "a")
        finish_node(self.con, self.run, "a", "failed", error="boom")
        self.assertEqual(retry_node(self.con, self.run, "a")["status"], "pending")
        start_node(self.con, self.run, "a")
        finish_node(self.con, self.run, "a", "failed", error="boom again")
        with self.assertRaises(RouterError):
            retry_node(self.con, self.run, "a")

    def test_reassign_resets_attempts(self):
        start_node(self.con, self.run, "a")
        finish_node(self.con, self.run, "a", "failed", error="boom")
        n = reassign_node(self.con, self.run, "a", "reviewer")
        self.assertEqual((n["status"], n["assigned_agent"], n["attempts"]),
                         ("pending", "reviewer", 0))

    def test_run_finishes_done(self):
        start_node(self.con, self.run, "a")
        finish_node(self.con, self.run, "a", "done")
        start_node(self.con, self.run, "b")
        finish_node(self.con, self.run, "b", "done")
        self.assertEqual(get_run(self.con, self.run)["status"], "done")

    def test_run_stays_active_while_failure_is_recoverable(self):
        start_node(self.con, self.run, "a")
        finish_node(self.con, self.run, "a", "failed", error="boom")
        # b is still pending: the failure can still be retried/reassigned/replanned
        self.assertEqual(get_run(self.con, self.run)["status"], "active")

    def test_run_failed_when_no_work_left(self):
        run2 = create_run(self.con, "solo")["run_id"]
        add_node(self.con, run2, "only", "scout", "read", "x")
        start_node(self.con, run2, "only")
        finish_node(self.con, run2, "only", "failed", error="boom")
        self.assertEqual(get_run(self.con, run2)["status"], "failed")


class ReplanTest(Base):
    def setUp(self):
        super().setUp()
        self.run = create_run(self.con, "demo", max_parallel=4)["run_id"]
        add_node(self.con, self.run, "a", "scout", "read", "x")
        add_node(self.con, self.run, "b", "scout", "read", "y", depends_on=["a"])
        add_node(self.con, self.run, "c", "scout", "read", "z")
        start_node(self.con, self.run, "a")
        finish_node(self.con, self.run, "a", "failed", error="source missing")

    def test_replan_replaces_failed_node(self):
        out = replan_node(self.con, self.run, "a", {"nodes": [
            {"id": "a1", "agent": "scout", "kind": "read", "prompt": "first half"},
            {"id": "a2", "agent": "scout", "kind": "read", "prompt": "second half"},
            {"id": "b", "agent": "scout", "kind": "read", "prompt": "y",
             "depends_on": ["a1", "a2"]},
        ]}, reason="split source")
        self.assertEqual(out["node"]["status"], "replanned")
        self.assertEqual(_node(self.con, self.run, "b")["depends_on"], ["a1", "a2"])
        self.assertEqual(_node(self.con, self.run, "c")["status"], "skipped")
        self.assertEqual(ready_nodes(self.con, self.run)["ready"], ["a1", "a2"])

    def test_replan_refused_while_running(self):
        add_node(self.con, self.run, "d", "scout", "read", "w")
        start_node(self.con, self.run, "d")
        with self.assertRaises(RouterError):
            replan_node(self.con, self.run, "a", {"nodes": [
                {"id": "a1", "agent": "scout", "kind": "read", "prompt": "x"}]})

    def test_replan_requires_failed_node_and_nonempty_plan(self):
        with self.assertRaises(RouterError):
            replan_node(self.con, self.run, "b", {"nodes": [
                {"id": "z", "agent": "scout", "kind": "read", "prompt": "x"}]})
        with self.assertRaises(RouterError):
            replan_node(self.con, self.run, "a", {"nodes": []})

    def test_replan_cannot_depend_on_replanned_node(self):
        with self.assertRaises(RouterError):
            replan_node(self.con, self.run, "a", {"nodes": [
                {"id": "a1", "agent": "scout", "kind": "read", "prompt": "x",
                 "depends_on": ["a"]}]})


class StatusTest(Base):
    def setUp(self):
        super().setUp()
        self.run = create_run(self.con, "Ship a demo")["run_id"]
        add_node(self.con, self.run, "a", "scout", "read", "x")
        add_node(self.con, self.run, "b", "implementer", "write", "y",
                 owns=["src/m.py"], depends_on=["a"])

    def test_status_counts_and_resume(self):
        start_node(self.con, self.run, "a")
        finish_node(self.con, self.run, "a", "done", summary="found it")
        s = run_status(self.con, self.run)
        self.assertEqual(s["counts"].get("done"), 1)
        self.assertEqual(s["counts"].get("pending"), 1)
        r = resume(self.con, self.run)
        self.assertEqual(r["ready"]["ready"], ["b"])
        self.assertEqual(r["status"]["run"]["goal"], "Ship a demo")

    def test_report_markdown(self):
        start_node(self.con, self.run, "a")
        finish_node(self.con, self.run, "a", "done", summary="found it")
        md = report(self.con, self.run)
        for needle in ("Ship a demo", "a", "scout", "done", "found it"):
            self.assertIn(needle, md)


if __name__ == "__main__":
    unittest.main()
