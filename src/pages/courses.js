import { COURSES, DEGREE_RULES, LIST_META, semesterText, isElective } from '../data/courses.js';
import { TIMETABLE, sectionLabels } from '../data/timetable.js';
import * as store from '../utils/store.js';
import { enrollCourse, unenrollCourse, timeSummary } from '../utils/enroll.js';
import { navigate } from '../router.js';
import { renderTabbar } from '../components/tabbar.js';

let keyword = '';
let listFilter = 'all';
let semFilter = 'all';
let creditFilter = null;
let dayFilter = 'all';

const TAG_CLASS = { A: '', B: 'tag-gray', XC: 'tag-xc', XD: 'tag-xd', capstone: 'tag-warn', training: 'tag-training' };
// 分类计数跟随学期筛选,避免「第一学期」视图里出现只开第二学期的课程数
const inSem = (c, term) => !term || c.semester === '1&2' || c.semester === 'full' || c.semester === term;
const countOf = (k, term) => COURSES.filter((c) => c.list === k && inSem(c, term)).length;

const DAYS = [
  { key: 'MON', label: 'Mon.' }, { key: 'TUE', label: 'Tue.' }, { key: 'WED', label: 'Wed.' },
  { key: 'THU', label: 'Thu.' }, { key: 'FRI', label: 'Fri.' }, { key: 'SAT', label: 'Sat.' }, { key: 'SUN', label: 'Sun.' }
];
// 各星期有排课的课程代码集合(星期搜索用),按学期分开,避免第一学期视图命中只在第二学期上课的课程
const dayCodesOf = (term) => DAYS.reduce((m, d) => {
  m[d.key] = COURSES.filter(cc => (TIMETABLE[cc.code] || []).some(s => s.day === d.key && (!term || s.term === Number(term)))).map(cc => cc.code);
  return m;
}, {});
const DAY_CODES = { all: dayCodesOf(null), 1: dayCodesOf(1), 2: dayCodesOf(2) };

const CREDIT_META = {
  'A': 'List A',
  'AB': '学科课(A+B)',
  'XCXD': '外学科选修',
  'all-selected': '课程学分',
  'capstone': '毕业论文'
};

function matchCredit(c) {
  if (creditFilter === 'A') return c.list === 'A';
  if (creditFilter === 'AB') return c.list === 'A' || c.list === 'B';
  if (creditFilter === 'XCXD') return isElective(c.list);
  if (creditFilter === 'capstone') return c.list === 'capstone';
  return true;
}

function toView(c, selection, ratings, term) {
  const rs = ratings[c.code] || [];
  const avg = rs.length ? Math.round((rs.reduce((s, r) => s + (r.rating || 0), 0) / rs.length) * 10) / 10 : 0;
  const labels = term ? sectionLabels(c.code, term) : [];
  return {
    ...c, semText: semesterText(c.semester),
    timeText: timeSummary(c.code, term),
    timeEmpty: c.semester === 'full' ? '🕒 全年项目,无固定上课时段'
      : term === '2' ? '🕒 官方第二学期课表未列出排课'
      : term === '1' ? '🕒 官方第一学期课表未列出排课' : '🕒 官方课表未列出排课',
    secText: labels.length ? labels.join('/') : (term ? '' : (c.sections || []).join('/')),
    ratingAvg: avg, ratingCount: rs.length, selected: selection.indexOf(c.code) >= 0
  };
}

function filteredCourses() {
  const selection = store.getSelection();
  const ratings = store.getAllReviews();
  const term = semFilter === 'all' ? null : semFilter;
  if (creditFilter) {
    return selection
      .map(code => COURSES.find(x => x.code === code))
      .filter(c => c && matchCredit(c))
      .map(c => toView(c, selection, ratings, term));
  }
  const kw = keyword.trim().toLowerCase();
  const base = COURSES.filter(c => {
    if (listFilter !== 'all' && c.list !== listFilter) return false;
    if (term && c.semester !== '1&2' && c.semester !== 'full' && c.semester !== term) return false;
    if (dayFilter !== 'all' && DAY_CODES[term || 'all'][dayFilter].indexOf(c.code) < 0) return false;
    return true;
  });
  if (!kw) return base.map(c => toView(c, selection, ratings, term));
  // 课程代码前缀优先：搜 COMP 只出 COMP 系列；无前缀命中时回退全文（代码/中英文名）检索
  const codeHits = base.filter(c => c.code.toLowerCase().startsWith(kw));
  const hits = codeHits.length ? codeHits : base.filter(c => (c.code + c.title + c.titleZh).toLowerCase().indexOf(kw) >= 0);
  return hits.map(c => toView(c, selection, ratings, term));
}

