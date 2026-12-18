# 2026-12-18 探查第二学期工学院课表 PDF 的版面结构：星期列锚点、条目起始位置、时间行写法
import pymupdf, re, collections, sys

P = sys.argv[1] if len(sys.argv) > 1 else '2026-Sem2-Engg.pdf'
d = pymupdf.open(P)
code = re.compile(r'^[A-Z]{4}\d{4}\Z')
day_re = re.compile(r'^(MONDAY|TUESDAY|WEDNESDAY|THURSDAY|FRIDAY|SATURDAY|SUNDAY)\Z')

anchors = collections.defaultdict(collections.Counter)
xs = collections.Counter()
timepat = collections.Counter()
for i, pg in enumerate(d):
    for b in pg.get_text('dict')['blocks']:
        for l in b.get('lines', []):
            t = ''.join(s['text'] for s in l['spans']).strip()
            x = round(l['bbox'][0])
            y = round(l['bbox'][1])
            if not t:
                continue
            m = day_re.match(t)
            if m:
                anchors[m.group(1)][x] += 1
            if code.match(t):
                xs[x] += 1
            if re.search(r'\d{1,2}:\d{2}\s*(am|pm)', t, re.I) and not t.startswith('Room'):
                timepat[re.sub(r'\d', '#', t)] += 1

print('header anchors:')
for k, v in anchors.items():
    print('  ', k, v.most_common(4))
print('code start x (top 12):', xs.most_common(12))
print('time line shapes (top 12):', timepat.most_common(12))
