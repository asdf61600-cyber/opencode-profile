# -*- coding: utf-8 -*-
"""YINTA 视觉系统使用统计 · 导出器（两站真合并 / 全公司）

用法：
    python export.py --start 2026-11-16 --end 2026-11-30
    python export.py --start 2026-11-16 --end 2026-11-30 --mode company
    python export.py --start 2026-11-16 --end 2026-11-30 --outdir "E:/视觉中台/2027/Q1"

--mode merge   两站合并（默认）：人员明细带「上海站张数 / 广州站张数 / 合计张数」三列
--mode company 全公司合并：一个人一行，不分服务器

数据口径：统一用「出图记录」（逐条生成记录），因为广州站台账缺 2026-09-23~11-29。
"""
import argparse
import collections
import datetime
import json
import math
import os
import statistics
import sys
import time
import urllib.parse
import urllib.request

import pandas as pd
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

HERE = os.path.dirname(os.path.abspath(__file__))
REF = os.path.join(os.path.dirname(HERE), 'references')

# ---------------- 常量 ----------------
WD = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
ALIAS = {
    'gpt-image-2': 'GPT-image-2',
    'gpt-image-2-high': 'GPT-image-2 Pro高清',
    'gpt-image-2.5-flare': 'GPT-image-2.5 Flare',
    'gpt-image-2.5-sunburst': 'GPT-image-2.5 Sunburst',
    'gpt-image-2.6-flare': 'GPT Image 2.6 Flare',
    'gpt-image-2.6-sunburst': 'GPT Image 2.6 Sunburst',
    'gemini-3-pro-image': 'Nano Banana Pro',
    'gemini-3-pro-image-preview': 'Nano Banana Pro（预览版）',
    'gemini-3-pro-image-preview-4k': 'Nano Banana Pro 4K',
    'gemini-3.1-flash-image': 'Nano Banana Flash',
    'gemini-nano-banana-2.1': 'Nano Banana 2.1',
    'gemini-nano-banana-3': 'Nano Banana 3',
    'qwen-image-2.1': 'Qwen Image 2.1',
    'doubao-seedream-5-5-261028': '即梦 5.5',
    '即梦·5.0': '即梦 5.0（外部工具）',
}
TIER = {
    'gemini-3-pro-image': '高端', 'gemini-3-pro-image-preview': '高端',
    'gemini-3-pro-image-preview-4k': '高端',
    'gpt-image-2-high': '高端', 'gpt-image-2-pro': '高端',
    'gpt-image-2.5-sunburst': '中端', 'gpt-image-2.5-flare': '中端', 'gpt-image-2.5-web': '中端',
    'gpt-image-2.6-sunburst': '中端', 'gpt-image-2.6-flare': '中端',
    'gemini-nano-banana-2.1': '中端',
    'gemini-nano-banana-3': '中端',
    'gemini-3.1-flash-image': '经济', 'gpt-image-2': '经济', 'qwen-image-2.1': '经济',
    'doubao-seedream-5-5-261028': '经济', '即梦·5.0': '经济',
}
SIMG = set(TIER)
VIDEO = {'Minimax H3'}
PRICE = 0.5

# ---------------- 样式 ----------------
HDR = PatternFill('solid', fgColor='1F2A44')
HDRF = Font(color='FFFFFF', bold=True, size=10, name='微软雅黑')
TITLEF = Font(bold=True, size=16, name='微软雅黑', color='1F2A44')
SECF = Font(bold=True, size=11, name='微软雅黑', color='FFFFFF')
SECFILL = PatternFill('solid', fgColor='2E3E5C')
WARNFILL = PatternFill('solid', fgColor='B0261A')
INFILL = PatternFill('solid', fgColor='FFF4CC')
LBLF = Font(size=10, bold=True, name='微软雅黑', color='333333')
BODYF = Font(size=10, name='微软雅黑')
THIN = Side(style='thin', color='D9D9D9')
BD = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
ALT = PatternFill('solid', fgColor='F5F7FA')
TOTALFILL = PatternFill('solid', fgColor='E8ECF3')


def cjk_len(s):
    return sum(2 if ord(ch) > 127 else 1 for ch in str(s))


def set_h(ws, row, pairs, base=15.5):
    lines = 1
    for t, w in pairs:
        lines = max(lines, max(1, math.ceil(cjk_len(t) / max(w - 1.5, 4))))
    ws.row_dimensions[row].height = max(18, base * lines + 4)


def head(ws, row, ncol):
    for c in range(1, ncol + 1):
        cell = ws.cell(row=row, column=c)
        cell.fill = HDR
        cell.font = HDRF
        cell.alignment = Alignment(horizontal='center', vertical='center', wrap_text=True)
        cell.border = BD
    ws.row_dimensions[row].height = 32


def table(ws, df, start_row, widths, numfmt=None, total_row=False, zebra=True):
    numfmt = numfmt or {}
    for j, col in enumerate(df.columns, 1):
        ws.cell(row=start_row, column=j, value=col)
    head(ws, start_row, len(df.columns))
    for j, col in enumerate(df.columns, 1):
        ws.column_dimensions[get_column_letter(j)].width = widths.get(col, 14)
    for i, (_, r) in enumerate(df.iterrows(), start_row + 1):
        is_total = total_row and i == start_row + len(df)
        wrapped = []
        for j, col in enumerate(df.columns, 1):
            v = r[col]
            if v is None or (isinstance(v, float) and pd.isna(v)):
                v = ''
            cell = ws.cell(row=i, column=j, value=v)
            cell.font = Font(bold=True, size=10, name='微软雅黑') if is_total else BODYF
            cell.border = BD
            if is_total:
                cell.fill = TOTALFILL
            elif zebra and (i - start_row) % 2 == 0:
                cell.fill = ALT
            if col in numfmt:
                cell.number_format = numfmt[col]
            w = widths.get(col, 14)
            if isinstance(v, str) and cjk_len(v) > w - 1:
                cell.alignment = Alignment(horizontal='left', vertical='center', wrap_text=True)
                wrapped.append((v, w))
            elif isinstance(v, (int, float)) and not isinstance(v, bool):
                cell.alignment = Alignment(horizontal='right', vertical='center')
            else:
                cell.alignment = Alignment(horizontal='left', vertical='center')
        if wrapped:
            set_h(ws, i, wrapped)


