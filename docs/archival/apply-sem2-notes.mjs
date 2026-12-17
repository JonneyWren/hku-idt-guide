// 第二学期数据落地的收尾:课程附注限定学期 + 两个数据文件的来源注释
import fs from 'fs';

function read(p) { return { p, s: fs.readFileSync(p, 'utf8').replace(/\r/g, '') }; }
function save(f, s) { fs.writeFileSync(f.p, s.replace(/\n/g, '\r\n'), 'utf8'); }

/* ---------- courses.js ---------- */
const c = read('src/data/courses.js');
let text = c.s;

// 1) 头部数据源说明
text = text.replace(
  "// 数据源 3:2026-Sem1-CDS.pdf(CDS 学院 2026-27 第一学期课表,2026-08-28 版)",
  "// 数据源 3:2026-Sem1-CDS.pdf(CDS 学院 2026-27 第一学期课表,2026-08-28 版)\n" +
  "// 数据源 4:selection2.pdf(2026-27 第二学期在线选课课程清单,共 105 门 / 108 个班次,\n" +
  "//          含代码 / 分类 / 班次 / 学分 / 英文课名,# 为第二学期密集课程)\n" +
  "// 数据源 5:2026-27 class_timetable_20260902.xlsx(2026-09-02 版全校课表)——第二学期上课时间暂以本版本为准");

text = text.replace(
  "// 2026-09-12 按学院公布的培训活动安排补入非学分必修培训 3 条:",
  "// 2026-12-17 按官方第二学期选课清单(selection2.pdf)更新课程库:新增第二学期课程 68 门;\n" +
  "//          两学期清单均列出的 30 门改为 semester: '1&2'(班次取并集);DASE7154 / DASE7155 / DASE7212\n" +
  "//          为第二学期密集课程,semester 改为 '2';删除清单中不存在的 IDAT7223 / IDAT7219,\n" +
  "//          以及「第二学期课表待公布」「第一轮选课已截止」等已失效附注。\n" +
  "// 2026-09-12 按学院公布的培训活动安排补入非学分必修培训 3 条:");

text = text.replace(
  "//   semester: '1' = 第一学期(官方清单课程一律为第一学期) | '2' = 第二学期 | 'full' = 全年",
  "//   semester: '1' = 第一学期 | '2' = 第二学期 | '1&2' = 两学期均开 | 'full' = 全年");

text = text.replace(
  "//   sections: 官方选课清单列出的班次",
  "//   sections: 官方选课清单列出的班次(两学期均开时为两学期班次的并集,班次字母按学期各自编号)");

// 2) 第一学期课表相关的附注限定学期,避免与新增的第二学期场次混淆
const AB = ['DASE7034', 'MECH6034', 'DASE7015', 'DASE7020', 'DASE7140'];
const NB = ['DASE7501', 'DASE7502', 'DASE7503'];
function inBlock(code, fn) {
  const i = text.indexOf(`code: '${code}'`);
  if (i < 0) { console.log('!! 未找到', code); return; }
  const lo = text.lastIndexOf('  {\n', i);
  const hi = text.indexOf('\n  },', i) + 5;
  text = text.slice(0, lo) + fn(text.slice(lo, hi)) + text.slice(hi);
}
AB.forEach(code => inBlock(code, b => b.replace("note: '官方课表列出多个上课时段,与选课清单中的 A/B 两个班次对应;",
  "note: '第一学期官方课表列出多个上课时段,与选课清单中的 A/B 两个班次对应;")));
NB.forEach(code => inBlock(code, b => b.replace("note: '官方课表列出多个上课时段,但未标注班次字母;",
  "note: '第一学期官方课表列出多个上课时段,但未标注班次字母;")));

save(c, text);
console.log('courses.js 注释收尾完成');

/* ---------- timetable.js ---------- */
const t = read('src/data/timetable.js');
let tt = t.s;
tt = tt.replace('// 2026-27 第一学期开课安排', '// 2026-27 两学期开课安排');
tt = tt.replace(
  '//       2026-Sem1-CDS.pdf(CDS 学院 2026-27 第一学期课表,2026-08-28 版,COMP/DASC 跨系选修)',
  '//       2026-Sem1-CDS.pdf(CDS 学院 2026-27 第一学期课表,2026-08-28 版,COMP/DASC 跨系选修)\n' +
  '// 第二学期:2026-27 class_timetable_20260902.xlsx(2026-09-02 版全校课表)\n' +
  '//          第二学期课表时间待定,正式第二学期课表公布前暂以 9.2 版课表更新为准(2026-12-17 录入)');
tt = tt.replace(
  '// term: 1 = 第一学期。第二学期排课待官方第二学期课表公布,本文件暂不收录',
  '// term: 1 = 第一学期,2 = 第二学期(时间地点取自 2026-09-02 版课表,待官方第二学期课表最终确认)');
tt = tt.replace(
  '// dateNote: 官方课表标注的指定上课日期(密集课程 / 分段授课)',
  '// dateNote: 官方课表标注的指定上课日期(密集课程 / 分段授课)');
save(t, tt);
console.log('timetable.js 注释收尾完成');
