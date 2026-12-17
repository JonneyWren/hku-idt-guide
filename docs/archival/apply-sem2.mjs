// 2026-27 第二学期数据落地:selection2.pdf(选课清单)+ 2026-09-02 版全校课表(排课)
// 一次性脚本:改写 src/data/courses.js 与 src/data/timetable.js
// 输入:docs/archival/sem2-selection.json(选课清单解析结果)、docs/archival/sem2-timetable-rows.json(课表解析结果)
import fs from 'fs';

const SEL = JSON.parse(fs.readFileSync('docs/archival/sem2-selection.json', 'utf8'));
const ROWS = JSON.parse(fs.readFileSync('docs/archival/sem2-timetable-rows.json', 'utf8'));

// 第二学期新增课程的规范英文课名与中文名(本站翻译)
const TR = {
  CIVL7006: ['Optimization techniques for transportation applications', '交通运输应用优化方法'],
  COMP7503: ['Multimedia technologies', '多媒体技术'],
  COMP7901: ['Legal protection of digital property', '数字财产法律保护'],
  DASE7128: ['Human factors engineering', '人因工程'],
  TDLL6332: ['Digital resources for learning', '数字化学习资源'],
  TDLL6333: ['Mobile and ubiquitous technology in education', '教育中的移动与泛在技术'],
  URBA6002: ['Urban big data analytics', '城市大数据分析'],
  URBA6009: ['Artificial intelligence for future cities', '面向未来城市的人工智能'],
  LATX7515: ['Aeronautical materials and manufacturing', '航空材料与制造'],
  LATX7519: ['Law and governance of the low-altitude economy', '低空经济法律与治理'],
  LATX7524: ['Aviation power system', '航空动力系统'],
  LATX7526: ['Aerial vehicle design by simulation and AI', '基于仿真与 AI 的飞行器设计'],
  MECH7011: ['Applied thermodynamics and power plant technology', '应用热力学与电厂技术'],
  MECH7015: ['Rail accident investigation and derailment', '轨道事故调查与脱轨'],
  MECH7017: ['Robotic Control', '机器人控制'],
  MECH7023: ['Battery technology', '电池技术'],
  MECH7027: ['Material characterization fundamentals', '材料表征基础'],
  MECH7028: ['Sustainable combustion and energy systems', '可持续燃烧与能源系统'],
  MEST7413: ['Semiconductor devices', '半导体器件'],
  MEST7414: ['Advanced micro/nanofabrication', '先进微纳加工'],
  MEST7416: ['Advanced topics in microelectronics technologies A', '微电子技术高级专题 A'],
  MEST7422: ['Semiconductor sensors and detectors', '半导体传感器与探测器'],
  CIVL6003: ['Advanced reinforced concrete structure design', '高级钢筋混凝土结构设计'],
  CIVL6027: ['Foundation engineering', '基础工程'],
  CIVL6063: ['Special topic in structural engineering A', '结构工程专题 A'],
  CIVL6064: ['Special topic in structural engineering B', '结构工程专题 B'],
  CIVL6079: ['Slope engineering', '边坡工程'],
  CIVL6080: ['Fire engineering design of structures', '结构防火工程设计'],
  CIVL6081: ['Recent advances in water and environmental engineering', '水务与环境工程前沿进展'],
  CIVL7015: ['Durability design of concrete structures', '混凝土结构耐久性设计'],
  CIVL7018: ['Data science for civil engineering', '土木工程数据科学'],
  CIVL7020: ['Advanced prestressed concrete', '高级预应力混凝土'],
  CIVL7022: ['Carbon neutral engineering', '碳中和工程'],
  CIVL7025: ['IoT solutions for infrastructure diagnosis and prognosis', '面向基础设施诊断与预测的物联网方案'],
  CIVL7028: ['NEC contract management II', 'NEC 合同管理 II'],
  COMP7308: ['Introduction to unmanned systems', '无人系统导论'],
  COMP7903: ['Digital investigation and forensics', '数字调查与取证'],
  DASE7158: ['Human-computer interaction', '人机交互'],
  DASE7222: ['Decision analytics in global logistics', '全球物流决策分析'],
  DASE7251: ['Fundamentals of law for logistics', '物流法律基础'],
  DASE7337: ['Operational risk management', '运作风险管理'],
  DASE7504: ['Human-robot collaboration', '人机协作'],
  DASE7505: ['Intelligent unmanned systems', '智能无人系统'],
  ELEC7083: ['Distributed systems', '分布式系统'],
  ELEC7085: ['Advanced satellite engineering and new space economy', '先进卫星工程与新兴太空经济'],
  ELEC7088: ['Artificial intelligence computing by edge processor', '边缘处理器 AI 计算'],
  ELEC7089: ['Human-computer interaction for AI/ML applications', '面向 AI/ML 应用的人机交互'],
  ELEC7405: ['Advanced signaling systems for railway', '铁路先进信号系统'],
  ELEC7408: ['Power, control and signalling facilities for high-speed trains', '高速铁路供电、控制与信号设施'],
  ELEC7456: ['Advanced power system operation', '先进电力系统运行'],
  ELEC7466: ['Advanced topics in power system engineering', '电力系统工程高级专题'],
  ELEC7470: ['Advanced optimization and control strategies in modern power systems', '现代电力系统先进优化与控制策略'],
  EMEE6004: ['Energy conservation and management', '能源节约与管理'],
  EMEE6006: ['Renewable energy technology II: Advanced', '可再生能源技术 II:进阶'],
  EMEE6010: ['Electricity quality and energy efficiency', '电能质量与能源效率'],
  EMEE7014: ['Building information modelling for E&M engineers', '面向机电工程师的建筑信息模型'],
  ICES7002: ['Mixed-signal integrated circuit', '混合信号集成电路'],
  ICES7003: ['Computer system architecture', '计算机系统结构'],
  ICES7004: ['Power management integrated circuit', '电源管理集成电路'],
  ICES7005: ['Advanced power electronics technology', '先进电力电子技术'],
  ICES7006: ['Integrated memory device technology', '集成存储器件技术'],
  ICES7010: ['Flexible electronics technology', '柔性电子技术'],
  MEBS6000: ['Utility services', '建筑公用设施服务'],
  MEBS6003: ['Project management', '项目管理'],
  MEBS6016: ['Energy performance of buildings', '建筑能源表现'],
  MEBS7010: ['Vertical transportation and drive', '垂直运输与驱动'],
  MEBS7012: ['Air conditioning and refrigeration', '空调与制冷'],
  MEBS7015: ['Fire science and smoke control', '消防科学与烟气控制']
};

