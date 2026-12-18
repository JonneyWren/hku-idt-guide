import { getCourse, semesterText, LIST_META, NO_DESC_TEXT } from '../data/courses.js';
import { getSections, dayText, datesText, sectionLabels } from '../data/timetable.js';
import { SEMESTERS } from '../data/calendar.js';
import { fmtDate } from '../utils/date.js';
import * as store from '../utils/store.js';
import { enrollCourse, unenrollCourse } from '../utils/enroll.js';
import { getQuery, navigate } from '../router.js';
import { showToast } from '../components/toast.js';
import { renderTabbar } from '../components/tabbar.js';

let formRating = 5;
// 工学院 2026-12-17 版第二学期课表未列出的密集课程,时间地点仍取 2026-09-02 版全校课表
const SEM2_PROVISIONAL = ['DASE7154', 'DASE7155', 'DASE7212'];
let formNickname = '';
let formContent = '';

function render(code) {
  const container = document.getElementById('page-container');
  const course = getCourse(code);
  if (!course) {
    showToast('课程不存在');
    setTimeout(() => navigate('/courses'), 800);
    return;
  }

  const reviews = store.getReviews(code).map(r => ({ ...r, dateText: fmtDate(new Date(r.ts)) }));
  const sum = store.getRatingSummary(code);
  const selected = store.isSelected(code);
  // 已加入课表的学期(取自课表时段),用于标出本课程实际选了哪个学期
  const enrolledTerms = store.getSlots().filter(s => s.code === code && s.term)
    .reduce((a, s) => (a.indexOf(s.term) < 0 ? a.concat(s.term) : a), []).sort();
  const semText = semesterText(course.semester);
  const sections = getSections(code);
  const stars = [1, 2, 3, 4, 5];
  const meta = LIST_META[course.list] || {};
  const hasT1 = sections.some(s => s.term === 1);
  const hasT2 = sections.some(s => s.term === 2);
  const termLabel = hasT1 && hasT2 ? '两学期' : hasT2 ? '第二学期' : '第一学期';
  // 按学期分组展示,避免两学期的班次与时间混在同一列表里
  const secGroups = [1, 2].map(t => ({
    term: t,
    sem: SEMESTERS[t - 1],
    labels: sectionLabels(course.code, t),
    rows: sections.filter(s => s.term === t)
  })).filter(g => g.rows.length);

  // Update nav title
  document.querySelector('.nav-title').textContent = course.code;

  container.innerHTML = `
    <style>
      .detail-hero{background:linear-gradient(135deg,#00573f,#0a7a56);border-radius:0 0 16px 16px;padding:20px 16px;color:#fff}
      .hero-tag{display:inline-block;font-size:10px;background:rgba(255,255,255,0.2);border-radius:999px;padding:2px 10px;margin-right:6px;margin-bottom:6px}
      .hero-code{font-size:20px;font-weight:700;margin-top:8px}
      .hero-title-zh{font-size:16px;font-weight:600;margin-top:4px}
      .hero-zh-note{font-size:10px;font-weight:400;opacity:0.75;margin-left:6px}
      .hero-en{font-size:11px;opacity:0.85;margin-top:4px}
      .hero-chips{margin-top:10px;display:flex;flex-wrap:wrap;gap:6px}
      .hero-chip{font-size:11px;background:rgba(255,255,255,0.15);border-radius:999px;padding:3px 12px}
      .hero-btn{margin-top:14px;text-align:center;padding:10px;border-radius:12px;font-size:13px;font-weight:600;cursor:pointer;background:rgba(255,255,255,0.15)}
      .hero-btn.selected{background:#fff;color:#00573f}
      .review{border-bottom:1px solid #f0f1f4;padding:10px 0}
      .review:last-child{border-bottom:none}
      .review-head{display:flex;align-items:center;gap:8px;margin-bottom:4px}
      .review-nick{font-size:13px;font-weight:600;color:#14312a}
      .review-date{font-size:11px;color:#8a8f99;margin-left:auto}
      .review-content{font-size:12px;color:#5b5f66;line-height:1.6}
      .form-row{display:flex;align-items:center;margin-bottom:12px}
      .form-label{font-size:13px;color:#14312a;width:40px;flex-shrink:0}
      .form-input{flex:1;border:1px solid #e8eaee;border-radius:8px;padding:8px 12px;font-size:13px;outline:none}
      .form-textarea{width:100%;border:1px solid #e8eaee;border-radius:8px;padding:10px 12px;font-size:13px;min-height:80px;resize:vertical;outline:none;margin-bottom:12px}
      .sec-item{padding:10px 0;border-bottom:1px solid #f0f1f4}
      .sec-item:last-of-type{border-bottom:none}
      .term-head{display:flex;align-items:center;gap:6px;padding:10px 0 2px;border-bottom:1px solid #e8eaee}
      .term-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
      .term-dot.t1{background:#00573f}
      .term-dot.t2{background:#1a56b8}
      .term-name{font-size:13px;font-weight:600;color:#14312a}
      .term-range{font-size:10px;color:#8a8f99}
      .term-tbc{font-size:10px;color:#b8741a;background:#fdf6e9;border-radius:4px;padding:2px 6px}
      .sec-head{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
      .sec-name{flex-shrink:0;font-size:10px;font-weight:600;border-radius:4px;padding:2px 6px;background:#f2eef8;color:#5b4b86}
      .sec-time{font-size:12px;font-weight:600;color:#14312a}
      .sec-line{font-size:11px;color:#6b7280;line-height:1.6;margin-top:4px;word-break:break-word}
      .sec-date{font-size:11px;color:#b8741a;line-height:1.6;margin-top:4px;word-break:break-word}
      .note-box{background:#fdf6e9;border-radius:8px;padding:10px 12px;margin-top:10px;font-size:11px;color:#8a6d3b;line-height:1.7}
    </style>
    <div class="detail-hero">
      <div>
        ${meta.label ? `<span class="hero-tag">${meta.full || meta.label}</span>` : ''}
        ${course.isNew2026 ? '<span class="hero-tag">26级新增</span>' : ''}
        ${course.movedToB2026 ? '<span class="hero-tag">26级转List B</span>' : ''}
      </div>
      <div class="hero-code">${course.code}</div>
      <div class="hero-title-zh">${course.titleZh}${course.zhOfficial ? '' : '<span class="hero-zh-note">非官方译名</span>'}</div>
      <div class="hero-en">${course.title}</div>
      <div class="hero-chips">
        <span class="hero-chip">${course.list === 'training' ? '非学分必修活动' : course.credits + ' 学分'}</span>
        <span class="hero-chip">${semText}</span>
        ${secGroups.length > 1
          ? secGroups.map(g => (g.labels.length ? `<span class="hero-chip">S${g.term} 班次 ${g.labels.join('/')}</span>` : '')).join('')
          : (course.sections && course.sections.length ? `<span class="hero-chip">班次 ${course.sections.join('/')}</span>` : '')}
        ${course.cef ? '<span class="hero-chip">CEF 可报销</span>' : ''}
        ${sum.count > 0 ? `<span class="hero-chip">★ ${sum.avg}(${sum.count})</span>` : ''}
      </div>
      <div class="hero-btn ${selected ? 'selected' : ''}" id="toggle-select">${selected ? '已加入我的选课 ✓' + (enrolledTerms.length ? '(' + enrolledTerms.map(t => t === 1 ? '第一学期' : '第二学期').join('·') + ')' : '') : '+ 加入我的选课'}</div>
    </div>
    <div style="background:#fff;border-radius:12px;margin:12px 16px 0;padding:14px 16px;font-size:13px;font-weight:700;color:#8a8f99;line-height:1.4;box-shadow:0 2px 8px rgba(0,45,32,0.04)">· 课程信息中标 "TBC" 处为HKU未发布的待定项<br><span style="font-size:15px;font-weight:800;color:#8a8f99">· TBC = To Be Confirmed</span><br>· 如使用过程中发现timetable作出相应更新，烦请用户在群内告知开发人维护处理</div>
    ${sections.length ? `
    <div class="section-title">${course.list === 'training' ? '2026-27 第一学期活动安排(学院公布)' : `2026-27 ${termLabel}开课安排(官方课表)`}</div>
    <div class="card">
      ${secGroups.map(g => `
        <div class="term-head">
          <span class="term-dot ${g.term === 1 ? 't1' : 't2'}"></span>
          <span class="term-name">${g.term === 1 ? '第一学期' : '第二学期'}</span>
          <span class="term-range">${g.sem.start} 至 ${g.sem.end}</span>
          ${g.term === 2 && SEM2_PROVISIONAL.includes(course.code) ? '<span class="term-tbc">工学院课表未列出,取 9.2 版全校课表</span>' : ''}
        </div>
        ${g.rows.map(s => `
        <div class="sec-item">
          <div class="sec-head">
            ${s.section ? `<span class="sec-name">班次 ${s.section}</span>` : ''}
            <span class="sec-time">${s.day ? `${dayText(s.day)} ${s.start}-${s.end}` : '时间待定'}</span>
          </div>
          ${s.venue ? `<div class="sec-line">📍 ${s.venue}</div>` : ''}
          ${s.instructor ? `<div class="sec-line">👤 ${s.instructor}</div>` : ''}
          ${datesText(s) ? `<div class="sec-date">🗓 指定日期:${datesText(s)}</div>` : ''}
        </div>`).join('')}
      `).join('')}
      ${course.note ? `<div class="note-box">${course.note}</div>` : ''}
      <div style="margin-top:8px;font-size:10px;color:#8a8f99">${course.list === 'training' ? '数据取自学院公布的必修培训活动安排,场次日期与地点以学院最新通知为准' : `数据取自官方课表:${[hasT1 ? '第一学期为《MSc(Eng) Class Timetable 2026-27 Sem 1》(2026-08-28 版)' : '', hasT2 ? (SEM2_PROVISIONAL.includes(course.code) ? '第二学期未列入工学院课表,时间地点取 2026-09-02 版全校课表' : '第二学期为工学院与 CDS 学院 2026-12-17 版课表') : ''].filter(Boolean).join('; ')}。教师信息仅供参考且可能调整,以选课系统与开课院系公布为准`}</div>
    </div>` : `
    <div class="section-title">2026-27 开课安排</div>
    <div class="card">
      <div style="font-size:12px;color:#5b5f66;line-height:1.8">${course.semester === '1' ? '官方第一学期课表未列出本课程的固定上课时段,请咨询开课院系。' : course.semester === 'full' ? '本课程为全年项目,无固定上课时段,安排以学院与导师通知为准。' : course.semester === '1&2' ? '官方课表未列出本课程的固定上课时段,请咨询开课院系。' : '官方两学期课表均未列出本课程的固定上课时段,请咨询开课院系。'}</div>
      ${course.note ? `<div class="note-box">${course.note}</div>` : ''}
    </div>`}
    <div class="section-title">课程评价(${sum.count})</div>
    ${reviews.length ? `<div class="card">${reviews.map(r => `
      <div class="review">
        <div class="review-head">
          <span class="review-nick">${r.nickname}</span>
          <span>${stars.map(s => `<span class="star ${r.rating >= s ? 'star-on' : ''}">★</span>`).join('')}</span>
          <span class="review-date">${r.dateText}</span>
        </div>
        <div class="review-content">${r.content}</div>
      </div>
    `).join('')}</div>` : '<div class="card" style="text-align:center;color:#8a8f99;font-size:12px">还没有评价,分享你的上课体验吧</div>'}
    <div class="section-title">写评价(仅保存在本机)</div>
    <div class="card">
      <div class="form-row">
        <span class="form-label">评分</span>
        <span id="rating-stars">${stars.map(s => `<span class="star big ${formRating >= s ? 'star-on' : ''}" data-v="${s}">★</span>`).join('')}</span>
      </div>
      <div class="form-row">
        <span class="form-label">昵称</span>
        <input class="form-input" id="review-nick" placeholder="匿名" value="${formNickname}" maxlength="12" />
      </div>
      <textarea class="form-textarea" id="review-content" placeholder="课程难度、作业量、给分、老师风格、对通勤党友好程度……" maxlength="500">${formContent}</textarea>
      <button class="btn-primary" id="submit-review">发布评价</button>
    </div>
    <div style="height:20px"></div>
    <div style="text-align:center;padding:8px"><span class="btn-plain" id="back-btn">← 返回课程列表</span></div>
    <div style="height:20px"></div>
  `;

  // Events
  document.getElementById('toggle-select').onclick = () => {
    if (store.isSelected(code)) unenrollCourse(code, () => render(code));
    else enrollCourse(code, () => render(code));
  };
  document.getElementById('rating-stars').onclick = (e) => {
    const v = e.target.dataset.v;
    if (v) { formRating = Number(v); render(code); }
  };
  document.getElementById('review-nick').oninput = (e) => { formNickname = e.target.value; };
  document.getElementById('review-content').oninput = (e) => { formContent = e.target.value; };
  document.getElementById('submit-review').onclick = () => {
    const content = formContent.trim();
    if (!content) { showToast('请填写评价内容'); return; }
    const saved = store.addReview(code, { rating: formRating, nickname: formNickname.trim(), content });
    if (!saved) { showToast('保存失败,请重试'); return; }
    showToast('已发布');
    formContent = '';
    render(code);
  };
  document.getElementById('back-btn').onclick = () => navigate('/courses');

  renderTabbar();
  const disc=document.createElement('div');
  disc.innerHTML='    <div style="background:#fafbfc;border-top:1px solid #e8eaee;padding:12px 16px;margin-top:16px;font-size:10px;color:#8a8f99;line-height:1.7;text-align:center">\\n      感谢使用<br>Thank you for using\\n    </div>';
  container.appendChild(disc);
}

export default function courseDetailPage() {
  const { code } = getQuery();
  if (!code) { navigate('/courses'); return; }
  formRating = 5;
  formContent = '';
  render(code);
}
