// 2026-12-18 用官方第二学期课表(工学院 2026-Sem2-Engg.pdf + CDS 2026-Sem2-CDS.pdf)改写 src/data/timetable.js 的 term:2 行
// 规则:term:1 行原样保留;IDT 第二学期选课清单内的课程按官方行重建(时间/地点/教师/班次/指定日期);
//      官方课表未列出的课程(DASE7154/7155/7212 密集课程)保留 2026-09-02 版数据;非 IDT 清单课程不入库。
// 用法:node docs/archival/apply-sem2-official.mjs [--write]
import { readFileSync, writeFileSync } from 'node:fs';
import { COURSES } from '../../src/data/courses.js';
import { TIMETABLE } from '../../src/data/timetable.js';

const WRITE = process.argv.includes('--write');
const FILE = 'src/data/timetable.js';
const eng = JSON.parse(readFileSync('docs/archival/sem2-engg-rows.json', 'utf8'));
const cds = JSON.parse(readFileSync('docs/archival/sem2-cds-rows.json', 'utf8'));
const sel2 = JSON.parse(readFileSync('docs/archival/sem2-selection.json', 'utf8'));
const DAY_ORDER = { MON: 1, TUE: 2, WED: 3, THU: 4, FRI: 5, SAT: 6, SUN: 7 };

