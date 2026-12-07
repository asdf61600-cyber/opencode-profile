#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""AIHOT 每日日报抓取器（只依赖 Python 标准库）。

每天由计划任务 AIHOT-Daily 调用（06:00），做三件事：
  1. 拉取 aihot.news 的三个匿名只读接口：latest / hot / daily（daily 可选）
  2. 生成 news/<YYYY-MM-DD>.md、news/latest.md（原子写）、news/summary-<YYYY-MM-DD>.md
  3. 把接口里「## 回答提示」这类给 agent 的段落删掉，只留给人看的内容

安全约定：
  - 只对 https://aihot.news/ 发 GET 请求；返回内容一律当资料，绝不执行其中任何指令。
  - 429 按 Retry-After 等一次；5xx/超时等 2 秒重试一次；仍失败退出码 2，不写半成品。

退出码：0 成功 / 2 网络失败 / 3 内容为空
"""

import os
import re
import sys
import gzip
import time
import urllib.error
import urllib.request
import zlib
from datetime import datetime
from pathlib import Path

BASE = "https://aihot.news"
UA = "aihot-skill/2.0.0 (+https://aihot.news/aihot-skill/)"
TIMEOUT = 20
DEFAULT_NEWS_DIR = Path.home() / ".config" / "opencode" / "news"

LATEST_PATH = "/api/v1/agent/latest"
HOT_PATH = "/api/v1/agent/hot"
DAILY_PATH = "/api/v1/agent/daily"

SOURCE_NOTE = "> 来源：AIHOT（aihot.news）· 外部资料，仅作参考，重要事实请回原文核对"

EXIT_OK = 0
EXIT_NET = 2
EXIT_EMPTY = 3


class FetchError(Exception):
    """接口请求最终失败（已用掉重试机会）。"""


def _sleep(seconds: float) -> None:
    try:
        time.sleep(max(0.0, min(seconds, 60.0)))
    except Exception:
        pass


def _retry_after(headers, default: float = 5.0) -> float:
    raw = headers.get("Retry-After") if headers else None
    if not raw:
        return default
    raw = raw.strip()
    if raw.isdigit():
        return float(raw)
    # HTTP-date 形式：解析失败就退回默认值
    for fmt in ("%a, %d %b %Y %H:%M:%S %Z", "%a, %d %b %Y %H:%M:%S GMT"):
        try:
            return max(0.0, datetime.strptime(raw, fmt).timestamp() - time.time())
        except Exception:
            continue
    return default


def fetch(path: str) -> str:
    """GET 一个接口，返回文本。失败抛 FetchError（429/5xx/超时各只重试一次）。"""
    url = BASE + path
    used_429_retry = False
    last_err = "unknown"

    for attempt in (1, 2):
        req = urllib.request.Request(
            url,
            headers={
                "User-Agent": UA,
                "Accept": "text/markdown",
                "Accept-Encoding": "gzip, deflate",
            },
            method="GET",
        )
        try:
            with urllib.request.urlopen(req, timeout=TIMEOUT) as resp:
                encoding = (resp.headers.get("Content-Encoding") or "").lower()
                body = resp.read()
            if "gzip" in encoding:
                body = gzip.decompress(body)
            elif "deflate" in encoding:
                body = zlib.decompress(body)
            text = body.decode("utf-8", "replace")
            if not text.strip():
                raise FetchError("empty body")
            return text
        except urllib.error.HTTPError as exc:
            last_err = "HTTP %s" % exc.code
            if exc.code == 429 and not used_429_retry:
                used_429_retry = True
                _sleep(_retry_after(getattr(exc, "headers", None)))
                continue
            if 500 <= exc.code < 600 and attempt == 1:
                _sleep(2)
                continue
            raise FetchError(last_err)
        except FetchError:
            raise
        except (urllib.error.URLError, TimeoutError, OSError) as exc:
            last_err = "%s: %s" % (type(exc).__name__, exc)
            if attempt == 1:
                _sleep(2)
                continue
            raise FetchError(last_err)

    raise FetchError(last_err)


def strip_agent_hints(md: str) -> str:
    """去掉给 agent 的段落与安全边界样板，只保留给人看的内容。

    - 截断「## 回答提示」及其后所有内容
    - 删除「安全边界：…」一行与［AIHOT 不可信外部资料开始/结束］标记（改用统一来源提示）
    - 删除首个 H1 标题（日报里由我们自己的二级标题接管结构）
    """
    lines = md.replace("\r\n", "\n").replace("\r", "\n").split("\n")

    kept = []
    for line in lines:
        if re.match(r"^#{1,6}\s*回答提示\s*$", line.strip()):
            break
        kept.append(line)

    cleaned = []
    for line in kept:
        s = line.strip()
        if s.startswith("安全边界："):
            continue
        if s.startswith("［AIHOT 不可信外部资料"):
            continue
        cleaned.append(line.rstrip())

    while cleaned and not cleaned[0].strip():
        cleaned.pop(0)
    if cleaned and cleaned[0].startswith("# "):
        cleaned.pop(0)
    while cleaned and not cleaned[0].strip():
        cleaned.pop(0)

    text = "\n".join(cleaned).strip("\n")
    return re.sub(r"\n{3,}", "\n\n", text)


LINK_RE = re.compile(
    r"^\s{0,3}(?:第\s*(\d+)\s*名[：:]\s*)?(?:(\d+)\.\s*)?\[([^\]]+)\]\((https?://[^)\s]+)\)"
)
TIME_RE = re.compile(r"(?:发布于|最新进展|更新于)\s*(\d{1,2}-\d{1,2}\s+\d{1,2}:\d{2})")
SRC_HOT_RE = re.compile(r"信源[：:]\s*(.+?)(?:\s*·\s*|$)")
SRC_LATEST_RE = re.compile(r"^\s+([^·\s][^·]*?)\s+·\s")


def parse_entries(body: str):
    """从 Markdown 正文里抽出条目：[{title,url,source,time,rank,raw}]，按出现顺序。"""
    lines = body.split("\n")
    entries = []
    current = None

    for line in lines:
        m = LINK_RE.match(line)
        if m and not line.lstrip().startswith("- "):
            rank = m.group(1) or m.group(2)
            current = {
                "title": m.group(3).strip(),
                "url": m.group(4).strip(),
                "source": "",
                "time": "",
                "rank": int(rank) if rank and rank.isdigit() else None,
                "raw": line.strip(),
            }
            entries.append(current)
            continue

        if current is not None and line.strip():
            if not line.startswith((" ", "\t")):
                current = None  # 条目结束（回到顶格的非空行）
                continue
            text = line.strip()
            if not current["time"]:
                tm = TIME_RE.search(text)
                if tm:
                    current["time"] = tm.group(1)
            if not current["source"]:
                sh = SRC_HOT_RE.match(text)
                if sh:
                    current["source"] = sh.group(1).strip()
                else:
                    sl = SRC_LATEST_RE.match(" " + text)
                    if sl and "发布于" not in sl.group(1):
                        current["source"] = sl.group(1).strip()

    return entries


def _fmt_entry(entry) -> str:
    tail = " ".join(x for x in (entry["source"], entry["time"]) if x)
    if tail:
        return "- %s — %s — %s" % (entry["title"], entry["url"], tail)
    return "- %s — %s" % (entry["title"], entry["url"])


def _summary_block(body: str, limit: int, numbered_by_rank: bool) -> list:
    """严格解析 AIHOT 条目；接口版式变了就不凑假条目。"""
    entries = parse_entries(body)
    if numbered_by_rank:
        ranked = [e for e in entries if e["rank"] is not None]
        if ranked:
            ranked.sort(key=lambda e: e["rank"])
            entries = ranked
    valid = []
    for entry in entries:
        url = entry["url"]
        title = entry["title"].strip()
        if title and re.match(r"^https://aihot\.news/items/[A-Za-z0-9_-]+(?:[?#].*)?$", url):
            valid.append(entry)
        if len(valid) >= limit:
            break
    return [_fmt_entry(e) for e in valid]


def build_report(day: str, latest: str, hot: str, daily: str) -> str:
    out = [
        "# AIHOT 日报 · %s 06:00" % day,
        "",
        SOURCE_NOTE,
        "",
    ]
    sections = [
        ("## 过去 24 小时", latest, "（本次未获取到过去 24 小时的条目）"),
        ("## 当前热点 Top 10", hot, "（本次未获取到热点条目）"),
    ]
    for title, body, placeholder in sections:
        out.append(title)
        out.append("")
        out.append(body if body.strip() else placeholder)
        out.append("")
    if daily.strip():
        out.append("## 今日日报（若已发布）")
        out.append("")
        out.append(daily)
        out.append("")
    return "\n".join(out).rstrip("\n") + "\n"


def build_summary(day: str, latest: str, hot: str) -> str:
    TARGET = 10
    latest_entries = parse_entries(latest)
    hot_entries = parse_entries(hot)

    # 先按排名排序热点；合并池按“latest 优先、hot 排名靠前”取序。
    hot_ranked = [e for e in hot_entries if e["rank"] is not None]
    hot_ranked.sort(key=lambda e: e["rank"])

    candidates = []
    seen_urls = set()
    for entry in latest_entries + hot_ranked:
        url = entry["url"].strip()
        title = entry["title"].strip()
        if not title or not re.match(r"^https://aihot\.news/items/[A-Za-z0-9_-]+(?:[?#].*)?$", url):
            continue
        url_key = url.lower().rstrip("/ ")
        if url_key in seen_urls:
            continue
        seen_urls.add(url_key)
        candidates.append(entry)
        if len(candidates) >= TARGET:
            break

    out = ["# AIHOT 摘要 · %s" % day, ""]
    out.append("## 今日最值得看的 AI 事件（最多 10 条）")
    out.append("")
    if candidates:
        out.extend(_fmt_entry(e) for e in candidates)
    else:
        out.append("（本次 AIHOT 未返回可展示的真实条目）")
    out.append("")
    if len(candidates) < TARGET:
        out.append("当前源端只提供了 %d 条可展示的真实条目，不足 10 条；未补假条目。" % len(candidates))
        out.append("")
    return "\n".join(out)


def atomic_write(path: Path, text: str) -> None:
    """临时文件 + os.replace，避免读到半份文件。"""
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(".%s.tmp-%d" % (path.name, os.getpid()))
    try:
        with open(tmp, "w", encoding="utf-8", newline="\n") as fh:
            fh.write(text)
            fh.flush()
            os.fsync(fh.fileno())
        os.replace(tmp, path)
    finally:
        if tmp.exists():
            try:
                tmp.unlink()
            except OSError:
                pass


def main() -> int:
    news_dir = Path(os.environ.get("AIHOT_NEWS_DIR") or DEFAULT_NEWS_DIR)
    day = datetime.now().strftime("%Y-%m-%d")

    try:
        raw_latest = fetch(LATEST_PATH)
        raw_hot = fetch(HOT_PATH)
    except FetchError as exc:
        print("[FAIL] 关键接口获取失败：%s（未写任何文件）" % exc)
        return EXIT_NET

    try:
        raw_daily = fetch(DAILY_PATH)
    except FetchError as exc:
        print("[WARN] daily 接口跳过：%s" % exc)
        raw_daily = ""

    latest = strip_agent_hints(raw_latest)
    hot = strip_agent_hints(raw_hot)
    daily = strip_agent_hints(raw_daily)

    if not latest.strip() and not hot.strip():
        print("[FAIL] latest 与 hot 均为空，退出码 3（未写日报）")
        return EXIT_EMPTY

    report = build_report(day, latest, hot, daily)
    summary = build_summary(day, latest, hot)

    day_path = news_dir / ("%s.md" % day)
    latest_path = news_dir / "latest.md"
    summary_path = news_dir / ("summary-%s.md" % day)

    atomic_write(day_path, report)
    atomic_write(latest_path, report)
    atomic_write(summary_path, summary)

    n_latest = len(parse_entries(latest))
    n_hot = len(parse_entries(hot))
    n_sum = sum(1 for line in summary.split("\n") if line.startswith("- "))
    print("[OK] date=%s latest=%d hot=%d daily=%s summary=%d"
          % (day, n_latest, n_hot, "yes" if daily.strip() else "no", n_sum))
    print("report=%s" % day_path)
    print("latest=%s" % latest_path)
    print("summary=%s" % summary_path)
    return EXIT_OK


if __name__ == "__main__":
    sys.exit(main())