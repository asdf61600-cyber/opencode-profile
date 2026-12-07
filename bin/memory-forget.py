#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""memory-forget.py — engram 记忆生命周期（L0~L4）审计 / 软删 / 硬删工具。

默认 --mode report: 只读打开 engram.db，只打分、只写报告，绝不修改数据库。
--mode soft: 先成功备份，再把 L4(>30 天) / L3(>180 天) 软删候选交给 `engram delete <id>`。
--mode hard: 先成功备份，再把 deleted_at 超过 90 天的 L3/L4 硬删（`engram delete <id> --hard`）。

只读约束: sqlite URI `file:...?mode=ro` + PRAGMA query_only，不拿写锁、不建临时表。

退出码: 0 正常 / 2 备份失败（未删除任何东西）/ 3 有删除失败 / 4 keep 清单损坏（未做任何操作）/ 1 其他错误。
"""

from __future__ import annotations

import argparse
import json
import math
import re
import sqlite3
import subprocess
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any
from urllib.parse import quote

DEFAULT_ENGRAM = r"C:\Users\Administrator\.opencode\bin\engram.exe"
DEFAULT_DB = r"C:\Users\Administrator\.engram\engram.db"
DEFAULT_ARCHIVE = r"C:\Users\Administrator\.memory-archive"
DEFAULT_KEEP = r"C:\Users\Administrator\.opencode\bin\memory-keep.json"
BACKUP_PS1 = r"C:\Users\Administrator\.opencode\bin\memory-backup.ps1"
POWERSHELL = r"C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe"

L0_TYPES = {"preference"}
L1_TYPES = {"architecture", "decision", "policy"}
L2_TYPES = {"bugfix", "pattern", "discovery", "config", "learning"}
L3_TYPES = {"session_summary", "manual"}
L4_TYPES = {"tool_use", "file_read", "command", "search"}

TAU = {"L0": 3650.0, "L1": 365.0, "L2": 120.0, "L3": 60.0, "L4": 14.0}
PRIOR = {"L0": 1.0, "L1": 0.8, "L2": 0.6, "L3": 0.35, "L4": 0.15}

SOFT_AGE = {"L3": 180.0, "L4": 30.0}
ARCHIVE_AGE = 365.0
ARCHIVE_SCORE = 0.30
REVIEW_AGE = 730.0
HARD_DELETE_AFTER_DAYS = 90.0

CANDIDATE_ACTIONS = {
    "soft_delete_candidate",
    "hard_delete_candidate",
    "archive_candidate",
    "review_candidate",
}


# ---------------------------------------------------------------- utilities
def setup_stdout() -> None:
    for stream in (sys.stdout, sys.stderr):
        try:
            stream.reconfigure(encoding="utf-8", errors="replace")
        except Exception:
            pass


def parse_ts(value: Any) -> datetime | None:
    """解析 SQLite / Go 写出的多种时间格式，统一成 aware UTC。"""
    if value is None:
        return None
    s = str(value).strip()
    if not s:
        return None
    if s.endswith("Z"):
        s = s[:-1] + "+00:00"
    # 9 位纳秒截断到 6 位微秒，兼容所有 Python 版本
    s = re.sub(r"(\.\d{6})\d+", r"\1", s)
    s = s.replace(" ", "T", 1)
    try:
        dt = datetime.fromisoformat(s)
    except ValueError:
        return None
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    return dt.astimezone(timezone.utc)


def now_utc(args_now: str | None) -> datetime:
    if args_now:
        dt = parse_ts(args_now)
        if dt is None:
            raise SystemExit(f"--now 无法解析: {args_now!r}")
        return dt
    return datetime.now(timezone.utc)


def classify(row: sqlite3.Row) -> tuple[str, bool]:
    """返回 (layer, unknown_type)。L0 优先: type=preference 或 scope=global。"""
    obs_type = (row["type"] or "").strip().lower()
    scope = (row["scope"] or "project").strip().lower()
    if obs_type in L0_TYPES or scope == "global":
        return "L0", False
    if obs_type in L1_TYPES:
        return "L1", False
    if obs_type in L2_TYPES:
        return "L2", False
    if obs_type in L3_TYPES:
        return "L3", False
    if obs_type in L4_TYPES:
        return "L4", False
    return "L2", True  # 未知 type 按 L2 处理，但只报告


class KeepError(RuntimeError):
    """keep 清单损坏。宁可中止，也不要在 L0 失去保护的情况下继续。"""


def load_keep(path: Path) -> tuple[dict[str, Any], str]:
    """读取 keep 清单。返回 (keep, warning)。

    支持 ids / topic_keys / entries[] / keywords。
    文件不存在 -> 空清单 + 警告（允许继续）；
    文件存在但解析失败或结构非法 -> 抛 KeepError（main 非 0 退出，绝不静默放行）。
    """
    keep: dict[str, Any] = {"ids": [], "topic_keys": [], "keywords": [], "entries": []}
    if not path.exists():
        return keep, f"keep 清单不存在，按空清单继续（仅按 L0 type/scope 保护）: {path}"
    try:
        data = json.loads(path.read_text(encoding="utf-8-sig"))
    except Exception as exc:  # 坏文件必须中止：不能在没有 L0 保护的情况下继续
        raise KeepError(
            f"keep 清单不是合法 JSON，已中止以保护 L0: {path}\n  {type(exc).__name__}: {exc}"
        ) from exc

    if isinstance(data, list):
        keep["ids"] = [str(x) for x in data]
        return keep, ""
    if not isinstance(data, dict):
        raise KeepError(f"keep 清单顶层必须是 object 或 list: {path}")

    keep["ids"] = [str(x) for x in (data.get("ids") or [])]
    keep["topic_keys"] = [str(x) for x in (data.get("topic_keys") or [])]
    keep["keywords"] = [str(x) for x in (data.get("keywords") or [])]
    entries = data.get("entries") or []
    if isinstance(entries, list):
        keep["entries"] = entries
        for entry in entries:
            if not isinstance(entry, dict):
                continue
            if entry.get("id") is not None:
                keep["ids"].append(str(entry["id"]))
            if entry.get("topic_key"):
                keep["topic_keys"].append(str(entry["topic_key"]))
            for kw in entry.get("keywords") or []:
                keep["keywords"].append(str(kw))
    keep["ids"] = list(dict.fromkeys(keep["ids"]))
    keep["topic_keys"] = list(dict.fromkeys(keep["topic_keys"]))
    keep["keywords"] = list(dict.fromkeys(x for x in keep["keywords"] if x.strip()))
    return keep, ""


def protected_by_keep(row: sqlite3.Row, keep: dict[str, Any]) -> str | None:
    if str(row["id"]) in keep["ids"]:
        return f"keep_list:id={row['id']}"
    topic = (row["topic_key"] or "").strip()
    if topic and topic in keep["topic_keys"]:
        return f"keep_list:topic_key={topic}"
    haystack = " ".join([(row["topic_key"] or ""), (row["title"] or "")]).lower()
    for kw in keep["keywords"]:
        if kw.lower() in haystack:
            return f"keep_list:keyword={kw}"
    return None


def score(age_days: float, layer: str, revision_count: int, duplicate_count: int) -> tuple[float, float, float, float]:
    r = math.pow(2.0, -age_days / TAU[layer])
    i = PRIOR[layer]
    u = min(1.0, max(0.0, (revision_count + duplicate_count - 1) / 5.0))
    s = 1.0 * (0.45 * r + 0.35 * i + 0.20 * u)
    return r, i, u, s


# ------------------------------------------------------------------ reading
def open_readonly(db_path: Path) -> sqlite3.Connection:
    if not db_path.exists():
        raise SystemExit(f"engram 数据库不存在: {db_path}")
    uri = "file:" + quote(db_path.as_posix(), safe="/:") + "?mode=ro"
    conn = sqlite3.connect(uri, uri=True, timeout=10.0)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA query_only=1")
    return conn


def fetch_rows(conn: sqlite3.Connection) -> list[sqlite3.Row]:
    cols = {r["name"] for r in conn.execute("PRAGMA table_info(observations)")}
    if not cols:
        raise SystemExit("observations 表不存在，engram 库结构异常")
    wanted = [
        "id", "sync_id", "session_id", "project", "type", "scope", "topic_key",
        "title", "revision_count", "duplicate_count", "last_seen_at", "pinned",
        "created_at", "updated_at", "deleted_at", "expires_at",
    ]
    select = ", ".join(c for c in wanted if c in cols)
    return list(conn.execute(f"SELECT {select} FROM observations ORDER BY id"))


def evaluate(row: sqlite3.Row, now: datetime, keep: dict[str, Any]) -> dict[str, Any]:
    layer, unknown = classify(row)
    created = parse_ts(row["created_at"])
    updated = parse_ts(row["updated_at"])
    last_seen = parse_ts(row["last_seen_at"] if "last_seen_at" in row.keys() else None)
    stamps = [x for x in (created, updated, last_seen) if x is not None]
    newest = max(stamps) if stamps else None
    age_days = max(0.0, (now - newest).total_seconds() / 86400.0) if newest else 0.0

    deleted_at = parse_ts(row["deleted_at"] if "deleted_at" in row.keys() else None)
    deleted_age = max(0.0, (now - deleted_at).total_seconds() / 86400.0) if deleted_at else None

    pinned = bool(row["pinned"])
    protected = protected_by_keep(row, keep)

    revision_count = int(row["revision_count"] or 1)
    duplicate_count = int(row["duplicate_count"] or 1)

    if pinned:
        r = i = u = None
        s = None
    else:
        r, i, u, s = score(age_days, layer, revision_count, duplicate_count)

    action = "keep"
    reason = "no rule triggered"
    if pinned:
        action, reason = "never_delete", "pinned: 永不自动删除"
    elif protected:
        action, reason = "never_delete", f"{protected}: 永不自动删除"
    elif layer == "L0":
        action, reason = "never_delete", "L0 身份/偏好: 永久保留，只报告"
    elif deleted_at is not None:
        if layer in ("L3", "L4") and deleted_age is not None and deleted_age > HARD_DELETE_AFTER_DAYS:
            action = "hard_delete_candidate"
            reason = f"已软删 {deleted_age:.1f} 天 > {HARD_DELETE_AFTER_DAYS:.0f} 天，可硬删"
        else:
            action = "already_deleted"
            reason = "已软删，且未到硬删年限"
    elif layer == "L4" and age_days > SOFT_AGE["L4"]:
        action = "soft_delete_candidate"
        reason = f"L4 瞬态，年龄 {age_days:.1f} 天 > {SOFT_AGE['L4']:.0f} 天"
    elif layer == "L3" and age_days > SOFT_AGE["L3"]:
        action = "soft_delete_candidate"
        reason = f"L3 情景日志，年龄 {age_days:.1f} 天 > {SOFT_AGE['L3']:.0f} 天"
    elif layer == "L2" and age_days > ARCHIVE_AGE and (s is not None and s < ARCHIVE_SCORE):
        action = "archive_candidate"
        reason = f"L2 经验，年龄 {age_days:.1f} 天 > {ARCHIVE_AGE:.0f} 且 S={s:.3f} < {ARCHIVE_SCORE}（人工归档）"
    elif layer == "L1" and age_days > REVIEW_AGE:
        action = "review_candidate"
        reason = f"L1 项目决策，年龄 {age_days:.1f} 天 > {REVIEW_AGE:.0f}（人工复查）"

    if unknown:
        reason = f"未知 type，按 L2 处理且只报告; {reason}"

    return {
        "id": row["id"],
        "sync_id": row["sync_id"] if "sync_id" in row.keys() else None,
        "project": row["project"] if "project" in row.keys() else None,
        "type": row["type"],
        "scope": row["scope"],
        "topic_key": row["topic_key"] if "topic_key" in row.keys() else None,
        "title": row["title"],
        "layer": layer,
        "R": None if r is None else round(r, 4),
        "I": None if i is None else round(i, 4),
        "U": None if u is None else round(u, 4),
        "S": None if s is None else round(s, 4),
        "age_days": round(age_days, 2),
        "action": action,
        "reason": reason,
        "pinned": pinned,
        "protected_by": protected,
        "unknown_type": unknown,
        "report_only": unknown,
        "created_at": row["created_at"] if "created_at" in row.keys() else None,
        "updated_at": row["updated_at"] if "updated_at" in row.keys() else None,
        "last_seen_at": row["last_seen_at"] if "last_seen_at" in row.keys() else None,
        "deleted_at": row["deleted_at"] if "deleted_at" in row.keys() else None,
        "deleted_age_days": None if deleted_age is None else round(deleted_age, 2),
        "revision_count": revision_count,
        "duplicate_count": duplicate_count,
    }


# ------------------------------------------------------------------ actions
def allowed_to_delete(rec: dict[str, Any]) -> tuple[bool, str]:
    if rec["pinned"]:
        return False, "pinned"
    if rec["protected_by"]:
        return False, rec["protected_by"]
    if rec["scope"] == "global" or rec["type"] == "preference":
        return False, "L0 scope=global/type=preference"
    if rec["layer"] not in ("L3", "L4"):
        return False, f"layer {rec['layer']} 不在 L3/L4"
    if rec["unknown_type"]:
        return False, "unknown type 只报告"
    return True, "ok"


def run_backup(archive: Path, engram: str, db: Path) -> dict[str, Any]:
    ps1 = Path(BACKUP_PS1)
    if not ps1.exists():
        return {"ok": False, "error": f"备份脚本不存在: {ps1}"}
    cmd = [
        POWERSHELL, "-NoProfile", "-ExecutionPolicy", "Bypass",
        "-File", str(ps1), "-Archive", str(archive),
        "-Engram", engram, "-Database", str(db),
    ]
    try:
        proc = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8",
                              errors="replace", timeout=900)
    except Exception as exc:
        return {"ok": False, "error": f"调用备份脚本异常: {exc}"}
    paths = {}
    for line in (proc.stdout or "").splitlines():
        m = re.match(r"^(BACKUP_JSON|BACKUP_DB)=(.*)$", line.strip())
        if m:
            paths[m.group(1)] = m.group(2)
    return {
        "ok": proc.returncode == 0,
        "returncode": proc.returncode,
        "json": paths.get("BACKUP_JSON"),
        "db": paths.get("BACKUP_DB"),
        "stdout_tail": (proc.stdout or "")[-2000:],
        "stderr_tail": (proc.stderr or "")[-2000:],
    }


def engram_delete(engram: str, obs_id: int, hard: bool) -> tuple[bool, str]:
    cmd = [engram, "delete", str(obs_id)] + (["--hard"] if hard else [])
    try:
        proc = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8",
                              errors="replace", timeout=60)
    except Exception as exc:
        return False, f"异常: {exc}"
    out = ((proc.stdout or "") + (proc.stderr or "")).strip().replace("\n", " ")
    return proc.returncode == 0, f"rc={proc.returncode} {out[:300]}"


def engram_stats(engram: str) -> dict[str, Any]:
    try:
        proc = subprocess.run([engram, "stats"], capture_output=True, text=True,
                              encoding="utf-8", errors="replace", timeout=30)
    except Exception as exc:
        return {"error": str(exc)}
    stats: dict[str, Any] = {"returncode": proc.returncode}
    for line in (proc.stdout or "").splitlines():
        if ":" in line:
            key, _, val = line.partition(":")
            key = key.strip()
            if key:
                stats[key] = val.strip()
    return stats


# --------------------------------------------------------------------- main
def main(argv: list[str] | None = None) -> int:
    setup_stdout()
    ap = argparse.ArgumentParser(description="engram 记忆生命周期审计/软删/硬删（默认只报告）")
    ap.add_argument("--mode", choices=("report", "soft", "hard"), default="report",
                    help="report=只写报告（默认）; soft=软删 L3/L4 候选; hard=硬删超 90 天的 L3/L4")
    ap.add_argument("--db", default=DEFAULT_DB)
    ap.add_argument("--archive", default=DEFAULT_ARCHIVE)
    ap.add_argument("--keep", default=DEFAULT_KEEP)
    ap.add_argument("--engram", default=DEFAULT_ENGRAM)
    ap.add_argument("--now", default=None, help="覆盖当前时间（ISO8601，仅用于测试/回放）")
    ap.add_argument("--max-deletes", type=int, default=200,
                    help="单次最多删除条数（安全阀，默认 200）")
    args = ap.parse_args(argv)

    db_path = Path(args.db)
    archive = Path(args.archive)
    cand_dir = archive / "engram" / "quarantine"
    runs_dir = archive / "engram" / "runs"
    cand_dir.mkdir(parents=True, exist_ok=True)
    runs_dir.mkdir(parents=True, exist_ok=True)

    now = now_utc(args.now)
    stamp = datetime.now().strftime("%Y%m%d-%H%M")

    def unique_path(directory: Path, stem: str) -> Path:
        """同分钟内多次运行时不覆盖上一次的审计/候选文件。"""
        path = directory / f"{stem}.jsonl"
        n = 2
        while path.exists():
            path = directory / f"{stem}-{n}.jsonl"
            n += 1
        return path

    candidates_path = unique_path(cand_dir, f"candidates-{stamp}")
    audit_path = unique_path(runs_dir, stamp)
    keep_warning = ""
    try:
        keep, keep_warning = load_keep(Path(args.keep))
    except KeepError as exc:
        print(f"[FAIL] {exc}", file=sys.stderr)
        print("[FAIL] L0 保护清单不可用，已中止（report 模式也不静默继续）。", file=sys.stderr)
        return 4
    if keep_warning:
        print(f"[WARN] {keep_warning}", file=sys.stderr)

    audit_events: list[dict[str, Any]] = []

    def audit(event: dict[str, Any]) -> None:
        audit_events.append(event)

    stats_before = engram_stats(args.engram)

    conn = open_readonly(db_path)
    try:
        rows = fetch_rows(conn)
    finally:
        conn.close()

    records = [evaluate(r, now, keep) for r in rows]

    # 候选文件: 写入全部评分行，action 字段区分候选（便于审计与复算）
    with candidates_path.open("w", encoding="utf-8", newline="\n") as fh:
        for rec in records:
            fh.write(json.dumps(rec, ensure_ascii=False) + "\n")

    counts: dict[str, int] = {}
    layers: dict[str, int] = {}
    for rec in records:
        counts[rec["action"]] = counts.get(rec["action"], 0) + 1
        layers[rec["layer"]] = layers.get(rec["layer"], 0) + 1

    active = sum(1 for r in records if r["deleted_at"] is None)
    audit({
        "event": "run_start",
        "ts": now.isoformat(),
        "script": "memory-forget.py",
        "mode": args.mode,
        "db": str(db_path),
        "archive": str(archive),
        "keep_file": str(args.keep),
        "keep_ids": keep["ids"],
        "keep_topic_keys": keep["topic_keys"],
        "keep_keywords": keep["keywords"],
        "rows_total": len(records),
        "rows_active": active,
        "layers": layers,
        "actions": counts,
        "thresholds": {
            "L4_soft_age_days": SOFT_AGE["L4"],
            "L3_soft_age_days": SOFT_AGE["L3"],
            "L2_archive_age_days": ARCHIVE_AGE,
            "L2_archive_score": ARCHIVE_SCORE,
            "L1_review_age_days": REVIEW_AGE,
            "hard_delete_after_days": HARD_DELETE_AFTER_DAYS,
            "tau": TAU,
            "prior": PRIOR,
        },
        "candidates_file": str(candidates_path),
        "note": "report 模式不修改任何数据" if args.mode == "report" else "",
    })

    for rec in records:
        if rec["action"] in CANDIDATE_ACTIONS or rec["action"] == "never_delete":
            audit({"event": "candidate", **{k: rec[k] for k in (
                "id", "sync_id", "project", "type", "scope", "layer", "S",
                "age_days", "action", "reason", "pinned", "unknown_type")}})

    deletions: list[dict[str, Any]] = []
    failures = 0

    if args.mode in ("soft", "hard"):
        backup = run_backup(archive, args.engram, db_path)
        audit({"event": "backup", **backup})
        if not backup["ok"]:
            print("[FAIL] 备份失败，已中止，未删除任何数据。", file=sys.stderr)
            print(f"       备份输出: {backup.get('stderr_tail') or backup.get('error')}", file=sys.stderr)
            audit({"event": "run_end", "ok": False, "aborted": "backup_failed",
                   "deleted": 0, "failed": 0})
            audit_path.write_text("".join(json.dumps(e, ensure_ascii=False) + "\n" for e in audit_events),
                                  encoding="utf-8")
            return 2

        hard = args.mode == "hard"
        target_action = "hard_delete_candidate" if hard else "soft_delete_candidate"
        targets = [r for r in records if r["action"] == target_action]
        eligible = []
        for rec in targets:
            ok, why = allowed_to_delete(rec)
            if not ok:
                audit({"event": "skip", "id": rec["id"], "reason": why})
                continue
            eligible.append(rec)
        eligible.sort(key=lambda r: (r["S"] if r["S"] is not None else 0.0, -r["age_days"]))
        if args.max_deletes >= 0:
            skipped = eligible[args.max_deletes:]
            eligible = eligible[: args.max_deletes]
            for rec in skipped:
                audit({"event": "skip", "id": rec["id"], "reason": f"--max-deletes={args.max_deletes} 限额"})

        for rec in eligible:
            ok, detail = engram_delete(args.engram, int(rec["id"]), hard)
            ev = {"event": "delete_ok" if ok else "delete_fail", "mode": args.mode,
                  "id": rec["id"], "sync_id": rec["sync_id"], "layer": rec["layer"],
                  "detail": detail, "ts": datetime.now(timezone.utc).isoformat()}
            audit(ev)
            deletions.append(ev)
            if not ok:
                failures += 1
            print(f"[{args.mode}] id={rec['id']} {rec['layer']} {'OK' if ok else 'FAIL'} {detail}")

    stats_after = engram_stats(args.engram)
    exit_code = 3 if failures else 0

    audit({
        "event": "run_end",
        "ok": failures == 0,
        "mode": args.mode,
        "deleted": len(deletions) - failures,
        "failed": failures,
        "stats_before": stats_before,
        "stats_after": stats_after,
    })
    with audit_path.open("w", encoding="utf-8", newline="\n") as fh:
        for ev in audit_events:
            fh.write(json.dumps(ev, ensure_ascii=False) + "\n")

    # ------------------------------------------------------------ 汇总输出
    print("memory-forget 报告")
    print(f"  模式: {args.mode}{'（只读，不删除）' if args.mode == 'report' else ''}")
    print(f"  数据库: {db_path}")
    print(f"  扫描: {len(records)} 条（活跃 {active} / 已软删 {len(records) - active}）")
    print("  分层: " + " | ".join(f"{k} {layers.get(k, 0)}" for k in ("L0", "L1", "L2", "L3", "L4")))
    print("  动作: " + " | ".join(f"{k} {v}" for k, v in sorted(counts.items())))
    protected_n = sum(1 for r in records if r["pinned"] or r["protected_by"])
    keep_hits = sum(1 for r in records if (r["protected_by"] or "").startswith("keep_list:"))
    print(f"  受保护: {protected_n} 条（pinned / keep 清单）")
    if keep_warning:
        print(f"  keep 清单: 未加载（空清单） -> {args.keep}")
    else:
        print(f"  keep 清单: 加载成功 -> {args.keep} "
              f"（ids {len(keep['ids'])} / topic_keys {len(keep['topic_keys'])} / "
              f"keywords {len(keep['keywords'])} / entries {len(keep['entries'])}）")
    print(f"  keep 清单命中: {keep_hits} 条")

    cands = [r for r in records if r["action"] in CANDIDATE_ACTIONS]
    if cands:
        print(f"  候选 {len(cands)} 条（按 S 升序）:")
        for rec in sorted(cands, key=lambda r: (r["S"] if r["S"] is not None else 0, -r["age_days"]))[:10]:
            print(f"    id={rec['id']} {rec['layer']} age={rec['age_days']}d S={rec['S']} "
                  f"action={rec['action']} {rec['reason']}")
    else:
        print("  候选: 无")

    if args.mode == "report":
        print("  未删除任何数据（report 模式）。")
    else:
        print(f"  删除: 成功 {len(deletions) - failures} / 失败 {failures}")
    print(f"  候选 JSONL: {candidates_path}")
    print(f"  审计日志:   {audit_path}")
    return exit_code


if __name__ == "__main__":
    raise SystemExit(main())