// 官方清单 [Topic: …] 中与课名不同的实际题目
const TOPIC_NOTE = {
  CIVL6063: '2026-27 第二学期专题:面向工程师的应用深度学习(Applied deep learning for engineers)。',
  CIVL6064: '2026-27 第二学期专题:复合材料与技术(Composite structures and technologies)。',
  CIVL6081: '2026-27 第二学期专题:海岸动力学与工程设计(Coastal dynamics and engineering design)。'
};

const DELETE = ['IDAT7223', 'IDAT7219'];
const INTENSIVE = ['DASE7154', 'DASE7155', 'DASE7212'];   // 官方清单以 # 标注的第二学期密集课程
const STALE_SEM2 = '第二学期课程。本次更新的官方文件仅覆盖 2026-27 第一学期,该课程的排课与 List 归属待官方第二学期文件公布后再核对。';
const STALE_ENROL = '官方选课系统(2026-08-27 查询)显示本课程第一轮在线选课已截止(Online enrolment is now closed);第二轮选课时间暂未通知,请时刻关注选课系统。';
const STALE_IDAT7101 = '全年课程。本次更新的官方文件仅覆盖 2026-27 第一学期,其中未列出本课程,排课与学分安排待官方第二学期文件公布后再核对。';

const selBy = {};
SEL.forEach(c => { selBy[c.code] = c; });

function fmtRange(ds) {
  const a = ds[0].split('-').map(Number), b = ds[ds.length - 1].split('-').map(Number);
  return `${a[0]} 年 ${a[1]} 月 ${a[2]} 日至 ${b[1]} 月 ${b[2]} 日`;
}

/* ================= 1. courses.js ================= */
const cPath = 'src/data/courses.js';
let lines = fs.readFileSync(cPath, 'utf8').replace(/\r/g, '').split('\n');

function blockOf(codeLine) {
  let lo = codeLine;
  while (lo >= 0 && lines[lo].trim() !== '{') lo--;
  let hi = codeLine;
  while (hi < lines.length && lines[hi].trim() !== '},') hi++;
  return { lo, hi };
}

