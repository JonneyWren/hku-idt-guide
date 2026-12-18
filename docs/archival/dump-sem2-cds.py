# 2026-12-18 解析《2026-Sem2-CDS.pdf》(计算与数据科学学院面向 MSc(Eng) 的第二学期课表, 2 页)
# 输出 docs/archival/sem2-cds-rows.json: { 课程代码: [ {day,start,end,venue,instructor,dateNote,raw} ] }
import pymupdf, re, json, collections, sys

P = sys.argv[1] if len(sys.argv) > 1 else r'C:/Users/Jonney/xwechat_files/wxid_p2b32njq6jxo22_a42a/msg/file/2026-12/2026-Sem2-CDS(2).pdf'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'docs/archival/sem2-cds-rows.json'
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
        parts = [t for _, t in sorted(rows[y])]
        print(y, ' | '.join(parts).encode('ascii', 'replace').decode())
