# 2026-12-18 解析《2026-Sem2-Engg.pdf》(工学院第二学期正式课表, 22 页)
# 列 → 星期:优先用 PyMuPDF 表格识别的表头单元格(给出每列真实 x 边界, 空表头并入左邻即合并单元格);
#          无表头的续表页(p2/p3/p18)沿用上一有表头页的列边界; 列内按代码行切分课程条目。
# 输出 docs/archival/sem2-engg-rows.json: { code: [{day,start,end,venue,instructor,dateNote,title,page}] }
import pymupdf, re, json, collections, sys

P = sys.argv[1] if len(sys.argv) > 1 else '2026-Sem2-Engg.pdf'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'docs/archival/sem2-engg-rows.json'
DAYS = {'MONDAY': 'MON', 'TUESDAY': 'TUE', 'WEDNESDAY': 'WED', 'THURSDAY': 'THU', 'FRIDAY': 'FRI', 'SATURDAY': 'SAT', 'SUNDAY': 'SUN'}
HEAD = re.compile(r'^([A-Z]{4}\d{4})(?!\))\s*(.*)$')
TOK = re.compile(r'\b\d{1,2}:\d{2}\s*(am|pm)\b', re.I)
DATEISH = re.compile(r'\d{1,2}\.\d{1,2}\.\d{2,4}')
HDRDATE = re.compile(r'([A-Z][a-z]+)\s+(\d{1,2}),?\s*(\d{4})')
MON = dict(January=1, February=2, March=3, April=4, May=5, June=6, July=7, August=8, September=9, October=10, November=11, December=12)


def hhmm(v):
    m = re.match(r'(\d{1,2}):(\d{2})\s*(am|pm)', v.strip(), re.I)
    h, mi, ap = int(m.group(1)), int(m.group(2)), m.group(3).lower()
    if ap == 'pm' and h != 12:
        h += 12
    if ap == 'am' and h == 12:
        h = 0
    return '%02d:%02d' % (h, mi)


d = pymupdf.open(P)
rows = collections.defaultdict(list)
notes = []
line_map, colspans = {}, {}

for pi, pg in enumerate(d):
    pno = pi + 1
    arr = []
    for b in pg.get_text('dict')['blocks']:
        for l in b.get('lines', []):
            t = ''.join(s['text'] for s in l['spans']).strip()
            if t:
                arr.append((round(l['bbox'][1]), round(l['bbox'][0]), t))
    line_map[pno] = arr
    hdrspans, xs = [], set()
    for tb in pg.find_tables().tables:
        data = tb.extract()
        if not data or not tb.rows:
            continue
        hdr = [re.sub(r'\s+', ' ', c or '').strip() for c in data[0]]
        rects = tb.rows[0].cells
        cur, wide = '', None
        for ci, h in enumerate(hdr):
            m = next((v for k, v in DAYS.items() if h.upper().startswith(k)), None)
            if m:
                cur = m
            rect = rects[ci] if ci < len(rects) else None
            if rect:
                wide = rect
            if cur and wide:
                hdrspans.append((wide[0], wide[2], cur, wide[1], wide[3]))   # 合并表头整段属同一星期
        for r in tb.rows:
            for c in r.cells:
                if c:
                    xs.update((c[0], c[2]))
    # 细分列:正文行的竖线可能把同一星期切成左右两栏, 按表头归属逐栏定星期
    spans, bd = [], sorted(xs)
    for i in range(len(bd) - 1):
        mid = (bd[i] + bd[i + 1]) / 2
        hit = next(((x0, x1, dd, y0, y1) for x0, x1, dd, y0, y1 in hdrspans if x0 - 1 <= mid <= x1 + 1), None)
        if not hit:
            continue
        date = ''
        for y, x, t in arr:                       # 阅读周等特殊安排:表头里写明具体日期
            if hit[3] - 2 <= y <= hit[4] and hit[0] - 2 <= x < hit[1]:
                dm = HDRDATE.search(t)
                if dm:
                    date = '%04d-%02d-%02d' % (int(dm.group(3)), MON[dm.group(1)], int(dm.group(2)))
        spans.append((bd[i], bd[i + 1], hit[2], date))
    spans = sorted(set(spans))
    if spans:
        colspans[pno] = spans


# 续表页沿用上一有表头页的列边界
def spans_of(pno):
    q = pno
    while q >= 1:
        if q in colspans:
            return colspans[q], q
        q -= 1
    return None, None


SUBCLS = re.compile(r'\(\s*Sub\s*-?\s*class\s*([A-Z])\s*\)', re.I)


