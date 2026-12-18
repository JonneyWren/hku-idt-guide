# 打印指定课程代码在 PDF 中出现的页/坐标及上下文行,用于排查解析遗漏
import pymupdf, re, sys, collections
P = sys.argv[1]
codes = sys.argv[2:]
d = pymupdf.open(P)
for i, pg in enumerate(d):
    hits = []
    rows = collections.defaultdict(list)
    for b in pg.get_text('dict')['blocks']:
        for l in b.get('lines', []):
            t = ''.join(s['text'] for s in l['spans']).strip()
            if t:
                rows[round(l['bbox'][1])].append((round(l['bbox'][0]), t))
    for c in codes:
        for y in sorted(rows):
            for x, t in rows[y]:
                if c in t:
                    hits.append((c, x, y))
    if not hits:
        continue
    print('===== page', i + 1, 'hits', [(h[0], h[1], h[2]) for h in hits])
    ys = sorted(set(h[2] for h in hits))
    lo, hi = (ys[0] - 30, ys[-1] + 90)
    for y in sorted(rows):
        if lo <= y <= hi:
            print('  ', y, ' || '.join('%d:%s' % (x, t.encode('ascii', 'replace').decode()) for x, t in sorted(rows[y])))
