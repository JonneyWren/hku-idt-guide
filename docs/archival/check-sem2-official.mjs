// 2026-12-18 逐条比对 src/data/timetable.js 的 term:2 行与官方第二学期课表(2026-Sem2-Engg.pdf + 2026-Sem2-CDS.pdf 解析结果)
// 判定:官方有+库内有+字段一致=一致;字段不同=差异;官方有+库内无=缺失;库内有+官方无(且非保留课程)=多余
// 用法:node docs/archival/check-sem2-official.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { COURSES } from '../../src/data/courses.js';
import { TIMETABLE } from '../../src/data/timetable.js';

const eng = JSON.parse(readFileSync('docs/archival/sem2-engg-rows.json', 'utf8'));
const cds = JSON.parse(readFileSync('docs/archival/sem2-cds-rows.json', 'utf8'));
const sel = JSON.parse(readFileSync('docs/archival/sem2-selection.json', 'utf8'));
const KEEP = ['DASE7154', 'DASE7155', 'DASE7212'];   // 工学院课表未列出, 保留 9.2 版数据
const selCodes = new Set(sel.map(r => r.code));

const official = {};
for (const [code, list] of Object.entries(eng)) {
  official[code] = (official[code] || []).concat(list.map(r => ({
    section: r.section || '', day: r.day, start: r.start, end: r.end,
    venue: (r.venue || '').replace(/\s+/g, ' ').trim(), dates: (r.dates || []).slice().sort().join(',')
  })));
}
for (const [code, list] of Object.entries(cds)) {
  for (const r of list) {
    const day = ['', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'][Number(Object.keys(r.days || {})[0] || 0)];
    const t = (r.times || [])[0] || [];
    official[code] = (official[code] || []).concat({
      section: r.section || '', day, start: to24(t[0]), end: to24(t[1]),
      venue: (r.venue || '').trim(), dates: (r.dates || []).slice().sort().join(',')
    });
  }
}
function to24(v) {
  const m = /^(\d{1,2}):(\d{2})(am|pm)$/i.exec(v || '');
  if (!m) return '';
  let h = +m[1];
  if (/pm/i.test(m[3]) && h !== 12) h += 12;
  if (/am/i.test(m[3]) && h === 12) h = 0;
  return `${String(h).padStart(2, '0')}:${m[2]}`;
}

const same = [], diff = [], missing = [], extra = [], kept = [], covered = [];
for (const [code, orows] of Object.entries(official)) {
  if (!selCodes.has(code)) continue;                       // 不在 IDT 第二学期选课清单
  const rows = (TIMETABLE[code] || []).filter(s => s.term === 2);
  if (!rows.length) { missing.push(`${code} 官方 ${orows.length} 条, 库内 0 条`); continue; }
  orows.forEach(o => {
    const key = r => r.day === o.day && (o.section ? r.section === o.section : true);
    const m = rows.find(r => key(r) && r.start === o.start && r.end === o.end) || rows.find(key)
      || rows.find(r => !o.section && r.day === o.day && r.start === o.start && r.end === o.end);
    if (!m) { diff.push(`${code} 官方 ${o.day}${o.section ? ' ' + o.section : ''} ${o.start}-${o.end} 库内无对应星期`); return; }
    const f = [];
    // 官方「特殊安排周」的指定日期行, 若同星期/时间/地点的每周场次已在库内, 该日期已由每周场次生成, 不再单列
    if (o.dates && !datesKey(m) && m.day === o.day && m.start === o.start && m.end === o.end && norm(m.venue) === norm(o.venue)) {
      covered.push(`${code} ${o.day} ${o.start}-${o.end} 指定日期 ${o.dates} 由每周场次覆盖`);
      return;
    }
    if (o.start && (m.start !== o.start || m.end !== o.end)) f.push(`时间 ${m.start}-${m.end}≠${o.start}-${o.end}`);
    if (o.venue && norm(m.venue) !== norm(o.venue)) f.push(`地点 [${m.venue}]≠[${o.venue}]`);
    if (o.section && m.section !== o.section) f.push(`班次 ${m.section || '空'}≠${o.section}`);
    if (o.dates && datesKey(m) !== o.dates) f.push(`指定日期 ${datesKey(m) || '无'}≠${o.dates}`);
    (f.length ? diff : same).push(`${code} ${o.day}${o.section ? ' ' + o.section : ''} ${o.start || '-' || ''}-${o.end || ''}${f.length ? ' → ' + f.join('; ') : ''}`);
  });
}
for (const [code, rows] of Object.entries(TIMETABLE)) {
  const t2 = rows.filter(r => r.term === 2);
  if (!t2.length) continue;
  if (official[code]) continue;
  if (KEEP.includes(code)) { kept.push(code); continue; }
  if (!selCodes.has(code)) { extra.push(`${code} 库内有 term:2 但不在 IDT 选课清单`); continue; }
  extra.push(`${code} 库内有 term:2 但官方课表未列出`);
}
function norm(v) { return String(v || '').replace(/\s+/g, ' ').replace(/[–—]/g, '-').trim(); }
function datesKey(r) { return (r.dates || []).slice().sort().join(','); }

console.log(`一致 ${same.length} 条 / 差异 ${diff.length} 条 / 缺失课程 ${missing.length} 门 / 多余 ${extra.length} 门 / 每周场次覆盖的指定日期 ${covered.length} 条 / 保留 9.2 版 ${kept.join(',')}`);
console.log('\n== 指定日期由每周场次覆盖 =='); covered.forEach(d => console.log('  ' + d));
console.log('\n== 差异 =='); diff.forEach(d => console.log('  ' + d));
console.log('\n== 缺失 =='); missing.forEach(d => console.log('  ' + d));
console.log('\n== 多余 =='); extra.forEach(d => console.log('  ' + d));
const term1 = Object.entries(TIMETABLE).filter(([, r]) => r.some(s => s.term === 2) === false).length;
const t2courses = Object.values(TIMETABLE).filter(r => r.some(s => s.term === 2)).length;
const lines = [
  `官方第二学期课表比对(${new Date().toISOString().slice(0, 10)})`,
  `解析中间文件:docs/archival/sem2-engg-rows.json / sem2-cds-rows.json;选课清单:docs/archival/sem2-selection.json`,
  `比对对象:src/data/timetable.js 的 term:2 行(${t2courses} 门课程有第二学期场次,${term1} 门仅第一学期)`,
  `一致 ${same.length} 条 / 差异 ${diff.length} 条 / 官方有库内缺 ${missing.length} 门 / 库内 term:2 官方未列 ${extra.length} 门(含保留 9.2 版 ${kept.length} 门) / 指定日期由每周场次覆盖 ${covered.length} 条`,
  `保留 9.2 版全校课表的课程:${kept.join(' / ')}`,
  '',
  '== 指定日期由每周场次覆盖 ==', ...covered.map(d => '  ' + d),
  '', '== 差异 ==', ...diff.map(d => '  ' + d),
  '', '== 官方有、库内缺 ==', ...missing.map(d => '  ' + d),
  '', '== 库内 term:2、官方课表未列出 ==', ...extra.map(d => '  ' + d),
  ''
].join('\n');
writeFileSync('docs/archival/sem2-official-check.txt', lines);
console.log(lines);
