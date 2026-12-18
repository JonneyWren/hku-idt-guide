// 选课与课表联动:选课时自动把官方课表的时间/星期/地点/教师同步到每周课表
import { getCourse } from '../data/courses.js';
import { getSections, dayText, datesText } from '../data/timetable.js';
import { timeToMin, minToTime } from './date.js';
import * as store from './store.js';
import { showModal } from '../components/modal.js';
import { showToast } from '../components/toast.js';

const DAY_IDX = { MON: 1, TUE: 2, WED: 3, THU: 4, FRI: 5, SAT: 6, SUN: 7 };

// 有固定上课时间的班次
function timedSections(code) {
  return getSections(code).filter(s => s.day && s.start && s.end);
}

function toSlot(code, sec) {
  return {
    code,
    term: sec.term,
    section: sec.section,
    day: DAY_IDX[sec.day],
    startMin: timeToMin(sec.start),
    endMin: timeToMin(sec.end),
    location: sec.venue || '',
    instructor: sec.instructor || '',
    dates: sec.dates || null
  };
}

// 与已有课表时段的冲突:同一天时间重叠,且学期兼容(手动添加的时段无 term,视为两学期都占用)
function findClashes(newSlot) {
  return store.getSlots().filter(s =>
    s.day === newSlot.day &&
    !(s.endMin <= newSlot.startMin || s.startMin >= newSlot.endMin) &&
    (!s.term || !newSlot.term || s.term === newSlot.term)
  );
}

// 本次勾选的多个班次之间的重叠:同学期同一天且时间相交
function selfOverlaps(slots) {
  const hits = [];
  slots.forEach((a, i) => slots.slice(i + 1).forEach(b => {
    if (a.term === b.term && a.day === b.day && !(b.endMin <= a.startMin || a.endMin <= b.startMin)) hits.push([a, b]);
  }));
  return hits;
}

function doAdd(code, slots) {
  store.addCourse(code);
  (slots || []).forEach(s => store.addSlot(s));
  const ts = [];
  (slots || []).forEach(s => { if (s.term && ts.indexOf(s.term) < 0) ts.push(s.term); });
  const scope = ts.length === 1 ? (ts[0] === 1 ? '第一学期' : '第二学期') : '';
  showToast(slots && slots.length ? `已选课${scope ? '(' + scope + ')' : ''},时间已同步到课表` : '已加入选课');
}

// 冲突检查 → 确认取代 → 写入;slots 为所选班次在各学期的全部上课时段
function commitEnroll(code, slots, onDone) {
  if (!slots || !slots.length) { doAdd(code, []); onDone && onDone(); return; }
  const isDated = (s) => !!(s.dates && s.dates.length);
  const clashes = [];
  slots.forEach(s => findClashes(s).forEach(c => { if (clashes.indexOf(c) < 0) clashes.push(c); }));
  if (!clashes.length) { doAdd(code, slots); onDone && onDone(); return; }

  const datedNew = slots.every(isDated);
  // 指定日期场次(必修培训等)只在当日占用,永不参与取代;新课自身为指定日期场次时也不移除任何既有安排
  const replaceable = datedNew ? [] : clashes.filter(s => !isDated(s));
  const coexist = clashes.filter(s => replaceable.indexOf(s) < 0);

  const codesOf = (list) => { const a = []; list.forEach(s => { if (a.indexOf(s.code) < 0) a.push(s.code); }); return a; };
  const nameOf = (c) => { const cc = getCourse(c); return cc ? `${c} ${cc.titleZh}` : c; };
  const lineOf = (s) => {
    const tag = s.dates && s.dates.length ? ` <span style="color:#8a6d3b">(仅 ${s.dates.join(' / ')})</span>` : '';
    return `<div style="padding:4px 0;color:#c0392b">· ${s.code} ${dayTextNum(s.day)} ${minToTime(s.startMin)}-${minToTime(s.endMin)}${s.location ? ' @' + s.location : ''}${tag}</div>`;
  };

  // 仅与指定日期活动重叠:两者并存,不移除任何课程
  const datedTip = datedNew
    ? `仅在指定日期上课(${slots.map(s => datesText(s)).filter(Boolean).join('、')})`
    : '为每周上课课程';
  if (!replaceable.length) {
    showModal({
      title: '该时段已有安排',
      content: `<b>${code}</b> ${datedTip},与以下安排的时段重叠:<div style="margin:8px 0">${coexist.map(lineOf).join('')}</div>涉及:<b>${codesOf(coexist).map(nameOf).join('、')}</b><br/>两者可并存,不会互相移除;周课表上并排显示,请留意当日实际安排。`,
      confirmText: '仍要加入',
      cancelText: '取消',
      onConfirm: () => { doAdd(code, slots); onDone && onDone(); },
      onCancel: () => { showToast('已取消,课表未变动'); onDone && onDone(); }
    });
    return;
  }

  // 存在每周硬冲突:确认后取代这些课程;同时段的指定日期活动不被移除,与新课并存
  const rmCodes = codesOf(replaceable);
  const keepNote = coexist.length
    ? `<br/>另有指定日期活动同时段,<b>不会</b>被移除,将与 ${code} 并存:<div style="margin:8px 0">${coexist.map(lineOf).join('')}</div>`
    : '';
  showModal({
    title: '上课时间冲突',
    content: `以下已添加课程与 <b>${code}</b> 时间重叠:<div style="margin:8px 0">${replaceable.map(lineOf).join('')}</div>冲突课程:<b>${rmCodes.map(nameOf).join('、')}</b><br/>确认后将移除上述课程(含选课与课表时段),改为添加 ${code}。${keepNote}`,
    confirmText: '取代旧课程',
    cancelText: '保留原课表',
    onConfirm: () => {
      rmCodes.forEach(c => {
        if (c !== code) store.removeCourse(c);
        store.removeSlotsByCode(c);
      });
      doAdd(code, slots);
      onDone && onDone();
    },
    onCancel: () => { showToast('已取消,课表未变动'); onDone && onDone(); }
  });
}

