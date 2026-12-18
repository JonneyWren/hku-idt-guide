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

// 班次文本:分组头已标明学期,行内只写班次;一个班次可能对应多条上课时段(密集课程的周一至周五、讲座与实验分场等)
function groupText(g) {
  return (g.section ? `班次 ${g.section}` : '不分班次') + g.secs.map(s => {
    const dnt = datesText(s);
    const dn = dnt ? ` · 指定日期 ${dnt}` : '';
    return `<br>&nbsp;&nbsp;· ${dayText(s.day)} ${s.start}-${s.end}${s.venue ? ' · ' + s.venue : ''}${s.instructor ? ' · ' + s.instructor : ''}${dn}`;
  }).join('');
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

// 选课入口:按 (学期, 班次) 归组;每个班次独立勾选,学期头为该学期全选开关
// onlyTerm: 页面当前的学期筛选,命中的学期默认勾选首个班次,其余学期默认不加入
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
  const slotsOf = (g) => g.secs.map(s => toSlot(code, s));
  if (groups.length === 1) {
    commitEnroll(code, slotsOf(groups[0]), onDone);
    return;
  }
  // 多班次:每学期一个全选开关 + 组内每个班次独立勾选,确认时只写入被勾选班次的时段
  const terms = [];
  groups.forEach(g => { if (terms.indexOf(g.term) < 0) terms.push(g.term); });
  const preset = terms.indexOf(Number(onlyTerm)) >= 0 ? Number(onlyTerm) : null;
  const on = {};
  groups.forEach((g, i) => {
    on[i] = groups.findIndex(x => x.term === g.term) === i && (!preset || preset === g.term);
  });
  const checkedOf = (tm) => groups.reduce((a, g, i) => (g.term === tm && on[i] ? a + 1 : a), 0);
  const body = terms.map(tm => {
    const list = groups.map((g, i) => ({ g, i })).filter(x => x.g.term === tm);
    const cnt = checkedOf(tm);
    return `<div style="display:flex;align-items:center;gap:8px;margin:10px 0 0">
        <label style="display:flex;align-items:center;gap:6px;cursor:pointer;font-size:12px;font-weight:600;color:#14312a">
          <input type="checkbox" data-enroll-term="${tm}" ${cnt ? 'checked' : ''} />第 ${tm} 学期
        </label>
        <span style="font-size:10px;color:#8a8f99">勾选要加入的班次,可同时勾多个</span>
      </div>
      <div id="enroll-rows-${tm}" style="opacity:${cnt ? 1 : 0.45}">` + list.map(x =>
      `<label style="display:flex;align-items:flex-start;gap:8px;padding:7px 0;border-bottom:1px solid #f0f1f4;cursor:pointer">
        <input type="checkbox" data-enroll-group="${x.i}" ${on[x.i] ? 'checked' : ''} style="margin-top:2px" />
        <span style="font-size:12px;color:#14312a;line-height:1.5">${groupText(x.g)}</span>
      </label>`
    ).join('') + `</div>`;
  }).join('');
  showModal({
    title: `选择 ${code} 的学期与班次`,
    content: `<div style="max-height:300px;overflow-y:auto">${body}</div>`,
    confirmText: '确定选课',
    cancelText: '取消',
    onConfirm: () => {
      const slots = groups.reduce((a, g, i) => (on[i] ? a.concat(slotsOf(g)) : a), []);
      if (!slots.length) { showToast('请至少勾选一个班次,课表未变动'); return; }
      const inner = selfOverlaps(slots);
      if (!inner.length) { commitEnroll(code, slots, onDone); return; }
      // 同学期同时勾选的班次自身重叠:先确认再写入,避免课表出现自冲突
      showModal({
        title: '所选班次时间重叠',
        content: `<b>${code}</b> 勾选的班次中有同时段的安排:<div style="margin:8px 0">${inner.map(p =>
          `<div style="padding:4px 0;color:#c0392b">· 班次 ${p[0].section || '-'} 与 班次 ${p[1].section || '-'} · ${dayTextNum(p[0].day)} ${minToTime(p[0].startMin)}-${minToTime(p[0].endMin)} 重叠</div>`).join('')}</div>确认后将一并写入课表,周课表上并排显示。`,
        confirmText: '仍要加入',
        cancelText: '返回修改',
        onConfirm: () => commitEnroll(code, slots, onDone)
      });
    }
  });
  const syncTerm = (tm) => {
    const total = groups.filter(g => g.term === tm).length;
    const cnt = checkedOf(tm);
    const box = document.getElementById('enroll-rows-' + tm);
    const head = document.querySelector(`[data-enroll-term="${tm}"]`);
    if (box) box.style.opacity = cnt ? '1' : '0.45';
    if (head) { head.checked = cnt > 0; head.indeterminate = cnt > 0 && cnt < total; }
  };
  // indeterminate 无法用 HTML 属性表达,渲染后补一次状态
  terms.forEach(syncTerm);
  document.querySelectorAll('[data-enroll-group]').forEach(el => {
    el.onchange = () => {
      on[el.dataset.enrollGroup] = el.checked;
      syncTerm(groups[Number(el.dataset.enrollGroup)].term);
    };
  });
  document.querySelectorAll('[data-enroll-term]').forEach(el => {
    el.onchange = () => {
      const tm = Number(el.dataset.enrollTerm);
      groups.forEach((g, i) => { if (g.term === tm) on[i] = el.checked; });
      document.querySelectorAll('[data-enroll-group]').forEach(r => {
        const i = Number(r.dataset.enrollGroup);
        if (groups[i].term === tm) r.checked = el.checked;
      });
      syncTerm(tm);
      if (el) el.indeterminate = false;
    };
  });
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
