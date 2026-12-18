# 打印 CDS 第二学期课表每行的 x 坐标,用于确定列边界
import pymupdf, collections, sys
P = sys.argv[1]
d = pymupdf.open(P)
for i, pg in enumerate(d):
    print('===== page', i + 1, '=====')
    rows = collections.defaultdict(list)
    for b in pg.get_text('dict')['blocks']:
        for l in b.get('lines', []):
            t = ''.join(s['text'] for s in l['spans']).strip()
            if t:
                rows[round(l['bbox'][1])].append((round(l['bbox'][0]), t))
    for y in sorted(rows):
        for x, t in sorted(rows[y]):
            print(' ', y, x, t.encode('ascii', 'replace').decode())
