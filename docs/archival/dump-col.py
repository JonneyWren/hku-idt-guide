# 打印指定页 + 指定列的原始行(带坐标),用于核对解析边界
import pymupdf, re, sys
P, page, xlo, xhi = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
d = pymupdf.open(P)
lines = []
for b in d[page - 1].get_text('dict')['blocks']:
    for l in b.get('lines', []):
        t = ''.join(s['text'] for s in l['spans']).strip()
        if t:
            lines.append((round(l['bbox'][0]), round(l['bbox'][1]), t))
lines = [v for v in lines if xlo <= v[0] <= xhi]
lines.sort(key=lambda v: (v[1], v[0]))
for x, y, t in lines:
    print(x, y, t.encode('ascii', 'replace').decode())
