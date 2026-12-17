import { SEMESTERS } from '../data/calendar.js';
import { getCourse } from '../data/courses.js';
import { getSlots } from './store.js';
import { parseDate, minToTime, todayStr, WEEKDAYS_ZH } from './date.js';

function pad2(n) { return String(n).padStart(2, '0'); }

// 课表未公布地点(TBC)时,日历里落到校本部
function locOf(s) { return s.location && s.location !== 'TBC' ? s.location : '香港大学'; }

function toICSDate(d) {
  return `${d.getFullYear()}${pad2(d.getMonth()+1)}${pad2(d.getDate())}T${pad2(d.getHours())}${pad2(d.getMinutes())}00`;
}

export function generateICS() {
  const slots = getSlots();
  if (!slots.length) return null;

  const t = todayStr();
  // 手动添加的时段无 term,按当天所属学期(或其后的第一个学期)取区间
  const fallback = SEMESTERS.find(s => t >= s.start && t <= s.end)
    || SEMESTERS.find(s => s.start > t)
    || SEMESTERS[SEMESTERS.length - 1];
  const semOf = (s) => (s.term === 1 || s.term === 2) ? SEMESTERS[s.term - 1] : fallback;

  let ics = 'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//HKU IDT Guide//EN\r\nCALSCALE:GREGORIAN\r\n';

  slots.forEach(s => {
    // 指定日期场次(非学分必修培训等):按 dates 逐日期生成单次事件,不做每周循环
    if (s.dates && s.dates.length) {
      const dc = getCourse(s.code);
      const dTitle = `${s.code} ${dc ? dc.titleZh : '课程'}${s.section ? ' (' + s.section + ')' : ''}`;
      s.dates.forEach(iso => {
        const p = iso.split('-').map(Number);
        const sd = new Date(p[0], p[1] - 1, p[2], Math.floor(s.startMin / 60), s.startMin % 60);
        const ed = new Date(p[0], p[1] - 1, p[2], Math.floor(s.endMin / 60), s.endMin % 60);
        ics += 'BEGIN:VEVENT\r\n';
        ics += `DTSTART:${toICSDate(sd)}\r\n`;
        ics += `DTEND:${toICSDate(ed)}\r\n`;
        ics += `SUMMARY:${dTitle}\r\n`;
        ics += `LOCATION:${locOf(s)}\r\n`;
        ics += `DESCRIPTION:${iso} 指定日期场次 - HKU IDT Guide\r\n`;
        ics += 'END:VEVENT\r\n';
      });
      return;
    }

    const sem = semOf(s);
    const target = s.day % 7; // JS getDay: 0=Sun
    const d = parseDate(sem.start);

    while (d.getDay() !== target) d.setDate(d.getDate() + 1);

    const startDT = new Date(d.getFullYear(), d.getMonth(), d.getDate(), Math.floor(s.startMin/60), s.startMin%60);
    const endDT = new Date(d.getFullYear(), d.getMonth(), d.getDate(), Math.floor(s.endMin/60), s.endMin%60);
    const semEnd = parseDate(sem.end);
    const untilDT = new Date(semEnd.getFullYear(), semEnd.getMonth(), semEnd.getDate(), 23, 59);

    const c = getCourse(s.code);
    const title = `${s.code} ${c ? c.titleZh : '课程'}`;

    ics += 'BEGIN:VEVENT\r\n';
    ics += `DTSTART:${toICSDate(startDT)}\r\n`;
    ics += `DTEND:${toICSDate(endDT)}\r\n`;
    ics += `RRULE:FREQ=WEEKLY;UNTIL=${toICSDate(untilDT)}\r\n`;
    ics += `SUMMARY:${title}\r\n`;
    ics += `LOCATION:${locOf(s)}\r\n`;
    ics += `DESCRIPTION:${sem.name} - HKU IDT Guide\r\n`;
    ics += 'END:VEVENT\r\n';
  });

  ics += 'END:VCALENDAR\r\n';
  return ics;
}

export function downloadICS() {
  const ics = generateICS();
  if (!ics) return false;
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'hku-idt-timetable.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  return true;
}