def parse(code, tail, body, day, pno, hdrdate):
    # 单元格内文本按「标题 → Instructor(s): → Room: → 时间/日期」顺序出现, 换行会截断字段, 故用模式跟踪
    title, instr, room, times, datebuf = ([tail] if tail else []), [], [], [], []
    mode = 'title'
    for raw in body:
        t = raw.strip()
        if not t:
            continue
        if t.lower().startswith('instructor'):
            mode = 'instr'
            r = re.sub(r'^Instructor\(s\):?\s*', '', t, flags=re.I).strip()
            if r:
                instr.append(r)
            continue
        if t.lower().startswith('room'):
            mode = 'room'
            r = re.sub(r'^Room:?\s*', '', t, flags=re.I).strip()
            if r:
                room.append(r)
            continue
        toks = re.findall(r'\d{1,2}:\d{2}\s*(?:am|pm)', t, re.I)
        if toks:
            times += toks
            rest = TOK.sub(' ', t)
            if DATEISH.search(rest):
                datebuf.append(rest)
            continue
        if DATEISH.search(t):
            datebuf.append(t)
            continue
        {'title': title, 'instr': instr, 'room': room}[mode].append(t)
    room = list(dict.fromkeys(room))
    instr = list(dict.fromkeys(instr))
    venue = ''
    for r in room:
        venue = (venue + r) if venue.endswith('-') else (venue + ' ' + r).strip()
    half = len(venue) // 2
    if venue[half:half + 1] == ' ' and venue[:half] == venue[half + 1:]:
        venue = venue[:half]   # 同一地点说明被排成两行重复(如 Moodle 指引)
    # 教师名换行会把带连字符的姓名切断(如 Prof. Dong- / Myeong Shin), 连字符结尾不加空格
    instrs = ''
    for r in instr:
        instrs = (instrs + r) if instrs.endswith('-') else (instrs + ' ' + r).strip()
    section = ''
    ts = ' '.join(title)
    m = SUBCLS.search(ts)
    if m:
        section = m.group(1).upper()
        ts = SUBCLS.sub('', ts)
    title = [re.sub(r'\s+', ' ', ts).strip()]
    if len(times) % 2:
        notes.append((pno, code, 'odd-time-count:' + ' '.join(times)))
    dn = ' '.join(datebuf).strip()
    if hdrdate:
        dn = (dn + ' ' + hdrdate).strip()
    dates = sorted(set(['%s-%02d-%02d' % (m.group(3), int(m.group(2)), int(m.group(1)))
                        for m in re.finditer(r'(\d{1,2})\.(\d{1,2})\.(\d{4})', ' '.join(datebuf))]))
    if hdrdate:
        dates = sorted(set(dates + [hdrdate]))
    for a, b in zip(times[0::2], times[1::2]):
        rows[code].append({
            'day': day, 'start': hhmm(a), 'end': hhmm(b), 'section': section,
            'venue': venue.strip(), 'instructor': re.sub(r'\s+', ' ', instrs).strip(),
            'dateNote': re.sub(r'\s+', ' ', dn), 'title': title[0], 'page': pno, 'dates': dates,
        })
    if not times:
        rows[code].append({'day': day, 'start': '', 'end': '', 'section': section, 'venue': venue.strip(),
                           'instructor': re.sub(r'\s+', ' ', instrs).strip(), 'dateNote': dn,
                           'title': title[0], 'page': pno, 'dates': dates})
        notes.append((pno, code, 'no-time:venue=' + venue[:60]))


for pno in range(1, d.page_count + 1):
    spans, src = spans_of(pno)
    if not spans:
        notes.append((pno, '-', 'no-column-layout'))
        continue
    cols = collections.defaultdict(list)
    for y, x, t in line_map[pno]:
        for x0, x1, day, hd in spans:
            if x0 - 2 <= x < x1 - 4:
                cols[(x0, day, hd)].append((y, x, t))
                break
        else:
            if HEAD.match(t):
                notes.append((pno, t[:12], 'x-out-of-columns:%d' % x))
    for (x0c, day, hd), arr in cols.items():
        arr.sort()
        # 代码行须左对齐在本(细分)列列首
        idxs = [i for i, (y, x, t) in enumerate(arr) if HEAD.match(t) and x0c - 2 <= x <= x0c + 14]
        for k, i in enumerate(idxs):
            m = HEAD.match(arr[i][2])
            end = idxs[k + 1] if k + 1 < len(idxs) else len(arr)
            parse(m.group(1), m.group(2).strip(), [t for _, _, t in arr[i + 1:end]], day, pno, hd)

# 同一课程在多页重复出现(如 CIVL p1/p4、DASE p14/p16):按 时段+星期+地点+日期 去重, 保留字段更完整的一条
ded = collections.defaultdict(dict)
for code, lst in rows.items():
    for r in lst:
        k = (r['day'], r['start'], r['end'], r['venue'], tuple(r['dates']), r['section'])
        old = ded[code].get(k)
        if old is None or len(r['instructor']) > len(old['instructor']) or len(r['title']) > len(old['title']):
            if old:
                r = {**old, **{kk: vv for kk, vv in r.items() if vv or kk not in old}}
                r['page'] = '%s+%s' % (old['page'], r['page'])
            ded[code][k] = r
rows = collections.OrderedDict((c, list(v.values())) for c, v in ded.items())

json.dump(rows, open(OUT, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
print('codes', len(rows), 'rows', sum(len(v) for v in rows.values()))
print('pages with own header:', sorted(colspans))
print('inherited:', [p for p in range(1, d.page_count + 1) if p not in colspans])
print('dateNote rows:', sum(1 for v in rows.values() for r in v if r['dateNote']))
print('notes', len(notes))
for a in notes[:30]:
    print('  ', a)
