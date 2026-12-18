// 2026-12-18 校验 src/data/timetable.js 全部行:term/星期/时间格式、同一课程重复行、指定地点日期与学期区间
// 密集课程(DASE7154/7155/7212)与 COMP7901 的 1 月上旬场次早于第二学期开学日(2027-01-18), 属官方课表原样, 只列示不判错
// 用法:node docs/archival/check-timetable-shape.mjs
import { COURSES } from '../../src/data/courses.js';
import { TIMETABLE } from '../../src/data/timetable.js';
import { SEMESTERS } from '../../src/data/calendar.js';

const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const bad = [], dup = [], outRange = [], noVenue = [], noInstr = [], noCode = [];
for (const [code, rows] of Object.entries(TIMETABLE)) {
  if (!COURSES.some(c => c.code === code)) noCode.push(code);
  const seen = new Set();
  for (const r of rows) {
    if (r.term !== 1 && r.term !== 2) bad.push(`${code} term=${r.term}`);
    if (!DAYS.includes(r.day)) bad.push(`${code} day=${r.day}`);
    if (!TIME.test(r.start || '') || !TIME.test(r.end || '')) bad.push(`${code} 时间格式 ${r.start}-${r.end}`);
    else if (r.start >= r.end) bad.push(`${code} 起止倒置 ${r.start}-${r.end}`);
    (r.dates || []).forEach(d => { if (!ISO.test(d)) bad.push(`${code} 日期格式 ${d}`); });
    const k = [r.term, r.section, r.day, r.start, r.end, (r.dates || []).join(',')].join('|');
    if (seen.has(k)) dup.push(`${code} ${k}`);
    seen.add(k);
    const sem = SEMESTERS[r.term - 1];
    (r.dates || []).forEach(d => { if (d < sem.start || d > sem.end) outRange.push(`${code} ${d} 不在 ${sem.name}(${sem.start}~${sem.end})`); });
    if (r.term === 2 && !r.venue) noVenue.push(code);
    if (r.term === 2 && !r.instructor) noInstr.push(code);
  }
}
console.log('课程库', COURSES.length, '门 / 排课表', Object.keys(TIMETABLE).length, '门');
console.log('排课表有、课程库无:', noCode.join(' ') || '无');
console.log('字段非法:', bad.length ? bad.join(' | ') : '无');
console.log('重复行:', dup.length ? dup.join(' | ') : '无');
console.log('指定日期落在学期区间外:', outRange.length || 0, '条');
console.log('  ' + [...new Set(outRange.map(s => s.split(' ')[0]))].join(' '));
console.log('第二学期缺地点:', [...new Set(noVenue)].join(' ') || '无');
console.log('第二学期缺教师:', [...new Set(noInstr)].join(' ') || '无');
