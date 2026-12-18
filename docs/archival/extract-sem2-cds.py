# 2026-12-18 解析《2026-Sem2-CDS.pdf》(计算与数据科学学院面向 MSc(Eng) 的第二学期课表)
# 列边界(class time x≈297-380 / Venue x≈500-600 / Professor x≈600-700 / Remarks x≥700)
# 输出 docs/archival/sem2-cds-rows.json: { code: [{section,day,start,end,venue,instructor,dates,remark}] }
import pymupdf, re, json, collections, datetime, sys

P = sys.argv[1] if len(sys.argv) > 1 else r'C:/Users/Jonney/xwechat_files/wxid_p2b32njq6jxo22_a42a/msg/file/2026-12/2026-Sem2-CDS(2).pdf'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'docs/archival/sem2-cds-rows.json'
MON = dict(Jan=1, Feb=2, Mar=3, Apr=4, May=5, Jun=6, Jul=7, Aug=8, Sep=9, Oct=10, Nov=11, Dec=12)
ENTRY = re.compile(r'^([A-Z]{4}\d{4})([A-Z])?\s+(.*)$')
SESS = re.compile(r'^(\d{1,2})\s+(\w{3})\s+(\d{4})\s*\((\w{3})\)\s*(\d{1,2}:\d{2}(?:am|pm))\s*[-–—]\s*(\d{1,2}:\d{2}(?:am|pm))$', re.I)
DOW = {'mon': 1, 'tue': 2, 'wed': 3, 'thu': 4, 'fri': 5, 'sat': 6, 'sun': 7}

d = pymupdf.open(P)
lines = []
for i, pg in enumerate(d):
    for b in pg.get_text('dict')['blocks']:
        for l in b.get('lines', []):
            t = ''.join(s['text'] for s in l['spans']).strip()
            if t:
                lines.append((i + 1, round(l['bbox'][1]), round(l['bbox'][0]), t))

entries = []   # (page, y, code, section, title)
for p, y, x, t in lines:
    if x < 100:
        m = ENTRY.match(t)
        if m:
            entries.append([p, y, m.group(1), m.group(2) or '', m.group(3).strip()])

out = collections.defaultdict(list)
report = []
for ei, (p, y, code, sec, title) in enumerate(entries):
    lo = y - 4
    nxt = [e for e in entries[ei + 1:] if e[0] == p]
    hi = nxt[0][1] - 4 if nxt else 10 ** 9
    sess, venues, profs, remarks = [], [], [], []
    for pp, yy, xx, t in lines:
        if pp != p or yy <= lo or yy > hi:
            continue
        m = SESS.match(t)
        if m and 280 <= xx <= 430:
            mo, dd, yr, dow, a, b = m.group(2), int(m.group(1)), int(m.group(3)), m.group(4).lower(), m.group(5), m.group(6)
            iso = '%04d-%02d-%02d' % (yr, MON[mo.title()], dd)
            wk = datetime.date(yr, MON[mo.title()], dd).weekday() + 1
            sess.append({'date': iso, 'pdfDow': DOW.get(dow), 'jsDow': wk, 'start': a, 'end': b})
            if DOW.get(dow) != wk:
                report.append((code, iso, 'weekday mismatch', t))
            continue
        if 500 <= xx < 600:
            venues.append(t)
        elif 600 <= xx < 700:
            profs.append(t)
        elif xx >= 700:
            remarks.append(t)
        elif xx < 200 and yy > lo + 2:
            title += ' ' + t
    days = collections.Counter(s['jsDow'] for s in sess)
    times = collections.Counter((s['start'], s['end']) for s in sess)
    prof = ' '.join(profs)
    rem = ' '.join(remarks)
    # 版式溢出:备注列首句可能挤在教师行末尾(COMP7903), 按 'Add/drop period:' 归位
    if 'Add/drop period:' in prof:
        prof, tail = prof.split('Add/drop period:', 1)
        rem = ('Add/drop period:' + tail + ' ' + rem).strip()
    out[code].append({'section': sec, 'title': re.sub(r'\s+', ' ', title).strip(), 'n': len(sess),
                      'venue': ' '.join(venues), 'instructor': re.sub(r'\s+', ' ', prof).strip(),
                      'remark': re.sub(r'\s+', ' ', rem).strip(),
                      'days': dict(days), 'times': [list(k) + [v] for k, v in times.items()],
                      'dates': [s['date'] for s in sess]})

json.dump(out, open(OUT, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
for code, rows in out.items():
    for r in rows:
        print(code, r['section'], r['days'], r['times'], '|', r['venue'], '|', r['instructor'], '| n=', r['n'], '|', re.sub(r'\s+', ' ', r['remark'])[:60])
print('mismatches:', report)
