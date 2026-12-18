# 试用 PyMuPDF 的表格识别读取课表网格,判断是否比手写列锚点更可靠
import pymupdf, sys
P = sys.argv[1] if len(sys.argv) > 1 else '2026-Sem2-Engg.pdf'
pages = [int(a) for a in sys.argv[2:]] or [1, 5, 14, 16]
d = pymupdf.open(P)
for pn in pages:
    pg = d[pn - 1]
    tf = pg.find_tables()
    print('===== page', pn, 'tables', len(tf.tables))
    for t in tf.tables:
        print('   bbox', [round(v) for v in t.bbox], 'rows', t.row_count, 'cols', t.col_count)
        data = t.extract()
        for r in data[:6]:
            print('   ', [ (c or '')[:26].replace('\n', ' ') for c in r ])