def section(ws, row, text, ncol):
    ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=ncol)
    c = ws.cell(row=row, column=1, value=text)
    c.font = SECF
    c.alignment = Alignment(horizontal='left', vertical='center', indent=1)
    for j in range(1, ncol + 1):
        ws.cell(row=row, column=j).fill = SECFILL
        ws.cell(row=row, column=j).border = BD
    ws.row_dimensions[row].height = 26


def banner(ws, row, text, ncol, fill=WARNFILL):
    ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=ncol)
    c = ws.cell(row=row, column=1, value=text)
    c.font = Font(bold=True, size=10, name='微软雅黑', color='FFFFFF')
    c.alignment = Alignment(horizontal='left', vertical='center', indent=1, wrap_text=True)
    for j in range(1, ncol + 1):
        ws.cell(row=row, column=j).fill = fill
    ws.row_dimensions[row].height = 34


# ---------------- 接口 ----------------
def api_get(server, token, path, params=None, retries=5):
    q = ('?' + urllib.parse.urlencode(params)) if params else ''
    req = urllib.request.Request(server + path + q, headers={'Authorization': 'Bearer ' + token})
    for i in range(retries):
        try:
            return json.loads(urllib.request.urlopen(req, timeout=180).read().decode('utf-8'))
        except Exception:
            if i == retries - 1:
                raise
            time.sleep(2 * (i + 1))


def to_local(iso):
    iso = iso.rstrip('Z')
    fmt = '%Y-%m-%dT%H:%M:%S.%f' if '.' in iso else '%Y-%m-%dT%H:%M:%S'
    return datetime.datetime.strptime(iso, fmt) + datetime.timedelta(hours=8)


def fetch_records(cfg, start, end, cache_dir):
    """拉取区间内全部出图记录，带本地缓存。"""
    key = '%s_%s_%s.jsonl' % (cfg['key'], start, end)
    p = os.path.join(cache_dir, key)
    if os.path.exists(p) and os.path.getsize(p) > 1000:
        return [json.loads(l) for l in open(p, encoding='utf-8')]
    recs, off = [], 0
    with open(p, 'w', encoding='utf-8') as fh:
        while True:
            d = api_get(cfg['server'], cfg['token'], '/api/agent/ledger',
                        {'view': 'records', 'start': start, 'end': end, 'limit': 200, 'offset': off})
            b = d.get('records', [])
            for r in b:
                fh.write(json.dumps(r, ensure_ascii=False) + '\n')
            recs += b
            if not d.get('hasMore') or not b:
                break
            off = d.get('nextOffset', off + len(b))
            time.sleep(0.03)
    return recs


def load_roster():
    """读最新一期花名册（references/roster.xlsx 优先），再叠加 roster_extra.json。"""
    cands = [os.path.join(REF, 'roster.xlsx')]
    glob_dir = os.environ.get('YINTA_ROSTER_DIR', r'E:\视觉中台\2026\Q4')
    import glob as _g
    cands += sorted(_g.glob(os.path.join(glob_dir, '*在职员工*.xls*')))
    p = next((x for x in cands if os.path.exists(x)), None)
    if not p:
        print('[warn] 找不到花名册，人名与部门将为空')
        return {}, 0, ''
    df = pd.read_excel(p, header=0)
    df.columns = ['userid', 'name', 'empno', 'd1', 'd2', 'd3', 'd4', 'd5']
    df['empno'] = df['empno'].astype(str).str.strip()
    extra_p = os.path.join(REF, 'roster_extra.json')
    if os.path.exists(extra_p):
        for empno, v in json.load(open(extra_p, encoding='utf-8')).items():
            if empno.startswith('_'):
                continue
            if empno in set(df['empno']):
                continue
            df = pd.concat([df, pd.DataFrame([{'userid': '', 'empno': empno, **v}])], ignore_index=True)
    df = df[df['empno'].ne('') & df['empno'].ne('nan') & df['empno'].notna()]
    df = df.drop_duplicates('empno')
    for c in ['d1', 'd2', 'd3', 'd4', 'd5']:
        df[c] = df[c].apply(lambda v: '' if str(v) in ('nan', 'None') else str(v).strip())
    return {r['empno']: r for r in df.to_dict('records')}, len(df), os.path.basename(p)


def post_count(r):
    m = r.get('model') or ''
    return 1 if (m.startswith(('ComfyUI', 'RunningHub', 'Topaz'))
                 or m in ('stability-edit', 'local-upload', 'local-upload-video')) else 0


# ---------------- 采集 ----------------
def collect(sites, start, end, cache_dir):
    out = {}
    for cfg in sites:
        led = api_get(cfg['server'], cfg['token'], '/api/agent/ledger', {'start': start, 'end': end})
        recs = fetch_records(cfg, start, end, cache_dir)
        img = [r for r in recs if r['model'] in SIMG]
        per = collections.defaultdict(list)
        for r in img:
            per[r['username']].append(r)
        lu = {u['username']: u for u in led['users']}
        D = {}
        for un in set(per) | set(lu):
            rr = per.get(un, [])
            u = lu.get(un, {})
            D[un] = dict(
                img=len(rr), recs=rr, ledger=u,
                models=collections.Counter(x['model'] for x in rr),
                days={to_local(x['createdAt']).strftime('%Y-%m-%d') for x in rr},
                projs={x.get('projectId') for x in rr if x.get('projectId')},
                durs=[x['durationMs'] for x in rr if (x.get('durationMs') or 0) > 0],
                post=sum(post_count(x) for x in rr),
                first=min((to_local(x['createdAt']) for x in rr), default=None),
                last=max((to_local(x['createdAt']) for x in rr), default=None),
                byday=collections.Counter(to_local(x['createdAt']).strftime('%Y-%m-%d') for x in rr),
                dayusers=collections.defaultdict(set),
            )
            for x in rr:
                D[un]['dayusers'][to_local(x['createdAt']).strftime('%Y-%m-%d')].add(un)
        out[cfg['key']] = dict(cfg=cfg, D=D, led=led,
                               ledger_total=int((led.get('totals') or {}).get('genCount') or 0),
                               img_total=len(img),
                               video=[m for m in (led.get('byModel') or []) if m['model'] in VIDEO])
    return out


