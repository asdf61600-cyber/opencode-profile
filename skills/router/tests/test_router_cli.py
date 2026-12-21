import json
import os
import subprocess
import sys
import tempfile
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CLI = os.path.join(ROOT, "router.py")


class CliSmokeTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.db = os.path.join(self.tmp.name, "t.db")

    def tearDown(self):
        self.tmp.cleanup()

    def call(self, *args, expect=0):
        p = subprocess.run([sys.executable, CLI, "--db", self.db, *args],
                           capture_output=True, text=True, encoding="utf-8")
        self.assertEqual(p.returncode, expect, p.stderr)
        return json.loads(p.stdout) if p.stdout.strip() else None

    def test_full_cycle(self):
        run = self.call("init", "--goal", "demo")["run_id"]
        self.call("add-node", "--run", run, "--id", "a", "--agent", "scout",
                  "--kind", "read", "--prompt", "look around")
        self.call("add-node", "--run", run, "--id", "b", "--agent", "reviewer",
                  "--kind", "read", "--prompt", "review", "--depends-on", "a")
        self.assertEqual(self.call("ready", "--run", run)["ready"], ["a"])
        self.call("start", "--run", run, "--node", "a")
        self.call("finish", "--run", run, "--node", "a", "--status", "done",
                  "--summary", "ok")
        self.assertEqual(self.call("ready", "--run", run)["ready"], ["b"])
        md = subprocess.run(
            [sys.executable, CLI, "--db", self.db, "report", "--run", run],
            capture_output=True, text=True, encoding="utf-8").stdout
        self.assertIn("demo", md)
        self.assertIn("b", md)

    def test_error_exit_code(self):
        p = subprocess.run(
            [sys.executable, CLI, "--db", self.db, "status", "--run", "nope"],
            capture_output=True, text=True, encoding="utf-8")
        self.assertEqual(p.returncode, 3)
        self.assertIn("error", json.loads(p.stderr))

    def test_skill_md_exists(self):
        self.assertTrue(os.path.exists(os.path.join(ROOT, "SKILL.md")))


if __name__ == "__main__":
    unittest.main()