function courseCard(c) {
  return `
      <div class="card course-card" data-code="${c.code}">
        <div style="display:flex;align-items:center;flex-wrap:wrap">
          <span class="course-code">${c.code}</span>
          <span class="tag ${TAG_CLASS[c.list] || ''}">${(LIST_META[c.list] || {}).label || ''}</span>
          ${c.isNew2026 ? '<span class="tag tag-new">26级新增</span>' : ''}
          ${c.movedToB2026 ? '<span class="tag tag-warn">26级转List B</span>' : ''}
        </div>
        <div class="course-title">${c.titleZh}</div>
        <div class="course-en">${c.title}</div>
        <div class="course-meta">${c.list === 'training' ? '非学分必修活动' : c.credits + ' 学分'} · ${c.semText}${c.secText ? ' · 班次 ' + c.secText : ''}${c.cef ? ' · <span style="color:#b8741a">CEF 可报销</span>' : ''}</div>
        <div class="course-time">${c.timeText ? '🕒 ' + c.timeText : c.timeEmpty}</div>
        <div class="course-foot">
          <div>${c.ratingCount > 0 ? `<span class="star star-on">★</span> <span style="font-size:13px;font-weight:600;color:#f5a623;margin:0 4px">${c.ratingAvg}</span><span style="font-size:11px;color:#8a8f99">(${c.ratingCount} 条评价)</span>` : '<span style="font-size:11px;color:#8a8f99">暂无评价,去抢沙发</span>'}</div>
          <div class="select-btn ${c.selected ? 'selected' : ''}" data-toggle="${c.code}">${c.selected ? '已选 ✓' : '+ 选课'}</div>
        </div>
      </div>`;
}

function bindListEvents() {
  const listEl = document.getElementById('course-list');
  if (!listEl) return;
  listEl.querySelectorAll('[data-toggle]').forEach(el => {
    el.onclick = (e) => {
      e.stopPropagation();
      const code = el.dataset.toggle;
      if (store.isSelected(code)) unenrollCourse(code, render);
      else enrollCourse(code, render, semFilter === 'all' ? null : Number(semFilter));
    };
  });
  listEl.querySelectorAll('.course-card').forEach(el => {
    el.onclick = () => navigate(`/course-detail?code=${el.dataset.code}`);
  });
  const banner = document.getElementById('credit-banner');
  if (banner) banner.onclick = () => { creditFilter = null; render(); };
}

// 局部刷新课程列表,避免整页重建导致搜索框失焦
function renderList() {
  const listEl = document.getElementById('course-list');
  if (!listEl) return;
  const courses = filteredCourses();
  let html = '';
  if (creditFilter) {
    html += `<div class="card" id="credit-banner" style="cursor:pointer;border-left:4px solid #00573f;font-size:12px;color:#14312a">正在查看「${CREDIT_META[creditFilter]}」的已选课程（${courses.length} 门）· 点击收起 ✕</div>`;
  }
  const emptyMsg = creditFilter ? '你还没有选择该类别的课程,去列表中选课后再来看吧' : '没有匹配的课程,换个关键词试试';
  html += courses.length ? courses.map(courseCard).join('') : `<div class="card" style="text-align:center;color:#8a8f99;font-size:12px">${emptyMsg}</div>`;
  listEl.innerHTML = html;
  bindListEvents();
}