# ---------------- 组装 ----------------
def build(S, R, roster_n, roster_name, start, end, mode):
    sites = [x['cfg'] for x in S.values()]
    keys = [c['key'] for c in sites]
    labels = {c['key']: c['label'] for c in sites}

    users = sorted({u for k in keys for u in S[k]['D']})
    rows = []
    for un in users:
        parts = [(k, S[k]['D'][un]) for k in keys if un in S[k]['D']]
        gen = sum(p['img'] for _, p in parts)
        led_gen = sum((p['ledger'].get('genCount') or 0) for _, p in parts)
        if gen == 0 and led_gen == 0:
            continue
        models = collections.Counter()
        days, projs, durs = set(), set(), []
        first = last = None
        post = 0
        for _, p in parts:
            models.update(p['models'])
            days |= p['days']
            projs |= p['projs']
            durs += p['durs']
            post += p['post']
            if p['first'] and (first is None or p['first'] < first):
                first = p['first']
            if p['last'] and (last is None or p['last'] > last):
                last = p['last']
        g = R.get(un)
        top = models.most_common(1)[0] if models else None
        flag = []
        if not g:
            flag.append('花名册无此工号')
        if sum(1 for _, p in parts if p['img'] > 0) > 1:
            flag.append('多账号已合并')
        if gen == 0:
            flag.append('台账有张数、出图记录无')
        row = {
            '工号': un,
            '姓名': g['name'] if g else '（花名册无此工号）',
            '一级部门': g['d1'] if g else '（未匹配到花名册）',
            '二级部门': ((g['d2'] or '（花名册未填二级）') if g else ''),
            '部门路径': '/'.join(x for x in ([g['d1'], g['d2'], g['d3'], g['d4'], g['d5']] if g else []) if x),
            '是否组长': '是' if any(p['ledger'].get('isLeader') for _, p in parts) else '',
        }
        if mode == 'merge':
            for k in keys:
                row['%s张数' % labels[k].replace('站', '')] = S[k]['D'].get(un, {}).get('img', 0)
        row.update({
            '合计张数': gen,
            '花费(元)': round(gen * PRICE, 2),
            '视频条数': 0, '视频花费(元)': 0.0,
            '占全公司%': 0.0,
            '活跃天数': len(days),
            '日均张数': round(gen / len(days), 1) if days else None,
            '名下项目数': len(projs),
            '主力模型': ALIAS.get(top[0], top[0]) if top else '',
            '主力占比%': round(top[1] / gen * 100, 1) if top and gen else None,
            '模型档位': TIER.get(top[0], '') if top else '',
            '模型构成': ' / '.join('%s %d' % (ALIAS.get(k, k), n) for k, n in models.most_common(6)),
            '精修/放大(次)': post,
            '平均耗时(秒)': round(statistics.median(durs) / 1000, 1) if durs else None,
            '首次使用': first.strftime('%m-%d %H:%M') if first else '',
            '最后使用': last.strftime('%m-%d %H:%M') if last else '',
            '备注': '；'.join(flag),
        })
        if mode == 'merge':
            for k in keys:
                row['%s台账张数' % labels[k].replace('站', '')] = (S[k]['D'].get(un, {})
                                                                  .get('ledger', {}).get('genCount') or 0)
        rows.append(row)

    det = pd.DataFrame(rows).sort_values('合计张数', ascending=False).reset_index(drop=True)
    total = int(det['合计张数'].sum())
    det['占全公司%'] = (det['合计张数'] / total * 100).round(1)
    nuser = int((det['合计张数'] > 0).sum())

    vid, vidcost = 0, 0.0
    for k in keys:
        for m in S[k]['video']:
            vid += m['count']
            vidcost += m['cost']
    if vid:
        idxs = det.index[det['工号'] == 'YTMY1106']
        idx = int(idxs[0]) if len(idxs) else 0
        det.at[idx, '视频条数'] = vid
        det.at[idx, '视频花费(元)'] = round(vidcost, 2)
        n0 = det.at[idx, '备注']
        det.at[idx, '备注'] = (n0 + '；' if n0 else '') + '视频按原报表归属，台账不记归属人'
    total_cost = round(sum(det['花费(元)']) + sum(det['视频花费(元)']), 2)

    # 按天
    allday = []
    cur = datetime.date.fromisoformat(start)
    while cur <= datetime.date.fromisoformat(end):
        d = cur.isoformat()
        row = {'日期': d, '星期': WD[cur.weekday()]}
        tot = 0
        for k in keys:
            c = sum(x['byday'].get(d, 0) for x in S[k]['D'].values())
            tot += c
            if mode == 'merge':
                row['%s张数' % labels[k].replace('站', '')] = c
        nu = len({u for k in keys for u, x in S[k]['D'].items() if d in x['dayusers']})
        row.update({'合计张数': tot, '花费(元)': round(tot * PRICE, 2), '视频条数': 0,
                    '视频花费(元)': 0.0, '活跃人数': nu,
                    '人均张数': round(tot / nu, 1) if nu else None})
        allday.append(row)
        cur += datetime.timedelta(days=1)
    byday = pd.DataFrame(allday)
    if vid:
        byday.at[len(byday) - 1, '视频条数'] = vid
        byday.at[len(byday) - 1, '视频花费(元)'] = round(vidcost, 2)

    # 按模型
    mrows = []
    used = collections.Counter()
    allmodels = collections.Counter()
    for k in keys:
        for x in S[k]['D'].values():
            allmodels.update(x['models'])
    for un in users:
        seen = set()
        for k in keys:
            if un in S[k]['D']:
                seen |= set(S[k]['D'][un]['models'])
        for m in seen:
            used[m] += 1
    for k, c in allmodels.most_common():
        row = {'模型ID': k, '模型名称': ALIAS.get(k, k), '档位': TIER.get(k, '—'),
               '类别': '生图模型' if k in SIMG else '其他来源（历史/外部）'}
        if mode == 'merge':
            for kk in keys:
                row['%s张数' % labels[kk].replace('站', '')] = sum(
                    x['models'].get(k, 0) for x in S[kk]['D'].values())
        row.update({'合计张数': c, '占比%': round(c / total * 100, 1) if total else 0,
                    '视频条数': 0, '视频花费(元)': 0.0,
                    '花费(元)': round(c * PRICE, 2), '使用人数': used.get(k, 0), '单价(元/张)': PRICE})
        mrows.append(row)
    for k in keys:
        for m in S[k]['video']:
            row = {'模型ID': m['model'], '模型名称': ALIAS.get(m['model'], m['model']),
                   '档位': '—', '类别': '视频模型'}
            if mode == 'merge':
                for kk in keys:
                    row['%s张数' % labels[kk].replace('站', '')] = 0
            row.update({'合计张数': 0, '占比%': 0, '视频条数': m['count'],
                        '视频花费(元)': round(m['cost'], 2), '花费(元)': 0,
                        '使用人数': 1, '单价(元/张)': None})
            mrows.append(row)
    mdlf = pd.DataFrame(mrows)
    mdlf['_o'] = (mdlf['类别'] == '视频模型').astype(int) * 2 + (mdlf['类别'] == '其他来源（历史/外部）').astype(int)
    mdlf = mdlf.sort_values(['_o', '合计张数'], ascending=[True, False]).drop(columns='_o').reset_index(drop=True)

    # 部门
    src = det[det['合计张数'] > 0].copy()
    src['二级部门'] = src['二级部门'].replace('', '（花名册未填二级）')
    src['部门'] = src['一级部门'].astype(str) + ' / ' + src['二级部门'].astype(str)

    def agg(frame, key):
        g = frame.groupby(key, dropna=False).agg(
            合计张数=('合计张数', 'sum'), 花费=('花费(元)', 'sum'), 人数=('工号', 'count'),
            精修放大=('精修/放大(次)', 'sum'), 活跃人次=('活跃天数', 'sum')).reset_index().rename(columns={key: '部门'})
        if mode == 'merge':
            for k in keys:
                col = '%s张数' % labels[k].replace('站', '')
                g = g.merge(frame.groupby(key, dropna=False)[col].sum().reset_index()
                            .rename(columns={key: '部门', col: col}), on='部门', how='left')
            g = g[['部门'] + ['%s张数' % labels[k].replace('站', '') for k in keys] +
                  ['合计张数', '花费', '人数', '精修放大', '活跃人次']]
        g['占全公司%'] = (g['合计张数'] / total * 100).round(1)
        g['人均张数'] = (g['合计张数'] / g['人数']).round(0).astype(int)
        g['人均花费'] = (g['花费'] / g['人数']).round(1)
        return g.sort_values('合计张数', ascending=False)

    dept1 = agg(src, '一级部门')
    dept2 = agg(src, '部门')
    dept1_m = dept1[dept1['部门'].astype(str) != '（未匹配到花名册）']
    d1top = dept1.iloc[0]
    permax = dept1_m.sort_values('人均张数', ascending=False).iloc[0] if len(dept1_m) else d1top
    matched = int((src['一级部门'] != '（未匹配到花名册）').sum())
    both = int(((det[[c for c in det.columns if c.endswith('张数') and c not in ('合计张数', '日均张数') and '台账' not in c]] > 0)
                .sum(axis=1) > 1).sum()) if mode == 'merge' else 0

    # 全部账号
    allr = []
    for un in users:
        parts = [(k, S[k]['D'][un]) for k in keys if un in S[k]['D']]
        g = R.get(un)
        row = {'工号': un, '姓名': g['name'] if g else '', '一级部门': g['d1'] if g else '',
               '二级部门': g['d2'] if g else ''}
        if mode == 'merge':
            for k in keys:
                row['%s张数' % labels[k].replace('站', '')] = S[k]['D'].get(un, {}).get('img', 0)
        row.update({
            '合计张数': sum(p['img'] for _, p in parts),
            '区间花费(元)': round(sum(p['img'] for _, p in parts) * PRICE, 2),
            '视频条数': 0, '视频花费(元)': 0.0,
            '台账张数': sum((p['ledger'].get('genCount') or 0) for _, p in parts),
            '存储占用GB': round(sum((p['ledger'].get('usedBytes') or 0) for _, p in parts) / 1024 ** 3, 2),
            '账号数': len(parts),
            '开通日期': min([x for _, p in parts for x in [(p['ledger'].get('createdAt') or '')[:10]] if x],
                        default=''),
            '最后使用': max([x for _, p in parts for x in [(p['ledger'].get('lastImage') or '')[:10]] if x],
                        default=''),
        })
        allr.append(row)
    allf = pd.DataFrame(allr).sort_values('合计张数', ascending=False).reset_index(drop=True)

    return dict(det=det, allf=allf, byday=byday, bymodel=mdlf, dept1=dept1, dept2=dept2,
                total=total, total_cost=total_cost, nuser=nuser, both=both, vid=vid,
                vidcost=vidcost, matched=matched, S=S, keys=keys, labels=labels,
                ledger_total={k: S[k]['ledger_total'] for k in keys},
                img_total={k: S[k]['img_total'] for k in keys},
                roster_n=roster_n, roster_name=roster_name,
                d1top=d1top, permax=permax, dept1_m=dept1_m)