const headerLines = [];
for (let i = 0; i < lines.length; i++) if (/^  \/\/ =+ /.test(lines[i])) headerLines.push(i);

const info = {};   // code -> { lo, hi, header, list }
for (let i = 0; i < lines.length; i++) {
  const m = lines[i].match(/^\s+code: '([A-Z]{4}\d{4})'/);
  if (!m) continue;
  const b = blockOf(i);
  let header = -1;
  for (let k = b.lo; k >= 0; k--) if (headerLines.indexOf(k) >= 0) { header = k; break; }
  const txt = lines.slice(b.lo, b.hi + 1).join('\n');
  info[m[1]] = { lo: b.lo, hi: b.hi, header, list: (txt.match(/list: '([A-Za-z]+)'/) || [, '?'])[1] };
}

const ops = [];

Object.keys(info).forEach(code => {
  const g = info[code];
  const s = selBy[code];
  let block = lines.slice(g.lo, g.hi + 1).join('\n');
  const orig = block;

  if (s && INTENSIVE.indexOf(code) < 0 && block.indexOf("semester: '1'") >= 0) {
    block = block.replace(/semester: '1'/, "semester: '1&2'");
  }
  if (s) {
    const cur = (block.match(/sections: \[([^\]]*)\]/) || [, ''])[1]
      .split(',').map(x => x.trim().replace(/'/g, '')).filter(Boolean);
    const union = [...new Set([...cur, ...s.subs])].sort().map(x => `'${x}'`).join(', ');
    block = block.replace(/sections: \[[^\]]*\]/, `sections: [${union}]`);
  }
  [STALE_SEM2, STALE_ENROL, STALE_IDAT7101].forEach(n => {
    if (block.indexOf(n) >= 0) block = block.replace(n, code === 'IDAT7101'
      ? '官方第一学期与第二学期在线选课清单均未列出本课程(第二学期清单的 Dissertation 部分为空),具体安排以学院通知为准。' : '');
  });
  if (INTENSIVE.indexOf(code) >= 0) {
    const ds = (ROWS[code] || []).reduce((a, o) => a.concat(o.dates), []).sort();
    const tail = code === 'DASE7154' ? '成绩与第二学期其他课程一并公布。' : '';
    block = block.replace(/semester: '1'/, "semester: '2'");
    block = block.replace(/note: '[^']*'/,
      `note: '第二学期密集课程(Intensive Course):${fmtRange(ds)}集中授课,官方第二学期选课清单以 # 标注。时间地点取自 2026-09-02 版课表,正式第二学期课表公布后以该课表为准。${tail}'`);
  }
  if (block !== orig) ops.push({ kind: 'replace', lo: g.lo, hi: g.hi, text: block });
});

DELETE.forEach(code => { if (info[code]) ops.push({ kind: 'delete', lo: info[code].lo, hi: info[code].hi }); });

const headerFor = { B: /List B/, XC: /跨课程选修/, XD: /跨系选修/ };
const buckets = {};
SEL.forEach(s => {
  if (info[s.code] || !TR[s.code]) return;
  const header = headerLines.find(h => headerFor[s.section].test(lines[h]));
  const idx = headerLines.indexOf(header);
  const end = idx + 1 < headerLines.length ? headerLines[idx + 1] : lines.length;
  const codes = [];
  for (let i = header + 1; i < end; i++) {
    const m = lines[i].match(/^\s+code: '([A-Z]{4}\d{4})'/);
    if (m) codes.push(m[1]);
  }
  codes.sort();
  const after = codes.filter(c => c < s.code).pop();
  const key = s.section + '|' + (after || 'HEAD');
  (buckets[key] = buckets[key] || { header: header, items: [] }).items.push(s);
});
Object.keys(buckets).forEach(key => {
  const grp = buckets[key];
  const sorted = grp.items.slice().sort((a, b) => a.code < b.code ? -1 : 1);
  const anchor = key.split('|')[1];
  const at = anchor === 'HEAD' ? grp.header + 1 : info[anchor].hi + 1;
  const body = sorted.map(s => {
    const t = TR[s.code];
    return [
      '  {',
      "    code: '" + s.code + "', title: '" + t[0] + "', titleZh: '" + t[1] + "', zhOfficial: false,",
      "    list: '" + s.section + "', credits: " + s.credits + ", semester: '2', sections: [" + s.subs.map(x => "'" + x + "'").join(', ') + "],",
      "    desc: '',",
      "    note: '" + (TOPIC_NOTE[s.code] || '') + "',",
      "    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false",
      '  },'
    ].join('\n');
  });
  ops.push({ kind: 'insert', lo: at, hi: at - 1, text: body.join('\n') });
});

