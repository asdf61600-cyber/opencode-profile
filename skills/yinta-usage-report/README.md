# YINTA 使用统计导出

按日期区间导出上海（30.46）+ 广州（8.12）两站的视觉系统使用统计 Excel（两站真合并 / 全公司两种口径）。

## 文件

- `SKILL.md` — 触发词、用法、口径、已知怪癖
- `scripts/export.py` — 一键导出脚本（自包含）
- `references/sites.json` — 两站服务器地址 + 只读凭证
- `references/roster_extra.json` — 花名册查不到但要计入的人（如新同事 YT12023 李丹丹）
- `references/roster.xlsx` — （可选）固定花名册；不提供则自动找 `E:\视觉中台\2026\Q4` 下最新的《*在职员工*.xls》

## 一句话用法

```powershell
python -X utf8 scripts/export.py --start 2026-11-16 --end 2026-11-30
```

输出：`视觉系统使用统计_2026-11-16_2026-11-30_两站真合并.xlsx`（8 个分页，含口径对照）。
