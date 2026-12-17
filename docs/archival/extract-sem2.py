# 2026-12-17 第二学期排课解析:从 2026-09-02 版全校课表 xlsx 抽取选课清单课程的 sem2 时段
# 输入:selection2-raw.txt(selection2.pdf 的文本导出) + 官方课表 xlsx(路径见 P)
# 输出:sem2-timetable-rows.json(按课程代码归组的上课时段)
import openpyxl, json, re, datetime, collections

P = '2026-27 class_timetable_20260902.xlsx'   # 官方全校课表,放到仓库根目录后运行
DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']

codes = set(re.findall(r'^\s*([A-Z]{4}\d{4})\s+\d\s+[A-Z]\s+\d+\s', open('docs/archival/selection2-raw.txt', encoding='utf8').read(), re.M))
print('pdf codes', len(codes))

wb = openpyxl.load_workbook(P, data_only=True)
ws = wb['timetable']
hdr = [str(ws.cell(1, c).value).strip() for c in range(1, ws.max_column + 1)]
ix = {h: i + 1 for i, h in enumerate(hdr)}

def cell(r, name):
    return ws.cell(r, ix[name]).value

def hhmm(v):
    if v is None:
        return ''
    if isinstance(v, (datetime.time, datetime.datetime)):
        return '%02d:%02d' % (v.hour, v.minute)
    s = str(v).strip()
    m = re.match(r'^(\d{1,2}):(\d{2})', s)
    return '%02d:%s' % (int(m.group(1)), m.group(2)) if m else s

def dstr(v):
    if v is None:
        return ''
    if isinstance(v, (datetime.datetime, datetime.date)):
        return v.strftime('%Y-%m-%d')
    s = str(v)[:10]
    return s

terms = collections.Counter()
rows = collections.defaultdict(list)
seen_terms = collections.Counter()
for r in range(2, ws.max_row + 1):
    term = str(cell(r, 'TERM') or '').strip()
    if not term:
        continue
    if r < 40:
        pass
    if 'Sem 2' not in term:
        continue
    code = str(cell(r, 'COURSE CODE') or '').strip()
    if code not in codes:
        continue
    days = [d for d in DAYS if str(cell(r, d) or '').strip()]
    rows[code].append({
        'section': str(cell(r, 'CLASS SECTION') or '').strip(),
        'cls': str(cell(r, 'CLASS NUMBER') or '').strip(),
        'sd': dstr(cell(r, 'START DATE')),
        'ed': dstr(cell(r, 'END DATE')),
        'days': days,
        'venue': str(cell(r, 'VENUE') or '').strip(),
        'st': hhmm(cell(r, 'START TIME')),
        'en': hhmm(cell(r, 'END TIME')),
        'teacher': str(cell(r, 'INSTRUCTOR') or '').strip(),
        'dept': str(cell(r, 'OFFER DEPT') or '').strip(),
    })

print('codes with sem2 rows', len(rows))
missing = sorted(codes - set(rows))
print('pdf codes without rows:', missing)

def expand(sd, ed, day):
    try:
        a = datetime.date.fromisoformat(sd)
    except Exception:
        return []
    b = datetime.date.fromisoformat(ed) if ed else a
    if b < a:
        b = a
    out = []
    d = a
    wd = DAYS.index(day)
    while d.weekday() != wd:
        d += datetime.timedelta(days=1)
    while d <= b:
        out.append(d.isoformat())
        d += datetime.timedelta(days=7)
    return out

# collapse: group by (day, start, end) ignoring section/venue
result = {}
for code, rs in rows.items():
    g = collections.defaultdict(lambda: {'sections': [], 'venues': [], 'dates': set(), 'teachers': [], 'blocks': 0, 'depts': []})
    for x in rs:
        if not x['days'] or not x['st'] or not x['en']:
            continue
        for day in x['days']:
            k = (day, x['st'], x['en'])
            e = g[k]
            if x['section'] and x['section'] not in e['sections']:
                e['sections'].append(x['section'])
            if x['venue'] and x['venue'] not in e['venues']:
                e['venues'].append(x['venue'])
            if x['teacher'] and x['teacher'] not in e['teachers']:
                e['teachers'].append(x['teacher'])
            if x['dept'] and x['dept'] not in e['depts']:
                e['depts'].append(x['dept'])
            e['blocks'] += 1
            for d in expand(x['sd'], x['ed'], day):
                e['dates'].add(d)
    out = []
    for (day, st, en), e in g.items():
        out.append({'day': day, 'start': st, 'end': en, 'sections': e['sections'],
                    'venues': e['venues'], 'teachers': e['teachers'], 'depts': e['depts'],
                    'dates': sorted(e['dates']), 'blocks': e['blocks']})
    out.sort(key=lambda o: (o['day'], o['start']))
    result[code] = out

json.dump(result, open('docs/archival/sem2-timetable-rows.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
n = sum(len(v) for v in result.values())
print('collapsed records', n)
print('records with <=2 dates:', sum(1 for v in result.values() for o in v if len(o['dates']) <= 2))
print('records with 0 dates:', sum(1 for v in result.values() for o in v if len(o['dates']) == 0))
print('records with multi venue:', sum(1 for v in result.values() for o in v if len(o['venues']) > 1))
print('records with empty venue:', sum(1 for v in result.values() for o in v if not o['venues']))
print('records with multi teacher:', sum(1 for v in result.values() for o in v if len(o['teachers']) > 1))