function render() {
  const container = document.getElementById('page-container');
  const selection = store.getSelection();

  // Credit calc
  let listA = 0, discipline = 0, elective = 0, total = 0;
  selection.forEach(code => {
    const c = COURSES.find(x => x.code === code);
    if (!c || c.list === 'capstone' || c.list === 'training') return;
    total += c.credits;
    if (c.list === 'A') listA += c.credits;
    if (c.list === 'A' || c.list === 'B') discipline += c.credits;
    if (isElective(c.list)) elective += c.credits;
  });

  const semFilterTerm = semFilter === 'all' ? null : semFilter;
  const listTabs = [
    { key: 'all', label: `全部 ${COURSES.filter(c => inSem(c, semFilterTerm)).length}` },
    { key: 'A', label: `List A 核心 ${countOf('A', semFilterTerm)}` },
    { key: 'B', label: `List B 选修 ${countOf('B', semFilterTerm)}` },
    { key: 'XC', label: `List C ${countOf('XC', semFilterTerm)}` },
    { key: 'XD', label: `List D ${countOf('XD', semFilterTerm)}` },
    { key: 'capstone', label: `毕业论文 ${countOf('capstone', semFilterTerm)}` },
    { key: 'training', label: `必修培训 ${countOf('training', semFilterTerm)}` }
  ];
  const semTabs = [{ key: 'all', label: '全部学期' }, { key: '1', label: '第一学期' }, { key: '2', label: '第二学期' }];
  const rules = DEGREE_RULES;

  container.innerHTML = `
    <style>
      .search-bar{padding:12px 16px 0}
      .search-input{width:100%;background:#fff;border:none;border-radius:999px;padding:10px 16px;font-size:13px;box-shadow:0 2px 8px rgba(0,45,32,0.06);outline:none}
      .filter-row{display:flex;gap:8px;padding:12px 16px 0}
      .fsel{flex:1;min-width:0;background:#fff;border:none;border-radius:10px;padding:8px 6px;font-size:12px;color:#4b5563;box-shadow:0 2px 8px rgba(0,45,32,0.06);outline:none;cursor:pointer}
      .fsel.on{color:#00573f;font-weight:600}
      .course-card{cursor:pointer}
      .course-code{font-size:14px;font-weight:700;color:#00573f;margin-right:8px}
      .course-title{font-size:15px;font-weight:600;color:#1f2430;margin-top:6px}
      .course-en{font-size:11px;color:#8a8f99;margin-top:2px}
      .course-meta{font-size:11px;color:#6b7280;margin-top:8px}
      .course-time{font-size:11px;color:#00573f;margin-top:4px}
      .course-foot{display:flex;align-items:center;justify-content:space-between;margin-top:10px}
      .select-btn{font-size:12px;color:#00573f;background:#eef5f1;border-radius:999px;padding:5px 14px;cursor:pointer}
      .select-btn.selected{background:#00573f;color:#fff}
      .credit-bar{position:fixed;left:0;right:0;bottom:calc(56px + env(safe-area-inset-bottom, 0px));background:#fff;border-top:1px solid #e8eaee;display:flex;align-items:center;padding:10px 16px;z-index:20}
      .credit-info{display:flex;flex:1;justify-content:space-around}
      .cc{text-align:center;cursor:pointer;border-radius:8px;padding:2px 4px;transition:background .15s}
      .cc:active{background:#eef5f1}
      .cc.cc-active{background:#eef5f1;outline:2px solid #00573f}
      .cc-num{font-size:15px;font-weight:700;color:#c0392b}
      .cc-req{font-size:10px;color:#8a8f99}
      .cc.ok .cc-num{color:#00573f}
      .cc.fixed .cc-num{color:#6b7280}
      .cc-label{font-size:10px;color:#8a8f99}
      .credit-action{font-size:13px;color:#00573f;font-weight:600;padding:8px 0 8px 12px;cursor:pointer}
    </style>
    <div class="search-bar"><input class="search-input" id="course-search" placeholder="搜索课程代码 / 中英文名称" value="${keyword}" /></div>
    <div class="filter-row">
      <select class="fsel ${listFilter !== 'all' ? 'on' : ''}" data-list>${listTabs.map(t => `<option value="${t.key}" ${listFilter === t.key ? 'selected' : ''}>${t.label}</option>`).join('')}</select>
      <select class="fsel ${semFilter !== 'all' ? 'on' : ''}" data-sem>${semTabs.map(t => `<option value="${t.key}" ${semFilter === t.key ? 'selected' : ''}>${t.label}</option>`).join('')}</select>
      <select class="fsel ${dayFilter !== 'all' ? 'on' : ''}" data-day><option value="all" ${dayFilter === 'all' ? 'selected' : ''}>全部星期</option>${DAYS.map(d => `<option value="${d.key}" ${dayFilter === d.key ? 'selected' : ''}>${d.label} ${DAY_CODES[semFilter][d.key].length}</option>`).join('')}</select>
    </div>
    <div id="course-list"></div>
    ${selection.length ? `
      <div class="credit-bar">
        <div class="credit-info">
          <div class="cc ${listA >= rules.listAMin ? 'ok' : ''} ${creditFilter === 'A' ? 'cc-active' : ''}" data-credit="A" title="点击查看已选 List A 课程"><span class="cc-num">${listA}</span><span class="cc-req">/${rules.listAMin}</span><div class="cc-label">List A</div></div>
          <div class="cc ${discipline >= rules.disciplineMin ? 'ok' : ''} ${creditFilter === 'AB' ? 'cc-active' : ''}" data-credit="AB" title="点击查看已选学科课"><span class="cc-num">${discipline}</span><span class="cc-req">/${rules.disciplineMin}</span><div class="cc-label">学科课</div></div>
          <div class="cc ${elective <= rules.electiveMax ? 'ok' : ''} ${creditFilter === 'XCXD' ? 'cc-active' : ''}" data-credit="XCXD" title="点击查看已选外学科选修课"><span class="cc-num">${elective}</span><span class="cc-req">/${rules.electiveMax}</span><div class="cc-label">外学科选修</div></div>
          <div class="cc ${total >= rules.courseCredits ? 'ok' : ''} ${creditFilter === 'all-selected' ? 'cc-active' : ''}" data-credit="all-selected" title="点击查看全部已选课程"><span class="cc-num">${total}</span><span class="cc-req">/${rules.courseCredits}</span><div class="cc-label">课程学分</div></div>
          <div class="cc fixed ${creditFilter === 'capstone' ? 'cc-active' : ''}" data-credit="capstone" title="点击查看已选毕业论文"><span class="cc-num">+${rules.dissertation}</span><div class="cc-label">毕业论文</div></div>
        </div>
        <div class="credit-action" id="go-schedule">排课表 ›</div>
      </div>
      <div style="height:60px"></div>
    ` : ''}
  `;

  // Events
  document.getElementById('course-search').oninput = (e) => { keyword = e.target.value; renderList(); };
  container.querySelectorAll('.fsel').forEach(el => {
    el.onchange = () => {
      if (el.hasAttribute('data-list')) listFilter = el.value;
      if (el.hasAttribute('data-sem')) semFilter = el.value;
      if (el.hasAttribute('data-day')) dayFilter = el.value;
      creditFilter = null;
      render();
    };
  });
  container.querySelectorAll('[data-credit]').forEach(el => {
    el.onclick = () => {
      const k = el.dataset.credit;
      creditFilter = creditFilter === k ? null : k;
      if (creditFilter) window.scrollTo(0, 0);
      render();
    };
  });
  const goSched = document.getElementById('go-schedule');
  if (goSched) goSched.onclick = () => navigate('/schedule');

  renderList();
  renderTabbar();
  const disc = document.createElement('div');
  disc.innerHTML = '<div style="background:#fafbfc;border-top:1px solid #e8eaee;padding:12px 16px;margin-top:16px;font-size:10px;color:#8a8f99;line-height:1.7;text-align:center">感谢使用<br>Thank you for using</div>';
  container.appendChild(disc);
}

export default function coursesPage() {
  render();
}