const WEEK_ZH_NUM = ['', '周一', '周二', '周三', '周四', '周五', '周六', '周日'];
function dayTextNum(day) { return WEEK_ZH_NUM[day] || ''; }

// 选课入口:学期 → 班次 → 上课时段三级勾选,同一班次在不同星期的场次也可单独加入课表
// onlyTerm: 页面当前的学期筛选,命中的学期默认勾选首个班次的所有场次,其余学期默认不加入
export function enrollCourse(code, onDone, onlyTerm) {
  const secs = timedSections(code);
  if (!secs.length) {
    store.addCourse(code);
    showToast('已加入选课(该课程暂无固定上课时间)');
    onDone && onDone();
    return;
  }
  const groups = [];
  secs.forEach(s => {
    const g = groups.find(x => x.term === s.term && (x.section || '') === (s.section || ''));
    if (g) g.secs.push(s);
    else groups.push({ term: s.term, section: s.section || '', secs: [s] });
  });
  // 展平为可勾选的场次:同一班次在不同星期、不同时间的场次各算一条
  const rows = [];
  groups.forEach((g, gi) => g.secs.forEach(s => rows.push({ gi, term: g.term, sec: s })));
  if (rows.length === 1) {
    commitEnroll(code, [toSlot(code, rows[0].sec)], onDone);
    return;
  }
  const terms = [];
  groups.forEach(g => { if (terms.indexOf(g.term) < 0) terms.push(g.term); });
  const preset = terms.indexOf(Number(onlyTerm)) >= 0 ? Number(onlyTerm) : null;
  const on = {};
  rows.forEach((r, i) => {
    on[i] = r.gi === groups.findIndex(g => g.term === r.term) && (!preset || preset === r.term);
  });
  const idxOfGi = (gi) => rows.reduce((a, r, i) => (r.gi === gi ? a.concat(i) : a), []);
  const idxOfTerm = (tm) => rows.reduce((a, r, i) => (r.term === tm ? a.concat(i) : a), []);
  const cntOn = (list) => list.filter(i => on[i]).length;
  const secName = (g) => (g.section ? '班次 ' + g.section : '不分班次');
  const lineOf = (s) => {
    const dnt = datesText(s);
    return `${dayText(s.day)} ${s.start}-${s.end}${s.venue ? ' · ' + s.venue : ''}${s.instructor ? ' · ' + s.instructor : ''}${dnt ? ' · 指定日期 ' + dnt : ''}`;
  };
  const rowBox = (i) => `<label style="display:flex;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid #f0f1f4;cursor:pointer">
        <input type="checkbox" data-enroll-row="${i}" ${on[i] ? 'checked' : ''} style="margin-top:2px" />
        <span style="font-size:12px;color:#14312a;line-height:1.5">${lineOf(rows[i].sec)}</span>
      </label>`;
  const body = terms.map(tm => {
    let html = `<div style="display:flex;align-items:center;gap:8px;margin:10px 0 0">
        <label style="display:flex;align-items:center;gap:6px;cursor:pointer;font-size:12px;font-weight:600;color:#14312a">
          <input type="checkbox" data-enroll-term="${tm}" />第 ${tm} 学期
        </label>
        <span style="font-size:10px;color:#8a8f99">勾选要加入的上课时段,可同时勾多个</span>
      </div>`;
    groups.forEach((g, gi) => {
      if (g.term !== tm) return;
      const list = idxOfGi(gi);
      if (list.length === 1) {
        const i = list[0];
        html += `<div style="padding-left:16px"><label style="display:flex;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid #f0f1f4;cursor:pointer">
          <input type="checkbox" data-enroll-row="${i}" ${on[i] ? 'checked' : ''} style="margin-top:2px" />
          <span style="font-size:12px;color:#14312a;line-height:1.5">${secName(g)}&nbsp;&nbsp;· ${lineOf(g.secs[0])}</span>
        </label></div>`;
        return;
      }
      html += `<div style="padding:6px 0 0 16px"><label style="display:flex;align-items:center;gap:6px;cursor:pointer;font-size:12px;font-weight:600;color:#14312a">
          <input type="checkbox" data-enroll-group="${gi}" />${secName(g)}
        </label></div>
        <div id="enroll-sessions-${gi}" style="padding-left:34px">${list.map(rowBox).join('')}</div>`;
    });
    return html;
  }).join('');
  showModal({
    title: `选择 ${code} 要加入的上课时段`,
    content: `<div style="max-height:300px;overflow-y:auto">${body}</div>`,
    confirmText: '确定选课',
    cancelText: '取消',
    onConfirm: () => {
      const slots = rows.reduce((a, r, i) => (on[i] ? a.concat([toSlot(code, r.sec)]) : a), []);
      if (!slots.length) { showToast('请至少勾选一个上课时段,课表未变动'); return; }
      const inner = selfOverlaps(slots);
      if (!inner.length) { commitEnroll(code, slots, onDone); return; }
      // 勾选的场次之间自身重叠:先确认再写入,避免课表出现自冲突
      const labelOf = (s) => `${s.section ? '班次 ' + s.section : '本班次'} ${dayTextNum(s.day)} ${minToTime(s.startMin)}-${minToTime(s.endMin)}`;
      showModal({
        title: '所选时段重叠',
        content: `<b>${code}</b> 勾选的场次中有重叠:<div style="margin:8px 0">${inner.map(p =>
          `<div style="padding:4px 0;color:#c0392b">· ${labelOf(p[0])} 与 ${labelOf(p[1])} 重叠</div>`).join('')}</div>确认后将一并写入课表,周课表上并排显示。`,
        confirmText: '仍要加入',
        cancelText: '返回修改',
        onConfirm: () => commitEnroll(code, slots, onDone)
      });
    }
  });
  const syncAll = () => {
    document.querySelectorAll('[data-enroll-row]').forEach(el => { el.checked = !!on[el.dataset.enrollRow]; });
    groups.forEach((g, gi) => {
      const list = idxOfGi(gi);
      const cnt = cntOn(list);
      const box = document.getElementById('enroll-sessions-' + gi);
      const head = document.querySelector(`[data-enroll-group="${gi}"]`);
      if (box) box.style.opacity = cnt ? '1' : '0.45';
      if (head) { head.checked = cnt > 0; head.indeterminate = cnt > 0 && cnt < list.length; }
    });
    terms.forEach(tm => {
      const list = idxOfTerm(tm);
      const cnt = cntOn(list);
      const head = document.querySelector(`[data-enroll-term="${tm}"]`);
      if (head) { head.checked = cnt > 0; head.indeterminate = cnt > 0 && cnt < list.length; }
    });
  };
  document.querySelectorAll('[data-enroll-row]').forEach(el => {
    el.onchange = () => { on[el.dataset.enrollRow] = el.checked; syncAll(); };
  });
  document.querySelectorAll('[data-enroll-group]').forEach(el => {
    el.onchange = () => { idxOfGi(Number(el.dataset.enrollGroup)).forEach(i => { on[i] = el.checked; }); syncAll(); };
  });
  document.querySelectorAll('[data-enroll-term]').forEach(el => {
    el.onchange = () => { idxOfTerm(Number(el.dataset.enrollTerm)).forEach(i => { on[i] = el.checked; }); syncAll(); };
  });
  // indeterminate 无法用 HTML 属性表达,渲染后补一次状态
  syncAll();
}

// 退课:同时移除选课与课表中该课程的全部时段
export function unenrollCourse(code, onDone) {
  store.removeCourse(code);
  store.removeSlotsByCode(code);
  showToast('已移出选课,课表时段同步删除');
  onDone && onDone();
}

// 课程卡片上的时间摘要:全部学期 "S1 周四 19:00-21:50 / S2 周一 19:00-21:50",指定学期时只列该学期且省略 S 前缀
export function timeSummary(code, term) {
  const secs = timedSections(code).filter(s => !term || s.term === Number(term));
  if (!secs.length) return '';
  const seen = [];
  secs.forEach(s => {
    const t = (term ? '' : 'S' + s.term + ' ') + dayText(s.day) + ' ' + s.start + '-' + s.end;
    if (seen.indexOf(t) < 0) seen.push(t);
  });
  return seen.slice(0, 3).join(' / ') + (seen.length > 3 ? ' …' : '');
}