def write(B, start, end, mode, outdir):
    det, byday, mdlf, dept1, dept2 = B['det'], B['byday'], B['bymodel'], B['dept1'], B['dept2']
    keys, labels = B['keys'], B['labels']
    total, total_cost, nuser = B['total'], B['total_cost'], B['nuser']
    days = (datetime.date.fromisoformat(end) - datetime.date.fromisoformat(start)).days + 1
    title_tag = '两站真合并' if mode == 'merge' else '全公司合并'

    wb = Workbook()
    ws = wb.active
    ws.title = '① 概览'
    for c, w in {'A': 30, 'B': 10, 'C': 22, 'D': 14, 'E': 22, 'F': 18}.items():
        ws.column_dimensions[c].width = w
    ws.merge_cells('A1:F1')
    t = ws['A1']
    t.value = 'YINTA AI 视觉系统 · 使用统计（%s）' % ('上海站 + 广州站' if mode == 'merge' else '全公司')
    t.font = TITLEF
    t.alignment = Alignment(vertical='center')
    ws.row_dimensions[1].height = 30
    ws.merge_cells('A2:F2')
    s = ws['A2']
    s.value = ('统计区间：%s 00:00 — %s 23:59（北京时间，共 %d 天）　｜　数据源：%s + 花名册《%s》%d 人'
               % (start, end, days,
                  ' + '.join('%s %s' % (labels[k], B['S'][k]['cfg']['server'].split('//')[-1]) for k in keys),
                  B['roster_name'], B['roster_n']))
    s.font = Font(size=9.5, name='微软雅黑', color='666666')
    ws.row_dimensions[2].height = 22

    ws.merge_cells('A3:F3')
    s3 = ws['A3']
    s3.value = ('导出时间：%s　｜　本表为快照：系统出图记录可被删除，同区间隔日重导数字会小幅变化，请以本文件为准。'
                % B['exported_at'])
    s3.font = Font(size=9, name='微软雅黑', color='666666')
    ws.row_dimensions[3].height = 18

    bad = [k for k in keys if not B['S'][k]['cfg'].get('ledger_ok', True)]
    suspect = [k for k in keys if B['img_total'][k] > 0 and B['ledger_total'][k] > B['img_total'][k] * 1.3]
    r = 4
    if bad or suspect:
        _msgs = []
        if bad:
            _msgs.append('%s 台账有缺失（缺 2026-09-23～11-29 的写入）' % '、'.join(labels[k] for k in bad))
        if suspect:
            _msgs.append('%s 台账本区间虚高（服务端多日聚合重复计数，出现「当天 0 条记录却记上万张」）' % '、'.join(labels[k] for k in suspect))
        banner(ws, r, '⚠ 口径警告：%s。本表统一按「出图记录」口径统计；台账口径数字仅见「⑧ 口径对照」，仅供对账，切勿用于报量。'
               % '；'.join(_msgs), 6)
        r += 1
    else:
        banner(ws, r, '说明：本表统一按「出图记录」口径统计，与后台「用量台账」可能有小数级差异（正常）。',
               6, fill=INFILL)
        r += 1

    sim = mdlf[mdlf['类别'] == '生图模型']
    top_model = sim.iloc[0] if len(sim) else None
    busiest = byday.sort_values('合计张数', ascending=False).iloc[0]
    wk = byday[byday['星期'].isin(['周六', '周日'])]
    wday = byday[~byday['星期'].isin(['周六', '周日'])]
    top5 = round(det.head(5)['合计张数'].sum() / total * 100, 1) if total else 0
    top10 = round(det.head(10)['合计张数'].sum() / total * 100, 1) if total else 0
    tier_cnt = collections.Counter()
    for _, x in sim.iterrows():
        tier_cnt[x['档位']] += x['合计张数']
    tier_txt = ' / '.join('%s %s 张（%.0f%%）' % (t_, '{:,}'.format(c_), c_ / total * 100)
                          for t_, c_ in tier_cnt.most_common()) if total else ''
    post_total = int(dept1['精修放大'].sum())
    post_users = int((det['精修/放大(次)'] > 0).sum())

    r += 1
    section(ws, r, '一、核心指标', 6)
    r += 1
    kpi = [('出图总张数', '{:,} 张'.format(total),
            '；'.join('%s %s 张' % (labels[k], '{:,}'.format(B['img_total'][k])) for k in keys)),
           ('花费合计', '¥ {:,.2f}'.format(total_cost), '按 ¥%.2f/张 记账，= 张数 × %.2f（视频按秒另计）' % (PRICE, PRICE)),
           ('视频总条数', '%d 条' % B['vid'], '即梦/闭源/Minimax 等视频生成，按条计'),
           ('有用量人数', '%d 人（花名册 %d 人，%d 人匹配到工号）' % (nuser, B['roster_n'], B['matched']),
            '去重后的人数' + ('，不是各站相加' if mode == 'merge' else '')),
           ]
    if mode == 'merge':
        kpi.append(('两站都用的人', '%d 人' % B['both'], '两站都出过图的人；张数已相加，不重复、不漏'))
        kpi.append(('台账口径合计（仅供对账）', '{:,} 张'.format(sum(B['ledger_total'].values())),
                    '；'.join('%s %s' % (labels[k], '{:,}'.format(B['ledger_total'][k])) for k in keys)))
    kpi += [
        ('人均出图张数', '{:,.0f} 张 / 人'.format(total / nuser) if nuser else '0',
         '中位数 %d 张，最高 %s 张' % (int(det['合计张数'].median()),
                                  '{:,}'.format(int(det['合计张数'].max()))) if nuser else ''),
        ('人均花费', '¥ {:.1f} / 人'.format(total_cost / nuser) if nuser else '0', '按有用量人数平均'),
        ('部门覆盖', '%d 个一级部门 / %d 个二级部门' % (B['dept1_m']['部门'].nunique(), len(dept2)),
         '以花名册组织架构为准'),
        ('张数第一的部门', B['d1top']['部门'], '%s 张（%s%%）｜%d 人｜人均 %s 张'
         % ('{:,}'.format(int(B['d1top']['合计张数'])), B['d1top']['占全公司%'], int(B['d1top']['人数']),
            '{:,}'.format(int(B['d1top']['人均张数'])))),
        ('人均第一的部门', B['permax']['部门'], '人均 %s 张｜%d 人｜合计 %s 张'
         % ('{:,}'.format(int(B['permax']['人均张数'])), int(B['permax']['人数']),
            '{:,}'.format(int(B['permax']['合计张数'])))),
        ('最忙的一天', '%s（%s）' % (busiest['日期'], busiest['星期']),
         '%s 张' % '{:,}'.format(int(busiest['合计张数']))),
        ('最常用的模型', top_model['模型名称'] if top_model is not None else '',
         '%s 张（%s%%）｜%d 人用过' % ('{:,}'.format(int(top_model['合计张数'])), top_model['占比%'],
                                  int(top_model['使用人数'])) if top_model is not None else ''),
        ('模型集中度', '前 3 个模型占 %.1f%%' % (sim.head(3)['合计张数'].sum() / total * 100 if total else 0),
         ' / '.join('%s %s%%' % (x['模型名称'], x['占比%']) for _, x in sim.head(3).iterrows())),
        ('后处理工具调用', '{:,} 次'.format(post_total),
         '%d 人用过 ComfyUI / RunningHub / Stability 等精修放大；不计入出图张数' % post_users),
    ]
    for i, (k, v, note) in enumerate(kpi):
        ws.merge_cells(start_row=r, start_column=1, end_row=r, end_column=2)
        c1 = ws.cell(row=r, column=1, value=k)
        c1.font = LBLF
        c1.alignment = Alignment(horizontal='left', vertical='center', indent=1)
        ws.merge_cells(start_row=r, start_column=3, end_row=r, end_column=4)
        c2 = ws.cell(row=r, column=3, value=v)
        c2.font = Font(size=10, bold=True, name='微软雅黑', color='1F2A44')
        c2.alignment = Alignment(horizontal='left', vertical='center')
        ws.merge_cells(start_row=r, start_column=5, end_row=r, end_column=6)
        c3 = ws.cell(row=r, column=5, value=note)
        c3.font = Font(size=9, name='微软雅黑', color='666666')
        c3.alignment = Alignment(horizontal='left', vertical='center', wrap_text=True)
        for j in range(1, 7):
            ws.cell(row=r, column=j).border = BD
            if i % 2 == 0:
                ws.cell(row=r, column=j).fill = ALT
        set_h(ws, r, [(str(v), 34), (str(note), 40)], base=14)
        r += 1

    r += 1
    section(ws, r, '二、关键发现', 6)
    r += 1
    concl = []
    _ledger_bad = sorted(set(bad) | set(suspect))
    if mode == 'merge' and _ledger_bad:
        _parts = []
        for k in _ledger_bad:
            it = B['img_total'][k]
            lt = B['ledger_total'][k]
            if lt >= it:
                _parts.append('%s 出图记录 %s 张、台账 %s 张（台账虚高，不可用）'
                              % (labels[k], '{:,}'.format(it), '{:,}'.format(lt)))
            else:
                _parts.append('%s 出图记录 %s 张、台账仅 %s 张（台账缺记）'
                              % (labels[k], '{:,}'.format(it), '{:,}'.format(lt)))
        concl.append(('台账在本区间不可信，只能看「出图记录」',
                      '；'.join(_parts) + '。按台账报量会失真，本表一律采用出图记录口径。'))
    concl += [
        ('使用集中度高', '%d 人里前 5 人贡献 %s%% 的张数，前 10 人 %s%%。要推的不是"再开更多账号"，而是让已开通的低频用户开始用。'
         % (nuser, top5, top10)),
        ('部门差异来自个别重度用户', '%s 张数最多（%s%%，%d 人）；%s 人均最高（%s 张/人）。量压在极少数人身上，人员一变数字就变。'
         % (B['d1top']['部门'], B['d1top']['占全公司%'], int(B['d1top']['人数']),
            B['permax']['部门'], '{:,}'.format(int(B['permax']['人均张数'])))),
        ('出图集中在工作日', '工作日 %s 张 vs 周末 %s 张（约 %d:1）。用量是"上班工具"型。'
         % ('{:,}'.format(int(wday['合计张数'].sum())), '{:,}'.format(int(wk['合计张数'].sum())),
            round(wday['合计张数'].sum() / max(wk['合计张数'].sum(), 1)))),
        ('模型档位结构', tier_txt + '，占比最高的是%s档。系统对三档记同一个价，账面看不出成本差别。'
         % tier_cnt.most_common(1)[0][0] if tier_cnt else ''),
        ('花费只能当"用量"看', '系统对全部模型统一按 ¥%.2f/张 记账，花费 = 张数 × %.2f，不含成本结构信息。' % (PRICE, PRICE)),
    ]
    for i, (title, body) in enumerate(concl, 1):
        ws.merge_cells(start_row=r, start_column=1, end_row=r, end_column=2)
        c1 = ws.cell(row=r, column=1, value='%d. %s' % (i, title))
        c1.font = Font(size=10, bold=True, name='微软雅黑', color='C0504D')
        c1.alignment = Alignment(horizontal='left', vertical='top', indent=1, wrap_text=True)
        ws.merge_cells(start_row=r, start_column=3, end_row=r, end_column=6)
        c2 = ws.cell(row=r, column=3, value=body)
        c2.font = BODYF
        c2.alignment = Alignment(horizontal='left', vertical='top', wrap_text=True)
        for j in range(1, 7):
            ws.cell(row=r, column=j).border = BD
            if i % 2 == 0:
                ws.cell(row=r, column=j).fill = ALT
        set_h(ws, r, [(body, 70), (title, 40)], base=15)
        r += 1

    # ② 人员明细
    base_cols = ['工号', '姓名', '一级部门', '二级部门', '部门路径', '是否组长']
    site_cols = ['%s张数' % labels[k].replace('站', '') for k in keys] if mode == 'merge' else []
    ledger_cols = ['%s台账张数' % labels[k].replace('站', '') for k in keys] if mode == 'merge' else []
    cols = base_cols + site_cols + ['合计张数'] + ledger_cols + \
           ['花费(元)', '视频条数', '视频花费(元)', '占全公司%', '活跃天数', '日均张数', '名下项目数',
            '主力模型', '主力占比%', '模型档位', '模型构成', '精修/放大(次)', '平均耗时(秒)',
            '首次使用', '最后使用', '备注']
    widths = {'工号': 12, '姓名': 11, '一级部门': 15, '二级部门': 24, '部门路径': 44, '是否组长': 9,
              '合计张数': 11, '花费(元)': 11, '视频条数': 9, '视频花费(元)': 11, '占全公司%': 11,
              '活跃天数': 10, '日均张数': 10, '名下项目数': 11, '主力模型': 19, '主力占比%': 11,
              '模型档位': 9, '模型构成': 54, '精修/放大(次)': 12, '平均耗时(秒)': 11,
              '首次使用': 13, '最后使用': 16, '备注': 30}
    for c in site_cols + ledger_cols:
        widths[c] = 12
    ws2 = wb.create_sheet('② 人员明细')
    table(ws2, det[cols], 1, widths,
          {'花费(元)': '#,##0.00', '视频花费(元)': '#,##0.00', '占全公司%': '0.0',
           '日均张数': '0.0', '主力占比%': '0.0', '平均耗时(秒)': '0.0'})
    ws2.freeze_panes = 'C2'
    ws2.auto_filter.ref = 'A1:%s%d' % (get_column_letter(len(cols)), len(det) + 1)
    ws2.sheet_view.zoomScale = 90

    # ③ 部门汇总
    ws3 = wb.create_sheet('③ 部门汇总')
    w3 = {'部门': 34, '合计张数': 12, '花费': 12, '人数': 9, '精修放大': 12, '活跃人次': 12,
          '占全公司%': 11, '人均张数': 11, '人均花费': 11}
    for c in site_cols:
        w3[c] = 12
    ncol = 5 + len(site_cols) + 4
    section(ws3, 1, '一、按一级部门', ncol)
    table(ws3, dept1, 2, w3, {'花费': '#,##0.00', '占全公司%': '0.0', '人均花费': '#,##0.0'})
    r1 = 2 + len(dept1) + 2
    section(ws3, r1, '二、按二级部门（一级 / 二级）', ncol)
    table(ws3, dept2, r1 + 1, w3, {'花费': '#,##0.00', '占全公司%': '0.0', '人均花费': '#,##0.0'})

    # ④ 按天
    ws4 = wb.create_sheet('④ 按天')
    bd = byday.copy()
    tot_row = {'日期': '合计', '星期': ''}
    for c in site_cols:
        tot_row[c] = int(byday[c].sum())
    tot_row.update({'合计张数': total, '花费(元)': total_cost,
                    '视频条数': int(byday['视频条数'].sum()),
                    '视频花费(元)': round(byday['视频花费(元)'].sum(), 2),
                    '活跃人数': '%d 人次' % int(byday['活跃人数'].sum()), '人均张数': '—'})
    bd.loc[len(bd)] = [tot_row.get(c, '') for c in bd.columns]
    w4 = {'日期': 13, '星期': 8, '合计张数': 11, '花费(元)': 12, '视频条数': 9,
          '视频花费(元)': 11, '活跃人数': 11, '人均张数': 10}
    for c in site_cols:
        w4[c] = 11
    table(ws4, bd, 1, w4, {'花费(元)': '#,##0.00', '视频花费(元)': '#,##0.00', '人均张数': '0.0'},
          total_row=True)
    ws4.freeze_panes = 'A2'

    # ⑤ 按模型
    ws5 = wb.create_sheet('⑤ 按模型')
    w5 = {'模型ID': 30, '模型名称': 22, '档位': 9, '类别': 21, '合计张数': 11, '占比%': 9,
          '视频条数': 10, '视频花费(元)': 12, '花费(元)': 12, '使用人数': 10, '单价(元/张)': 11}
    for c in site_cols:
        w5[c] = 11
    mcols = ['模型ID', '模型名称', '档位', '类别'] + site_cols + \
            ['合计张数', '占比%', '视频条数', '视频花费(元)', '花费(元)', '使用人数', '单价(元/张)']
    table(ws5, mdlf[mcols], 1, w5,
          {'花费(元)': '#,##0.00', '视频花费(元)': '#,##0.00', '占比%': '0.0', '单价(元/张)': '0.00'})
    ws5.freeze_panes = 'A2'

    # ⑥ 口径说明
    ws6 = wb.create_sheet('⑥ 口径说明')
    ws6.column_dimensions['A'].width = 26
    ws6.column_dimensions['B'].width = 108
    ws6.merge_cells('A1:B1')
    h = ws6['A1']
    h.value = '口径与数据说明（每一条都能在系统里复核）'
    h.font = TITLEF
    ws6.row_dimensions[1].height = 30
    notes = [('统计区间', '服务端支持任意起止日（start/end），本表直接取 %s 00:00:00 ～ %s 23:59:59（北京时间）的区间数据，共 %d 天，不做"最近 N 天"的滚动换算。' % (start, end, days)),
             ('为什么用「出图记录」', '两站中有一台的用量台账存在缺失（2026-09-23～11-29 共 68 天无写入），若按台账相加会把该站算成几乎为 0。改用逐条出图记录才能让两站口径可比。'),
             ('出图记录是什么', '系统里逐条生成的记录（含模型、时间、项目）。只统计模型属于在架生图模型的记录；后处理（ComfyUI / RunningHub / Topaz / 上传）单独统计，不计入张数。'),
             ('两套账差多少', '；'.join('%s：台账 %s 张 / 出图记录 %s 张' % (labels[k], '{:,}'.format(B['ledger_total'][k]), '{:,}'.format(B['img_total'][k])) for k in keys) + '。差异集中在台账有缺口的那一台，属数据缺失。'),
             ('多账号怎么合并', '按工号合并。同一工号在多台服务器都有账号的，张数、活跃天数、项目数都相加并去重，既不重复也不漏。'),
             ('有用量人数', '%d 人，是按工号去重后的人数。' % nuser),
             ('花费', '系统对全部模型统一按 ¥%.2f/张 记账，花费 = 张数 × %.2f。这是账面成本，不代表上游真实报价。' % (PRICE, PRICE)),
             ('视频', '视频按条计，按秒 × ¥%.2f。本期 %d 条 / ¥%.2f。' % (PRICE, B['vid'], B['vidcost'])),
             ('人员匹配', '用工号与花名册《%s》精确匹配，不做模糊匹配、不做姓名兜底。花名册 %d 人，本表匹配到 %d 人，未匹配的在备注列标出。' % (B['roster_name'], B['roster_n'], B['matched'])),
             ('部门取值', '直接取花名册第 1–5 级部门，未做合并改写。二级部门为空用「（花名册未填二级）」占位。'),
             ('活跃天数 / 日均', '活跃天数 = 出图记录里出现过的不同日期数；同一天两台服务器都出图只算一天。日均 = 张数 ÷ 活跃天数。'),
             ('数据会变', '出图记录是活数据，本表在导出时刻是 %s 张。台账补账后需重新导出。' % '{:,}'.format(total)),
             ('数据安全', '本表只保留统计字段，不含提示词、不含图片链接，可内部传阅。'),
             ]
    rr = 3
    for k, v in notes:
        c1 = ws6.cell(row=rr, column=1, value=k)
        c1.font = LBLF
        c1.alignment = Alignment(vertical='top', wrap_text=True)
        c1.border = BD
        c2 = ws6.cell(row=rr, column=2, value=v)
        c2.font = BODYF
        c2.alignment = Alignment(wrap_text=True, vertical='top')
        c2.border = BD
        ws6.row_dimensions[rr].height = max(28, 16 * (cjk_len(v) // 100 + 1) + 6)
        rr += 1

    # ⑦ 全部账号
    ws7 = wb.create_sheet('⑦ 全部账号')
    acols = ['工号', '姓名', '一级部门', '二级部门'] + site_cols + \
            ['合计张数', '区间花费(元)', '视频条数', '视频花费(元)', '台账张数', '存储占用GB',
             '账号数', '开通日期', '最后使用']
    w7 = {'工号': 12, '姓名': 12, '一级部门': 14, '二级部门': 24, '合计张数': 11,
          '区间花费(元)': 13, '视频条数': 9, '视频花费(元)': 12, '台账张数': 11,
          '存储占用GB': 12, '账号数': 9, '开通日期': 13, '最后使用': 13}
    for c in site_cols:
        w7[c] = 11
    table(ws7, B['allf'][acols], 1, w7,
          {'区间花费(元)': '#,##0.00', '视频花费(元)': '#,##0.00', '存储占用GB': '0.00'})
    ws7.freeze_panes = 'C2'
    ws7.auto_filter.ref = 'A1:%s%d' % (get_column_letter(len(acols)), len(B['allf']) + 1)

    # ⑧ 口径对照（仅 merge）
    if mode == 'merge':
        ws8 = wb.create_sheet('⑧ 口径对照')
        for c, w in {'A': 14, 'B': 18, 'C': 12, 'D': 10, 'E': 70}.items():
            ws8.column_dimensions[c].width = w
        ws8.merge_cells('A1:E1')
        c = ws8['A1']
        c.value = '各站口径对照（同一区间，两种账法）'
        c.font = TITLEF
        ws8.row_dimensions[1].height = 28
        rows8 = []
        for k in keys:
            _led_note = ('台账本区间虚高，勿用' if k in suspect
                         else ('对外报量用这个' if B['S'][k]['cfg'].get('ledger_ok', True) else '台账有缺口，不能用'))
            rows8.append((labels[k], '台账（后台账）', B['ledger_total'][k],
                          int((det['%s台账张数' % labels[k].replace('站', '')] > 0).sum()),
                          _led_note))
            rows8.append((labels[k], '出图记录', B['img_total'][k],
                          int((det['%s张数' % labels[k].replace('站', '')] > 0).sum()), '本表采用这个'))
        rows8.append(('合计', '出图记录合计', total, nuser, '本表「出图总张数」= 这一行'))
        rows8.append(('合计', '台账合计（仅供对账）', sum(B['ledger_total'].values()), None, '不要拿它报量'))
        df8 = pd.DataFrame(rows8, columns=['站点', '口径', '张数', '人数', '说明'])
        table(ws8, df8, 3, {'站点': 14, '口径': 20, '张数': 12, '人数': 10, '说明': 70},
              {'张数': '#,##0'})

    name = '视觉系统使用统计_%s_%s_%s_导出于%s.xlsx' % (
        start, end, title_tag, datetime.datetime.now().strftime('%Y%m%d-%H%M'))
    out = os.path.join(outdir, name)
    wb.save(out)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--start', required=True)
    ap.add_argument('--end', required=True)
    ap.add_argument('--mode', default='merge', choices=['merge', 'company'])
    ap.add_argument('--outdir', default=r'E:\视觉中台\2027\Q1')
    ap.add_argument('--cache', default=os.path.join(os.environ.get('TEMP', '.'), 'yinta_cache'))
    ap.add_argument('--fresh', action='store_true', help='忽略缓存，重新拉数据')
    a = ap.parse_args()

    s, e = a.start, a.end
    if datetime.date.fromisoformat(e) < datetime.date.fromisoformat(s):
        sys.exit('结束日早于起始日')
    if (datetime.date.fromisoformat(e) - datetime.date.fromisoformat(s)).days > 366:
        sys.exit('区间超过 366 天，请拆段导出')
    os.makedirs(a.outdir, exist_ok=True)
    os.makedirs(a.cache, exist_ok=True)
    if a.fresh:
        import glob as _g
        for f in _g.glob(os.path.join(a.cache, '*.jsonl')):
            os.remove(f)

    sites = json.load(open(os.path.join(REF, 'sites.json'), encoding='utf-8'))['sites']
    R, roster_n, roster_name = load_roster()
    print('[1/3] 拉数据 %s ~ %s ...' % (s, e), flush=True)
    S = collect(sites, s, e, a.cache)
    for k, v in S.items():
        print('      %s: 出图记录 %d 条 / 台账 %d 张' % (v['cfg']['label'], v['img_total'], v['ledger_total']), flush=True)
    print('[2/3] 汇总 ...', flush=True)
    B = build(S, R, roster_n, roster_name, s, e, a.mode)
    B['exported_at'] = datetime.datetime.now().strftime('%Y-%m-%d %H:%M')
    print('[3/3] 写文件 ...', flush=True)
    out = write(B, s, e, a.mode, a.outdir)
    print('')
    print('完成：%s' % out)
    print('出图总张数 %s 张 / 花费 ¥%s / 有用量 %d 人'
          % ('{:,}'.format(B['total']), '{:,.2f}'.format(B['total_cost']), B['nuser']))
    for k in B['keys']:
        print('  %s: %s 张' % (B['labels'][k], '{:,}'.format(B['img_total'][k])))


if __name__ == '__main__':
    main()