const official = {};
for (const [code, list] of Object.entries(eng)) {
  official[code] = (official[code] || []).concat(list.map(r => ({
    section: r.section || '', day: r.day, start: r.start, end: r.end, venue: r.venue || '',
    instructor: r.instructor || '', dates: r.dates || [], dateNote: r.dateNote || '', title: r.title || '', src: 'Engg'
  })));
}
for (const [code, list] of Object.entries(cds)) {
  for (const r of list) {
    const days = Object.keys(r.days || {});
    const t = (r.times || [])[0] || [];
    official[code] = (official[code] || []).concat(days.map(day => ({
      section: r.section || '', day: ['', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'][Number(day)],
      start: to24(t[0]), end: to24(t[1]), venue: r.venue || '', instructor: r.instructor || '',
      dates: r.dates || [], dateNote: '', title: r.title || '', src: 'CDS'
    })));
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

// 工学院课表的「特殊安排周」会同时给出每周场次与该周日期:同一星期+时间+地点的指定日期行与每周行重复, 去掉重复行
function dedupeDated(rows) {
  const weekly = rows.filter(r => !(r.dates || []).length);
  return rows.filter(r => {
    if (!(r.dates || []).length) return true;
    const same = weekly.find(w => w.day === r.day && w.start === r.start && w.end === r.end && w.venue === r.venue);
    if (!same) return true;
    const idx = ['', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].indexOf(r.day);
    const left = r.dates.filter(iso => (new Date(iso).getDay() === 0 ? 7 : new Date(iso).getDay()) !== idx);
    if (left.length) { r.dates = left; return true; }
    return false;
  });
}

const lib = new Map(COURSES.map(c => [c.code, c]));
const inSem2 = c => c && (c.semester === '2' || c.semester === '1&2' || c.semester === 'full') && c.list !== 'training' && c.list !== 'capstone';
// 选课清单里 section 字段是清单分类(A/B/XC/XD), 班次字母在 subs
const selSections = {};
sel2.forEach(r => {
  selSections[r.code] = selSections[r.code] || new Set();
  (r.subs || []).forEach(s => s && selSections[r.code].add(s));
});

// 生成新的 term:2 行
const next = {};
const skipped = [];
const ambiguous = [];
for (const [code, rows] of Object.entries(official)) {
  const c = lib.get(code);
  if (!inSem2(c)) { skipped.push(code + (c ? ` (semester=${c.semester},list=${c.list})` : ' (不在课程库)')); continue; }
  const timed = rows.filter(r => r.start && r.end && r.day).sort((a, b) => DAY_ORDER[a.day] - DAY_ORDER[b.day] || a.start.localeCompare(b.start));
  if (!timed.length) { skipped.push(code + ' (官方无固定时间)'); continue; }
  const cur2 = (TIMETABLE[code] || []).filter(s => s.term === 2);
  const curSec = [...new Set(cur2.map(s => s.section || '').filter(Boolean))];
  const selOne = (selSections[code] || new Set()).size === 1 ? [...selSections[code]][0] : '';
  const unlabeled = !timed.some(r => r.section);
  const fallback = curSec.length === 1 ? curSec[0] : selOne;
  if (curSec.length > 1 && unlabeled) ambiguous.push(`${code} 现有班次 ${curSec.join('/')} → 官方课表未标班次,${selOne ? ' 取选课清单 ' + selOne : ' 清单亦多班, 留空'}`);
  next[code] = dedupeDated(timed).map(r => ({
    term: 2,
    section: r.section || fallback,
    day: r.day, start: r.start, end: r.end,
    venue: r.venue || '',
    instructor: r.instructor || (curSec.length ? (cur2.find(s => s.day === r.day) || {}).instructor || '' : ''),
    dates: r.dates,
    dateNote: r.dates.length ? '' : r.dateNote
  }));
}

const q = s => `'${String(s == null ? '' : s).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
function rowText(r) {
  const parts = [`term: 2`, `section: ${q(r.section)}`, `day: ${q(r.day)}`, `start: ${q(r.start)}`, `end: ${q(r.end)}`, `venue: ${q(r.venue)}`, `instructor: ${q(r.instructor)}`];
  if (r.dates && r.dates.length) parts.push(`dates: [${r.dates.map(q).join(', ')}]`);
  else parts.push(`dateNote: ${q(r.dateNote)}`);
  return '    { ' + parts.join(', ') + ' }';
}

let src = readFileSync(FILE, 'utf8');
const EOL = src.indexOf('\r\n') >= 0 ? '\r\n' : '\n';
src = src.replace(/\r\n/g, '\n');
const lines = src.split('\n');
const changed = [];
let inserted = 0;

// 逐课程块替换 term:2 行
for (const code of Object.keys(next)) {
  const start = lines.findIndex(l => new RegExp('^  ' + code + ': \\[').test(l));
  if (start < 0) continue;
  let end = start;
  while (lines[end].indexOf('  ],') < 0 && !/^\s+\];?$/.test(lines[end])) end++;
  const block = lines.slice(start + 1, end).filter(l => l.trim());
  // 原块内每行去掉结尾逗号, 重建时统一补(除最后一行)
  const keep = block.filter(l => /term: 1/.test(l)).map(l => l.replace(/,\s*$/, ''));
  const add = next[code].map(rowText);
  const all = keep.concat(add);
  const rebuilt = [lines[start]].concat(all.map((l, i) => (i === all.length - 1 ? l : l + ',')), [lines[end]]);
  const before = lines.slice(start, end + 1).join('\n');
  const after = rebuilt.join('\n');
  if (before !== after) { lines.splice(start, end - start + 1, ...rebuilt); changed.push(code); }
}

// 官方新增课程:插在同系最后一个块之后
for (const code of Object.keys(next)) {
  if (Object.keys(TIMETABLE).includes(code)) continue;
  const prefix = code.slice(0, 4);
  let last = -1;
  lines.forEach((l, i) => { if (new RegExp('^  ' + prefix).test(l)) last = i; });
  if (last < 0) { skipped.push(code + ' (无同系锚点,未插入)'); continue; }
  let end = last;
  while (end < lines.length && lines[end].indexOf('],') < 0) end++;
  lines.splice(end + 1, 0, `  ${code}: [`, ...next[code].map(rowText).map((l, i, a) => (i === a.length - 1 ? l : l + ',')), '  ],');
  inserted++;
  changed.push(code + '+');
}

// 头部注释:第二学期来源改为正式课表
src = lines.join('\n');
const hdr = [
  '// 2026-27 两学期开课安排',
  '// 来源:2026-Sem1-Engg.pdf(香港大学工程学院 2026-27 第一学期全院课表,2026-08-28 版)',
  '//       2026-Sem1-CDS.pdf(CDS 学院 2026-27 第一学期课表,2026-08-28 版,COMP/DASC 跨系选修)',
  '// 第二学期:2026-Sem2-Engg.pdf(工学院 2026-27 第二学期全院课表,2026-12-17 发布)',
  '//          2026-Sem2-CDS.pdf(CDS 学院 2026-27 第二学期课表,2026-12 发布)',
  '//          工学院课表未列出的密集课程(DASE7154/DASE7155/DASE7212)仍取 2026-09-02 版全校课表(2026-12-18 更新)',
].join('\n');
src = src.replace(/^\/\/ 2026-27 两学期开课安排[\s\S]*?正式第二学期课表公布前暂以 9\.2 版课表更新为准\(2026-12-17 录入\)\n/, hdr + '\n');
src = src.replace('// term: 1 = 第一学期,2 = 第二学期(时间地点取自 2026-09-02 版课表,待官方第二学期课表最终确认)',
  '// term: 1 = 第一学期,2 = 第二学期(时间地点取自 2026-12 公布的官方第二学期课表)');

if (WRITE) writeFileSync(FILE, EOL === '\r\n' ? src.replace(/\n/g, '\r\n') : src);
console.log('官方条目课程数', Object.keys(official).length, '入库改写', changed.length, '新增块', inserted);
console.log('改写清单:', changed.join(' '));
console.log('跳过(非 IDT 第二学期清单):', skipped.length);
console.log(skipped.join('\n'));
console.log('头注释替换:', /^\/\/ 第二学期:2026-Sem2-Engg\.pdf/m.test(src), /2026-12 公布的官方第二学期课表/.test(src));
console.log('班次字母需人工确认 (' + ambiguous.length + '):');
ambiguous.forEach(a => console.log('  ' + a));
