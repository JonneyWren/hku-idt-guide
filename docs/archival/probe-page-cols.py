# 每页星期表头的 x 位置与该页课程代码行的 x 分布,用于确定逐页列布局
import pymupdf, re, collections, sys
P = sys.argv[1] if len(sys.argv) > 1 else '2026-Sem2-Engg.pdf'
d = pymupdf.open(P)
DAYS = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY']
CODE = re.compile(r'^([A-Z]{4}\d{4})(?!\))\s*(.*)$')
for i, pg in enumerate(d):
    hdr = {}
    xs = collections.Counter()
    for b in pg.get_text('dict')['blocks']:
        for l in b.get('lines', []):
            t = ''.join(s['text'] for s in l['spans']).strip()
            x = round(l['bbox'][0])
            if t in DAYS:
                hdr[t] = x
            m = CODE.match(t)
            if m and len(t) <= 40:
                xs[x] += 1
    print('p%02d hdr %s' % (i + 1, [hdr.get(k) for k in DAYS]))
    print('     code xs', xs.most_common(10))
