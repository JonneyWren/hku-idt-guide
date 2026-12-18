// 2026-12-18 用官方第二学期课表(2026-Sem2-Engg.pdf + 2026-Sem2-CDS.pdf)核对 src/data 现状
// 输入:docs/archival/sem2-engg-rows.json, docs/archival/sem2-cds-rows.json
// 输出:docs/archival/sem2-diff.txt(逐课程判定) + 控制台摘要
import { readFileSync, writeFileSync } from 'node:fs';
import { COURSES } from '../../src/data/courses.js';
import { TIMETABLE } from '../../src/data/timetable.js';

const ENG = JSON.parse(readFileSync('docs/archival/sem2-engg-rows.json', 'utf8'));
const CDS = JSON.parse(readFileSync('docs/archival/sem2-cds-rows.json', 'utf8'));
const byCode = new Map(COURSES.map(c => [c.code, c]));
const out = [];
const say = s => out.push(s);

// 官方两源合并为统一行结构
const official = new Map();
const push = (code, r) => {
  if (!official.has(code)) official.set(code, []);
  official.get(code).push(r);
};
for (const [code, list] of Object.entries(ENG)) {
  for (const r of list) push(code, { section: r.section || '', day: r.day, start: r.start, end: r.end, venue: r.venue, instructor: r.instructor, dates: r.dates || [], title: r.title || '', src: 'Engg p' + r.page });
}
for (const [code, list] of Object.entries(CDS)) {
  for (const r of list) {
    const days = Object.entries(r.days).map(([d, n]) => [Number(d), n]).sort((a, b) => a[0] - b[0]);
    const day = days.length === 1 ? ['', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'][days[0][0]] : '';
    const t = (r.times || [])[0] || [];
    push(code, { section: r.section || '', day, start: to24(t[0]), end: to24(t[1]), venue: r.venue, instructor: r.instructor, dates: r.dates || [], title: r.title, src: 'CDS' });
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

const semHas = c => c && (c.semester === '2' || c.semester === '1&2' || c.semester === 'full');
const cur2 = code => (TIMETABLE[code] || []).filter(s => s.term === 2);
const key = r => `${r.section}|${r.day}|${r.start}-${r.end}|${(r.dates || []).join(',')}`;
const norm = v => String(v || '').replace(/\s+/g, ' ').trim().toLowerCase();

const stat = { newCourse: 0, semFix: 0, added: 0, time: 0, venue: 0, instr: 0, sec: 0, dates: 0, ok: 0, staleRow: 0, noTime: 0, diffCourses: 0 };
say('# 官方第二学期课表 vs 现有数据核对  (生成:2026-12-18)');
say('# 官方条目:' + official.size + ' 门课程 / ' + [...official.values()].reduce((a, v) => a + v.length, 0) + ' 条时段');
say('# 现有 term:2 条目:' + Object.keys(TIMETABLE).filter(c => cur2(c).length).length + ' 门课程 / ' + Object.values(TIMETABLE).reduce((a, l) => a + l.filter(s => s.term === 2).length, 0) + ' 条时段');
say('');

for (const [code, rows] of [...official].sort((a, b) => a[0] < b[0] ? -1 : 1)) {
  const c = byCode.get(code);
  const cur = cur2(code);
  const tags = [];
  if (!c) { tags.push('课程库缺此课'); stat.newCourse++; }
  else if (!semHas(c)) { tags.push(`semester=${c.semester} 未含学期2`); stat.semFix++; }
  if (rows.every(r => !r.start)) tags.push("官方无固定时间"); stat.noTime++;
  if (!cur.length) { if (rows.some(r => r.start)) { tags.push('无 term:2 排课'); stat.added++; } }
  else {
    const used = new Set();
    const pick = (r) => cur.find(s => !used.has(s) && s.day === r.day && (s.section || '') === (r.section || ''))
      || cur.find(s => !used.has(s) && s.day === r.day)
      || cur.find(s => !used.has(s) && (s.section || '') === (r.section || '') && !s.day);
    let flagged = false;
    for (const r of rows.filter(x => x.start)) {
      const m = pick(r);
      if (!m) { tags.push(`  · 官方新增:${r.section || '-'} ${r.day} ${r.start}-${r.end} @${r.venue}${r.dates.length ? ' [' + r.dates.join(',') + ']' : ''}`); stat.added++; flagged = true; continue; }
      used.add(m);
      const parts = [];
      if (m.start !== r.start || m.end !== r.end) { parts.push(`时间 ${m.start}-${m.end} → ${r.start}-${r.end}`); stat.time++; }
      if (norm(m.venue) !== norm(r.venue)) { parts.push(`地点 ${m.venue || '空'} → ${r.venue}`); stat.venue++; }
      if (r.instructor && norm(m.instructor) !== norm(r.instructor)) { parts.push(`教师 ${m.instructor || '空'} → ${r.instructor}`); stat.instr++; }
      if ((m.section || '') !== (r.section || '')) { parts.push(`班次 ${m.section || '空'} → ${r.section || '无'}`); stat.sec++; }
      if (r.dates.length && !(m.dates || []).length && !m.dateNote) { parts.push('指定日期 ' + r.dates.join('/')); stat.dates++; }
      if (parts.length) { tags.push(`  · ${r.day}${r.section ? ' ' + r.section : ''}: ` + parts.join(';')); flagged = true; }
      else stat.ok++;
    }
    const rest = cur.filter(s => !used.has(s) && s.day);
    if (rest.length) { tags.push('  · 现有官方未列:' + rest.map(s => `${s.section || '-'} ${s.day} ${s.start}-${s.end}`).join(', ')); stat.staleRow++; flagged = true; }
    if (!flagged && cur.length !== rows.length) tags.push('  · 条目数不同(现有 ' + cur.length + ' / 官方 ' + rows.length + ')');
  }
  if (tags.length) {
    say(`== ${code}  ${c ? c.title : (rows[0].title || '')}`);
    for (const t of tags) say('   ' + t);
    say('   官方:' + rows.map(r => `${r.section ? r.section + ' ' : ''}${r.day} ${r.start}-${r.end} @${r.venue}${r.instructor ? ' · ' + r.instructor : ''}${r.dates.length ? ' [' + r.dates.join(',') + ']' : ''} (${r.src})`).join(' | '));
    if (cur.length) say('   现有:' + cur.map(s => `${s.section || '-'} ${s.day} ${s.start}-${s.end} @${s.venue}${s.instructor ? ' · ' + s.instructor : ''}${s.dateNote ? ' «' + s.dateNote + '»' : ''}`).join(' | '));
    say('');
  }
}

say('### 现有 term:2 但官方课表无此课');
for (const [code, list] of Object.entries(TIMETABLE)) {
  const rows = list.filter(s => s.term === 2);
  if (!rows.length || official.has(code)) continue;
  stat.staleCourse++;
  const c = byCode.get(code);
  say(`-- ${code} ${c ? c.title : ''} semester=${c ? c.semester : '?'} list=${c ? c.list : '?'}: ${rows.map(s => `${s.section || '-'} ${s.day} ${s.start}-${s.end}@${s.venue}`).join(' | ')}`);
}
say('');
say('### 统计 ' + JSON.stringify(stat));
writeFileSync('docs/archival/sem2-diff.txt', out.join('\n'));
console.log(out.join('\n').split('\n').slice(0, 60).join('\n'));
console.log('...');
console.log('total lines', out.length, JSON.stringify(stat));