ops.sort((a, b) => b.lo - a.lo || b.hi - a.hi);
ops.forEach(op => {
  if (op.kind === 'delete') {
    let hi = op.hi;
    while (hi + 1 < lines.length && lines[hi + 1].trim() === '') hi++;
    lines.splice(op.lo, hi - op.lo + 1);
  } else if (op.kind === 'replace') {
    lines.splice(op.lo, op.hi - op.lo + 1, ...op.text.split('\n'));
  } else {
    lines.splice(op.lo, 0, ...op.text.split('\n'));
  }
});

let text = lines.join('\n');
const cnt = (l) => (text.match(new RegExp(`list: '${l}', credits`, 'g')) || []).length;
text = text
  .replace(/^  \/\/ =+ List A.*$/m, `  // ============ List A 学科核心课(${cnt('A')} 门) ============`)
  .replace(/^  \/\/ =+ List B.*$/m, `  // ============ List B 学科选修课(${cnt('B')} 门) ============`)
  .replace(/^  \/\/ =+ 跨课程选修.*$/m, `  // ============ 跨课程选修 Cross-curriculum electives(${cnt('XC')} 门) ============`)
  .replace(/^  \/\/ =+ 跨系选修.*$/m, `  // ============ 跨系选修 Cross-departmental electives(${cnt('XD')} 门) ============`);
fs.writeFileSync(cPath, text.replace(/\n/g, '\r\n'), 'utf8');
console.log('courses.js 更新完成:', { A: cnt('A'), B: cnt('B'), XC: cnt('XC'), XD: cnt('XD') });

/* ================= 2. timetable.js ================= */
function teacher(list) {
  return (list || []).map(t => t.split(';').map(n => {
    const p = n.trim().split(',');
    return p.length === 2 ? `${p[1].trim()} ${p[0].trim()}` : n.trim();
  }).join(', ')).join(', ');
}

const tPath = 'src/data/timetable.js';
let tl = fs.readFileSync(tPath, 'utf8').replace(/\r/g, '').split('\n');
const closeIdx = tl.findIndex(l => l === '};');
const keys = {};
for (let i = 0; i < closeIdx; i++) {
  const m = tl[i].match(/^  ([A-Z]{4}\d{4}): \[$/);
  if (!m) continue;
  let hi = i + 1;
  while (tl[hi].trim() !== '],') hi++;
  keys[m[1]] = { lo: i, hi };
}

const tops = [];
Object.keys(ROWS).sort().forEach(code => {
  const rows = ROWS[code].map(o => {
    const sec = [...new Set(o.sections.map(x => x.replace(/^\d/, '')))].join('/');
    const venue = o.venues[0] || 'TBC';
    const head = `    { term: 2, section: '${sec}', day: '${o.day}', start: '${o.start}', end: '${o.end}', venue: '${venue}', instructor: '${teacher(o.teachers)}'`;
    return o.dates.length >= 9 ? head + ", dateNote: '' }" : head + `, dates: [${o.dates.map(d => `'${d}'`).join(', ')}] }`;
  });
  const k = keys[code];
  const intensive = INTENSIVE.indexOf(code) >= 0;
  const keep = k && !intensive ? tl.slice(k.lo + 1, k.hi).filter(l => l.trim()) : [];
  const body = keep.map(l => (l.trimEnd().endsWith(',') ? l : l + ','))
    .concat(rows.map((r, i) => r + (i === rows.length - 1 ? '' : ',')));
  if (k) tops.push({ lo: k.lo, hi: k.hi, lines: [`  ${code}: [`, ...body, '  ],'] });
  else tops.push({ lo: closeIdx, hi: closeIdx - 1, lines: [`  ${code}: [`, ...body, '  ],'] });
});

tops.sort((a, b) => b.lo - a.lo);
tops.forEach(p => tl.splice(p.lo, p.hi - p.lo + 1, ...p.lines));
fs.writeFileSync(tPath, tl.join('\r\n'), 'utf8');
console.log('timetable.js 更新完成,课程数', tops.length);
