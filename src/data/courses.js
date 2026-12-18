// 课程数据 —— 完全以香港大学工程学院官方文件为准
// 数据源 1:MSc(Eng) & MSc, Faculty of Engineering, HKU.pdf
//          (2026-27 第一学期在线选课课程清单,共 109 门,含代码 / 分类 / 班次 / 学分 / 英文课名)
// 数据源 2:2026-Sem1-Engg.pdf(2026-27 第一学期工学院全院课表,2026-08-28 版)
// 数据源 3:2026-Sem1-CDS.pdf(CDS 学院 2026-27 第一学期课表,2026-08-28 版)
// 数据源 4:selection2.pdf(2026-27 第二学期在线选课课程清单,共 105 门 / 108 个班次,
//          含代码 / 分类 / 班次 / 学分 / 英文课名,# 为第二学期密集课程)
// 数据源 5:2026-Sem2-Engg.pdf(工学院 2026-27 第二学期全院课表,2026-12-17 版)
// 数据源 6:2026-Sem2-CDS.pdf(CDS 学院 2026-27 第二学期课表,2026-12-17 版)
// 数据源 7:2026-27 class_timetable_20260902.xlsx(2026-09-02 版全校课表)——仅用于正式课表未列出的密集课程
// 生成时间:2026-08-04;2026-08-27 按官方选课系统快照补入跨系选修 4 门:
//          COMP7309 / COMP7507 / COMP7508 / COMP7104(均为第一学期 A 班,6 学分)
// 2026-08-28 按 CDS 学院课表补入 IDT 专属 List B (Discipline Elective) 课程 4 门:
//          COMP7103 / COMP7506 / COMP7802 / COMP7906(均为第一学期 A 班,6 学分,名额需 CDS 审批)
// 2026-09-12 按学院公布的培训活动安排补入非学分必修培训 3 条:
//          ENGWSHOP 英语工作坊(6 个组别) / LABSAFE-L 实验室安全培训讲座(15 场) / LABSAFE-E 实验室安全培训考试(5 场)
// 2026-12-17 按官方第二学期选课清单(selection2.pdf)更新课程库:新增第二学期课程 68 门;
//          两学期清单均列出的 30 门改为 semester: '1&2'(班次取并集);DASE7154 / DASE7155 / DASE7212
//          为第二学期密集课程,semester 改为 '2';删除清单中不存在的 IDAT7223 / IDAT7219,
//          以及「第二学期课表待公布」「第一轮选课已截止」等已失效附注。
// 2026-12-18 按官方第二学期课表(数据源 5 / 6)重建 timetable.js 的 term:2 行:补齐上课时间与地点,
//          修正 9.2 版课表的差异,并按课表 Remarks 补入 CDS 课程各自的加退选时段;
//          DASE7154 / DASE7155 / DASE7212 未列入工学院课表,时间地点仍取 2026-09-02 版全校课表。
//
// 字段说明:
//   list: 'A' = List A 学科核心课, 'B' = List B 学科选修课,
//         'XC' = List C 跨课程选修 (Cross-curriculum electives),
//         'XD' = List D 跨系选修 (Cross-departmental electives), 'capstone' = 毕业论文 / 毕业项目,
//         'training' = 必修培训活动(非学分,不计入 72 学分要求)
//   semester: '1' = 第一学期 | '2' = 第二学期 | '1&2' = 两学期均开 | 'full' = 全年
//   sections: 官方选课清单列出的班次(两学期均开时为两学期班次的并集,班次字母按学期各自编号)
//   zhOfficial: false = 中文名为本站翻译(非官方译名)
//   desc: 空字符串表示官方文件未提供中文简介
//   note: 官方文件中需要特别说明的附注
//   cef / isNew2026 / movedToB2026: 沿用站内既有标注(官方 PDF 未提供该信息)

export const LIST_META = {
  A: { label: 'List A 核心', full: 'List A 学科核心课', color: '#00573f' },
  B: { label: 'List B 选修', full: 'List B 学科选修课', color: '#31597f' },
  XC: { label: 'List C', full: 'List C 跨课程选修 (Cross-curriculum electives)', color: '#6b5b95' },
  XD: { label: 'List D', full: 'List D 跨系选修 (Cross-departmental electives)', color: '#8a6d3b' },
  capstone: { label: '毕业论文', full: '毕业论文 / 毕业项目', color: '#9c4f4f' },
  training: { label: '必修培训', full: '必修培训活动 (非学分)', color: '#b8741a' }
};

export const NO_DESC_TEXT = '本课程暂无官方中文简介,请查阅开课院系公布的课程大纲。';

export const COURSES = [
  // ============ List A 学科核心课(9 门) ============
  {
    code: 'IDAT7211', title: 'Innovation and R & D principle', titleZh: '创新与研发原理', zhOfficial: true,
    list: 'A', credits: 6, semester: '1&2', sections: ['A'],
    desc: '聚焦创新设计原理与基础技术:技术发明史与现代生活、设计流程与创意思维、设计简报与规格制定、物联网(IoT)概念。培养产品设计中的创造性、分析性与批判性思维,并运用建模工具进行表达沟通。',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'IDAT7212', title: 'Mechatronic systems engineering', titleZh: '机电一体化系统工程', zhOfficial: true,
    list: 'A', credits: 6, semester: '1&2', sections: ['A'],
    desc: '融合机械、电子与软件工程:基于模型的机电系统设计、多域建模与仿真、鲁棒控制方法、性能分析评估、系统诊断与维护、IoT 应用。学生需通过迷你项目开发具体的机电一体化产品。',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'IDAT7213', title: 'UAV design, navigation and control', titleZh: '无人机设计、导航与控制', zhOfficial: true,
    list: 'A', credits: 6, semester: '1&2', sections: ['A', 'B'],
    desc: '探索小型无人机关键技术:传感器标定、GPS/IMU 导航、视觉-惯性导航、激光雷达导航、非线性动态逆与最优控制,并在真实无人机平台上开展前沿导航控制实验。',
    note: '',
    prereq: '良好的 MATLAB、C/C++ 编程能力与动手实践经验', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'IDAT7215', title: 'Computer programming for product development and applications', titleZh: '产品开发计算机编程与应用', zhOfficial: true,
    list: 'A', credits: 6, semester: '1', sections: ['A'],
    desc: '面向产品开发的实用编程技能:基础编程技术及其在软件控制、Web 应用与 IoT 中的应用;另涵盖 Excel 编程,释放其在数据挖掘与数据库集成等日常场景中的能力。',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'IDAT7222', title: 'Advanced CADCAM and AI driven manufacturing systems', titleZh: '先进 CADCAM 与 AI 驱动制造系统', zhOfficial: true,
    list: 'A', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: true, movedToB2026: false
  },
  {
    code: 'IDAT7224', title: 'Deep learning in engineering technology', titleZh: '工程技术中的深度学习', zhOfficial: true,
    list: 'A', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: true, movedToB2026: false
  },
  {
    code: 'IDAT7214', title: 'Advanced Technologies and Materials for Product Development', titleZh: '产品开发先进技术与材料', zhOfficial: true,
    list: 'A', credits: 6, semester: '2', sections: ['A'],
    desc: '面向产品开发的先进制造技术与新型材料:先进成形与增材制造工艺、功能材料选型与性能评估,并结合产品案例讨论工艺-材料-成本的协同决策。',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'IDAT7221', title: 'Data Analytics and Artificial Intelligence for Design Engineering and Business', titleZh: '设计工程与商业的数据分析与人工智能', zhOfficial: true,
    list: 'A', credits: 6, semester: '2', sections: ['A'],
    desc: '涵盖 AI 与机器学习、价值工程与产品成本、产品分析与项目管理:项目管理作为战略工具的核心要素与实务方法论,并运用数据分析概念解读定量数据、支撑设计决策。',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'IDAT7225', title: 'Fundamentals of AI for Object Detection and Classification', titleZh: '目标检测与分类的人工智能基础', zhOfficial: true,
    list: 'A', credits: 6, semester: '2', sections: ['A'],
    desc: '面向目标检测与分类的人工智能基础:图像特征与卷积网络、检测与分类主流模型、数据集构建与评价指标,并结合工程场景实践。',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: true, movedToB2026: false
  },

  // ============ List B 学科选修课(31 门) ============
  {
    code: 'CIVL6054', title: 'Engineering for transport systems', titleZh: '运输系统工程', zhOfficial: true,
    list: 'B', credits: 6, semester: '1', sections: ['A'],
    desc: '运输系统的工程视角:交通基础设施发展、运输方式选型、固定轨道系统、运输领域技术应用。',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'CIVL6061', title: 'Special topic in environmental engineering A', titleZh: '环境工程专题 A', zhOfficial: true,
    list: 'B', credits: 6, semester: '1', sections: ['A'],
    desc: '提供环境工程热点方向的深入学习机会,具体题目于开课学期初公布。',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'CIVL7006', title: 'Optimization techniques for transportation applications', titleZh: '交通运输应用优化方法', zhOfficial: false,
    list: 'B', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'COMP7503', title: 'Multimedia technologies', titleZh: '多媒体技术', zhOfficial: false,
    list: 'B', credits: 6, semester: '2', sections: ['B'],
    desc: '',
    note: 'CDS 学院为 MSc(Eng)(IDT) 学生保留少量名额,选课须经该学院审批,名额优先给 MSc(CompSc)/MSc(ECom&IComp)/MSc(FTDA) 学生。本课程 B 班加退选时段 2027-01-18 至 01-31,以课程特定时间办理(官方 CDS 第二学期课表 2026-12-17)。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'COMP7901', title: 'Legal protection of digital property', titleZh: '数字财产法律保护', zhOfficial: false,
    list: 'B', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: 'CDS 学院为 MSc(Eng)(IDT) 学生保留少量名额,选课须经该学院审批,名额优先给 MSc(CompSc)/MSc(ECom&IComp)/MSc(FTDA) 学生。本课程 A 班加退选时段 2027-01-11 至 01-18,早于其他课程,以课程特定时间办理(官方 CDS 第二学期课表 2026-12-17)。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7034', title: 'Operational research', titleZh: '运筹学', zhOfficial: true,
    list: 'B', credits: 6, semester: '1&2', sections: ['A', 'B', 'C'],
    desc: '运筹学方法论:问题分析、建模与求解;数学规划在物流运输中的应用、设备更新模型、投资风险分析、排队论与事件仿真。',
    note: '第一学期官方课表列出多个上课时段,与选课清单中的 A/B 两个班次对应;课表未标注班次字母,实际班次以选课系统与开课院系公布为准。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7111', title: 'Data-driven optimization', titleZh: '数据驱动优化', zhOfficial: true,
    list: 'B', credits: 6, semester: '1', sections: ['A'],
    desc: '智能优化算法总览:遗传算法、模拟退火、禁忌搜索、粒子群、蚁群算法与动态系统优化策略,含供应链、物流、制造与服务业案例。',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7128', title: 'Human factors engineering', titleZh: '人因工程', zhOfficial: false,
    list: 'B', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7139', title: 'Cyber-physical systems', titleZh: '信息物理系统', zhOfficial: true,
    list: 'B', credits: 6, semester: '1&2', sections: ['A', 'B'],
    desc: 'CPS 导论:传感器与传感网络、机器人与自动化、CPS 通信、数据分析、数字孪生、云计算与系统集成,以讲座+项目方式开展。',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC6098', title: 'Electronic and mobile commerce', titleZh: '电子与移动商务', zhOfficial: true,
    list: 'B', credits: 6, semester: '1&2', sections: ['A', 'B', 'C'],
    desc: '电商与移动商务的技术、商业与管理知识:B2C/B2B 模式、定位技术、RFID、GPS、移动网络、电子支付、NFC、二维码、AR 等前沿应用。',
    note: '',
    prereq: '', exclusive: 'ELEC6078 / ELEC6086', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC6603', title: 'Success in industrial entrepreneurship', titleZh: '工业创业成功之道', zhOfficial: true,
    list: 'B', credits: 6, semester: '1&2', sections: ['A', 'B', 'C'],
    desc: '创业框架:识别资源/能力/环境与机会、商业计划书、新创企业融资、风险平衡与分阶段融资、组织创建,结合案例与项目实践。',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC6604', title: 'Neural networks, fuzzy systems and genetic algorithms', titleZh: '神经网络、模糊系统与遗传算法', zhOfficial: true,
    list: 'B', credits: 6, semester: '1', sections: ['A', 'B'],
    desc: '应用人工智能三大主题导论:神经网络、模糊系统与遗传算法的基本概念、技术及在各类工程问题中的应用。',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'IDAT7217', title: 'Advanced topics in innovative design and technology A', titleZh: '创新设计与科技高级专题 A', zhOfficial: true,
    list: 'B', credits: 6, semester: '1', sections: ['A'],
    desc: '选取创新设计与科技前沿专题并应用于相关问题,具体题目于开课学期初公布。',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'IDAT7220', title: 'STEM education', titleZh: 'STEM 教育', zhOfficial: true,
    list: 'B', credits: 6, semester: '1&2', sections: ['A'],
    desc: 'STEM 整合式、项目式教学理念:通过阅读、视频、教学设计与系列迷你项目,学习课程整合实践与学生自主学习的最佳做法。',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MECH6010', title: 'Service behaviour of materials', titleZh: '材料服役行为', zhOfficial: true,
    list: 'B', credits: 6, semester: '1&2', sections: ['A'],
    desc: '蠕变、断裂、疲劳与腐蚀等材料服役行为的物理基础与预测;通过微观组织调控改善工程材料(含工程塑料与复合材料)服役性能。',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MECH6034', title: 'Computer-aided product development (CAPD)', titleZh: '计算机辅助产品开发', zhOfficial: true,
    list: 'B', credits: 6, semester: '1&2', sections: ['A', 'B'],
    desc: '产品开发方法论、计算机辅助设计、触觉形状建模、逆向工程、增材制造与快速模具;理解制造成本约束,并运用相关技术开发简单产品。',
    note: '第一学期官方课表列出多个上课时段,与选课清单中的 A/B 两个班次对应;课表未标注班次字母,实际班次以选课系统与开课院系公布为准。',
    prereq: '', exclusive: '', cef: true, isNew2026: false, movedToB2026: true
  },
  {
    code: 'MECH6046', title: 'Microsystems for energy, biomedical and consumer electronics applications', titleZh: '能源、生医与消费电子微系统', zhOfficial: true,
    list: 'B', credits: 6, semester: '1&2', sections: ['A'],
    desc: 'MEMS 与微流控系统的工作原理、设计、材料、制造与封装,及其在能源、机械与生物医学工程中的应用,含丰富案例教学。',
    note: '',
    prereq: '', exclusive: '修过 MECH6032 者不可选', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MECH7010', title: 'Contemporary robotics', titleZh: '当代机器人', zhOfficial: true,
    list: 'B', credits: 6, semester: '1&2', sections: ['A'],
    desc: '现代机器人系统核心技术:系统组成与工作原理、传感与驱动单元、运动学建模、感知估计与实时控制,涵盖移动机器人、无人机、无人驾驶与软体机器人前沿。',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'RECO7605', title: 'Information management', titleZh: '信息管理', zhOfficial: true,
    list: 'B', credits: 6, semester: '1', sections: ['A'],
    desc: '信息化与供应链管理:信息/人力/资金/资源流、制造与建造供应链、效率与响应、IT 集成、跨组织文化与契约议题。',
    note: '官方课表为本课程标注了两段指定日期:10 月 20 日(周二)一次,以及 10—11 月共 7 个周六;两段合并构成本课程的完整安排,并非两个班次。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'TDLL6024', title: 'Teaching and learning with digital technology', titleZh: '数字技术与教学', zhOfficial: true,
    list: 'B', credits: 6, semester: '1', sections: ['A', 'B', 'C'],
    desc: '信息技术教学应用总览:从计算机辅助教程到学习对象、认知工具与协作技术,强调支撑技术整合的学习理论与教育情境。',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'TDLL6332', title: 'Digital resources for learning', titleZh: '数字化学习资源', zhOfficial: false,
    list: 'B', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'TDLL6333', title: 'Mobile and ubiquitous technology in education', titleZh: '教育中的移动与泛在技术', zhOfficial: false,
    list: 'B', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'TDLL6334', title: 'Educational video and storytelling', titleZh: '教育视频与故事化叙事', zhOfficial: false,
    list: 'B', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'URBA6002', title: 'Urban big data analytics', titleZh: '城市大数据分析', zhOfficial: false,
    list: 'B', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'URBA6009', title: 'Artificial intelligence for future cities', titleZh: '面向未来城市的人工智能', zhOfficial: false,
    list: 'B', credits: 6, semester: '2', sections: ['B'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'URBA6011', title: 'Programming and foundations in urban data analysis', titleZh: '城市数据分析编程基础', zhOfficial: true,
    list: 'B', credits: 6, semester: '1', sections: ['A'],
    desc: '城市数据分析的编程与基础知识:空间数据获取、GIS/BIM 分析技术,为城市大数据分析类课程的先修课。',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'IDAT7218', title: 'Advanced Topics in Innovative Design and Technology B', titleZh: '创新设计与科技高级专题 B', zhOfficial: true,
    list: 'B', credits: 6, semester: '2', sections: ['A'],
    desc: '选取创新设计与科技前沿专题并应用于相关问题,具体题目于开课学期初公布。',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  // ============ 跨课程选修 Cross-curriculum electives(29 门) ============
  {
    code: 'LATX7513', title: 'Fundamentals of aircraft and aviation', titleZh: '航空器与航空基础', zhOfficial: false,
    list: 'XC', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'LATX7515', title: 'Aeronautical materials and manufacturing', titleZh: '航空材料与制造', zhOfficial: false,
    list: 'XC', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'LATX7517', title: 'Aviation economics: business model and entrepreneurship', titleZh: '航空经济学:商业模式与创业', zhOfficial: false,
    list: 'XC', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'LATX7518', title: 'Fundamentals of wireless communications and sensing in space', titleZh: '空间无线通信与感知基础', zhOfficial: false,
    list: 'XC', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'LATX7519', title: 'Law and governance of the low-altitude economy', titleZh: '低空经济法律与治理', zhOfficial: false,
    list: 'XC', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'LATX7524', title: 'Aviation power system', titleZh: '航空动力系统', zhOfficial: false,
    list: 'XC', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'LATX7526', title: 'Aerial vehicle design by simulation and AI', titleZh: '基于仿真与 AI 的飞行器设计', zhOfficial: false,
    list: 'XC', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MECH6019', title: 'Sources and control of air pollution', titleZh: '空气污染来源与控制', zhOfficial: false,
    list: 'XC', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MECH6045', title: 'Nanotechnology: fundamentals and applications', titleZh: '纳米技术:原理与应用', zhOfficial: false,
    list: 'XC', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MECH7011', title: 'Applied thermodynamics and power plant technology', titleZh: '应用热力学与电厂技术', zhOfficial: false,
    list: 'XC', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MECH7014', title: 'Railway engineering - metro and high-speed rail', titleZh: '铁路工程:地铁与高速铁路', zhOfficial: false,
    list: 'XC', credits: 6, semester: '1&2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MECH7015', title: 'Rail accident investigation and derailment', titleZh: '轨道事故调查与脱轨', zhOfficial: false,
    list: 'XC', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MECH7016', title: 'Railway project management', titleZh: '铁路项目管理', zhOfficial: false,
    list: 'XC', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MECH7017', title: 'Robotic Control', titleZh: '机器人控制', zhOfficial: false,
    list: 'XC', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MECH7020', title: 'Autonomous Drones with AI', titleZh: '人工智能自主无人机', zhOfficial: false,
    list: 'XC', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MECH7023', title: 'Battery technology', titleZh: '电池技术', zhOfficial: false,
    list: 'XC', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MECH7027', title: 'Material characterization fundamentals', titleZh: '材料表征基础', zhOfficial: false,
    list: 'XC', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MECH7028', title: 'Sustainable combustion and energy systems', titleZh: '可持续燃烧与能源系统', zhOfficial: false,
    list: 'XC', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MECH7029', title: 'Aeroacoustics and noise control with machine learning', titleZh: '气动声学与机器学习噪声控制', zhOfficial: false,
    list: 'XC', credits: 6, semester: '1&2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MECH7030', title: 'Intelligent computation for aerodynamics and structural mechanics', titleZh: '空气动力学与结构力学智能计算', zhOfficial: false,
    list: 'XC', credits: 6, semester: '1&2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MEST7412', title: 'Solid-state materials and physics', titleZh: '固态材料与物理', zhOfficial: false,
    list: 'XC', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MEST7413', title: 'Semiconductor devices', titleZh: '半导体器件', zhOfficial: false,
    list: 'XC', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MEST7414', title: 'Advanced micro/nanofabrication', titleZh: '先进微纳加工', zhOfficial: false,
    list: 'XC', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MEST7416', title: 'Advanced topics in microelectronics technologies A', titleZh: '微电子技术高级专题 A', zhOfficial: false,
    list: 'XC', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MEST7418', title: 'Nanophotonics', titleZh: '纳米光子学', zhOfficial: false,
    list: 'XC', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MEST7419', title: 'Safety training and microelectronics process', titleZh: '安全培训与微电子工艺', zhOfficial: false,
    list: 'XC', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MEST7420', title: 'CMOS IC analog circuit design: basic circuits', titleZh: 'CMOS 集成电路模拟电路设计:基础电路', zhOfficial: false,
    list: 'XC', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MEST7421', title: 'Thin film transistor technology and applications', titleZh: '薄膜晶体管技术与应用', zhOfficial: false,
    list: 'XC', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MEST7422', title: 'Semiconductor sensors and detectors', titleZh: '半导体传感器与探测器', zhOfficial: false,
    list: 'XC', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },

  // ============ 跨系选修 Cross-departmental electives(119 门) ============
  {
    code: 'CIVL6003', title: 'Advanced reinforced concrete structure design', titleZh: '高级钢筋混凝土结构设计', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'CIVL6004', title: 'Advanced soil mechanics', titleZh: '高等土力学', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'CIVL6006', title: 'Advanced water and wastewater treatment', titleZh: '高级给水与污水处理', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'CIVL6007', title: 'Behavioural travel demand modelling', titleZh: '出行行为需求建模', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'CIVL6013', title: 'Concrete technology', titleZh: '混凝土技术', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'CIVL6026', title: 'Finite element method', titleZh: '有限元方法', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'CIVL6027', title: 'Foundation engineering', titleZh: '基础工程', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'CIVL6053', title: 'Wind engineering', titleZh: '风工程', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'CIVL6063', title: 'Special topic in structural engineering A', titleZh: '结构工程专题 A', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '2026-27 第二学期专题:面向工程师的应用深度学习(Applied deep learning for engineers)。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'CIVL6064', title: 'Special topic in structural engineering B', titleZh: '结构工程专题 B', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '2026-27 第二学期专题:复合材料与技术(Composite structures and technologies)。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'CIVL6079', title: 'Slope engineering', titleZh: '边坡工程', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'CIVL6080', title: 'Fire engineering design of structures', titleZh: '结构防火工程设计', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'CIVL6081', title: 'Recent advances in water and environmental engineering', titleZh: '水务与环境工程前沿进展', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '2026-27 第二学期专题:海岸动力学与工程设计(Coastal dynamics and engineering design)。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'CIVL7015', title: 'Durability design of concrete structures', titleZh: '混凝土结构耐久性设计', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'CIVL7018', title: 'Data science for civil engineering', titleZh: '土木工程数据科学', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'CIVL7019', title: 'Statistical methods for civil engineering', titleZh: '土木工程统计方法', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'CIVL7020', title: 'Advanced prestressed concrete', titleZh: '高级预应力混凝土', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'CIVL7022', title: 'Carbon neutral engineering', titleZh: '碳中和工程', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'CIVL7023', title: 'Industrialized construction with automation and robotics', titleZh: '自动化与机器人工业化建造', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'CIVL7024', title: 'Computer vision for infrastructure construction and management', titleZh: '基础设施建造与管理计算机视觉', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'CIVL7025', title: 'IoT solutions for infrastructure diagnosis and prognosis', titleZh: '面向基础设施诊断与预测的物联网方案', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'CIVL7028', title: 'NEC contract management II', titleZh: 'NEC 合同管理 II', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'COMP7309', title: 'Quantum computing and artificial intelligence', titleZh: '量子计算与人工智能', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'COMP7507', title: 'Visualization and visual analytics', titleZh: '可视化与视觉分析', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1&2', sections: ['A', 'B'],
    desc: '',
    note: 'CDS 学院为 MSc(Eng)(IDT) 学生保留少量名额,选课须经该学院审批,名额优先给 MSc(CompSc)/MSc(ECom&IComp)/MSc(FTDA) 学生。第二学期 B 班加退选时段 2027-01-18 至 02-13,以课程特定时间办理(官方 CDS 第二学期课表 2026-12-17)。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'COMP7508', title: 'Data-driven computer animation', titleZh: '数据驱动的计算机动画', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'COMP7104', title: 'Advanced database systems', titleZh: '高级数据库系统', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'COMP7308', title: 'Introduction to unmanned systems', titleZh: '无人系统导论', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: 'CDS 学院为 MSc(Eng)(IDT) 学生保留少量名额,选课须经该学院审批,名额优先给 MSc(CompSc)/MSc(ECom&IComp)/MSc(FTDA) 学生。本课程 A 班加退选时段 2027-01-18 至 01-31,以课程特定时间办理(官方 CDS 第二学期课表 2026-12-17)。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'COMP7103', title: 'Data mining', titleZh: '数据挖掘', zhOfficial: false,
    list: 'B', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: 'CDS 学院面向 MSc(Eng)(IDT) 学生开设,保留少量名额,选课须经计算与数据科学学院审批(官方课表 2026-08-28)。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'COMP7506', title: 'Smart phone apps development', titleZh: '智能手机应用开发', zhOfficial: false,
    list: 'B', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: 'CDS 学院面向 MSc(Eng)(IDT) 学生开设,保留少量名额,选课须经计算与数据科学学院审批(官方课表 2026-08-28)。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'COMP7802', title: 'Introduction to financial computing', titleZh: '金融计算导论', zhOfficial: false,
    list: 'B', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: 'CDS 学院面向 MSc(Eng)(IDT) 学生开设,保留少量名额,选课须经计算与数据科学学院审批(官方课表 2026-08-28)。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'COMP7903', title: 'Digital investigation and forensics', titleZh: '数字调查与取证', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: 'CDS 学院为 MSc(Eng)(IDT) 学生保留少量名额,选课须经该学院审批,名额优先给 MSc(CompSc)/MSc(ECom&IComp)/MSc(FTDA) 学生。本课程 A 班加退选时段 2027-01-18 至 01-31,以课程特定时间办理(官方 CDS 第二学期课表 2026-12-17)。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'COMP7906', title: 'Introduction to cyber security', titleZh: '网络安全导论', zhOfficial: false,
    list: 'B', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: 'CDS 学院面向 MSc(Eng)(IDT) 学生开设,保留少量名额,选课须经计算与数据科学学院审批(官方课表 2026-08-28)。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7015', title: 'Engineering economics and finance', titleZh: '工程经济与财务', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1&2', sections: ['A', 'B', 'C'],
    desc: '',
    note: '第一学期官方课表列出多个上课时段,与选课清单中的 A/B 两个班次对应;课表未标注班次字母,实际班次以选课系统与开课院系公布为准。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7020', title: 'Supply chain management', titleZh: '供应链管理', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1&2', sections: ['A', 'B', 'C'],
    desc: '',
    note: '第一学期官方课表列出多个上课时段,与选课清单中的 A/B 两个班次对应;课表未标注班次字母,实际班次以选课系统与开课院系公布为准。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7113', title: 'Optimization methods for intelligent systems', titleZh: '智能系统优化方法', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7119', title: 'Digital enterprises and e-commerce', titleZh: '数字企业与电子商务', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1&2', sections: ['A', 'B'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7137', title: 'Virtual reality and applications', titleZh: '虚拟现实与应用', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A', 'B'],
    desc: '',
    note: '官方课表列出多个上课时段,与选课清单中的 A/B 两个班次对应;课表未标注班次字母,实际班次以选课系统与开课院系公布为准。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7138', title: 'Healthcare systems engineering', titleZh: '医疗健康系统工程', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7140', title: 'Machine learning and applications', titleZh: '机器学习与应用', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1&2', sections: ['A', 'B', 'C'],
    desc: '',
    note: '第一学期官方课表列出多个上课时段,与选课清单中的 A/B 两个班次对应;课表未标注班次字母,实际班次以选课系统与开课院系公布为准。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7141', title: 'Advanced digital twin and applications', titleZh: '高级数字孪生与应用', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1&2', sections: ['A', 'B'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7142', title: 'Advanced computational methods', titleZh: '高级计算方法', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1&2', sections: ['A', 'B'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7143', title: 'The internet of things', titleZh: '物联网', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1&2', sections: ['A', 'B'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7154', title: 'Intelligent technologies for systems engineering A', titleZh: '系统工程智能技术 A', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '第二学期密集课程(Intensive Course):2027 年 1 月 4 日至 1 月 15 日集中授课,官方第二学期选课清单以 # 标注。工学院 2026-12-17 版第二学期课表未列出本课程,时间地点取 2026-09-02 版全校课表(2026-12-18 核对)。成绩与第二学期其他课程一并公布。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7155', title: 'Intelligent technologies for systems engineering B', titleZh: '系统工程智能技术 B', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '第二学期密集课程(Intensive Course):2027 年 1 月 4 日至 1 月 14 日集中授课,官方第二学期选课清单以 # 标注。工学院 2026-12-17 版第二学期课表未列出本课程,时间地点取 2026-09-02 版全校课表(2026-12-18 核对)。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7158', title: 'Human-computer interaction', titleZh: '人机交互', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7212', title: 'Physical internet', titleZh: '物理互联网', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '第二学期密集课程(Intensive Course):2027 年 1 月 4 日至 1 月 15 日集中授课,官方第二学期选课清单以 # 标注。工学院 2026-12-17 版第二学期课表未列出本课程,时间地点取 2026-09-02 版全校课表(2026-12-18 核对)。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7222', title: 'Decision analytics in global logistics', titleZh: '全球物流决策分析', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7251', title: 'Fundamentals of law for logistics', titleZh: '物流法律基础', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7310', title: 'Financial engineering', titleZh: '金融工程', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7337', title: 'Operational risk management', titleZh: '运作风险管理', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7341', title: 'Technology innovation and entrepreneurship', titleZh: '技术创新与创业', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1&2', sections: ['A', 'B'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7501', title: 'Robot modelling, planning and control', titleZh: '机器人建模、规划与控制', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1&2', sections: ['B', 'C'],
    desc: '',
    note: '第一学期官方课表列出多个上课时段,但未标注班次字母;究竟是不同班次还是讲授/实验分场,请以选课系统与开课院系公布为准。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7502', title: 'Robot sensing and intelligence', titleZh: '机器人感知与智能', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1&2', sections: ['B', 'C'],
    desc: '',
    note: '第一学期官方课表列出多个上课时段,但未标注班次字母;究竟是不同班次还是讲授/实验分场,请以选课系统与开课院系公布为准。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7503', title: 'Robotic systems integration', titleZh: '机器人系统集成', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1&2', sections: ['B', 'C'],
    desc: '',
    note: '第一学期官方课表列出多个上课时段,但未标注班次字母;究竟是不同班次还是讲授/实验分场,请以选课系统与开课院系公布为准。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7504', title: 'Human-robot collaboration', titleZh: '人机协作', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7505', title: 'Intelligent unmanned systems', titleZh: '智能无人系统', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7506', title: 'Advanced machine learning methods', titleZh: '高级机器学习方法', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7507', title: 'Frontiers in robotics and intelligent systems', titleZh: '机器人与智能系统前沿', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7508', title: 'Security in intelligent systems', titleZh: '智能系统安全', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7509', title: 'Artificial intelligence for system automation', titleZh: '系统自动化人工智能', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'DASE7902', title: 'Project management', titleZh: '项目管理', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1&2', sections: ['A', 'B'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC6008', title: 'Pattern recognition and machine learning', titleZh: '模式识别与机器学习', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC6026', title: 'Digital signal processing', titleZh: '数字信号处理', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC6027', title: 'Integrated circuit systems design', titleZh: '集成电路系统设计', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC6036', title: 'High-performance computer architecture', titleZh: '高性能计算机体系结构', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC6063', title: 'Optoelectronics and lightwave technology', titleZh: '光电子与光波技术', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC6080', title: 'Telecommunications systems and management', titleZh: '电信系统与管理', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A', 'B'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC6081', title: 'Biomedical signals and systems', titleZh: '生物医学信号与系统', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC6085', title: 'The role of a computerized SCADA system in power system operation', titleZh: '电力系统运行中的计算机化 SCADA 系统', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC6095', title: 'Smart grid', titleZh: '智能电网', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC6097', title: 'IP networks', titleZh: 'IP 网络', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC6099', title: 'Wireless communications and networking', titleZh: '无线通信与组网', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC6103', title: 'Satellite communications', titleZh: '卫星通信', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC7011', title: 'Energy Internet', titleZh: '能源互联网', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A', 'B'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC7013', title: 'Leadership in future energy industry', titleZh: '未来能源产业领导力', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC7029', title: 'Analog IC design computing and memories', titleZh: '模拟集成电路设计:计算与存储', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A', 'B'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC7043', title: 'Digital image processing and computer vision', titleZh: '数字图像处理与计算机视觉', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A', 'C'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC7082', title: 'Artificial intelligence in finance', titleZh: '金融人工智能', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1&2', sections: ['A', 'C'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC7083', title: 'Distributed systems', titleZh: '分布式系统', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC7084', title: 'Advanced database', titleZh: '高级数据库', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC7085', title: 'Advanced satellite engineering and new space economy', titleZh: '先进卫星工程与新兴太空经济', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC7088', title: 'Artificial intelligence computing by edge processor', titleZh: '边缘处理器 AI 计算', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC7089', title: 'Human-computer interaction for AI/ML applications', titleZh: '面向 AI/ML 应用的人机交互', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC7402', title: 'Advanced electric vehicle technology', titleZh: '先进电动汽车技术', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC7403', title: 'Advanced power electronics', titleZh: '先进电力电子', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC7404', title: 'Advanced railway engineering', titleZh: '先进铁路工程', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC7405', title: 'Advanced signaling systems for railway', titleZh: '铁路先进信号系统', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC7408', title: 'Power, control and signalling facilities for high-speed trains', titleZh: '高速铁路供电、控制与信号设施', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC7456', title: 'Advanced power system operation', titleZh: '先进电力系统运行', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC7466', title: 'Advanced topics in power system engineering', titleZh: '电力系统工程高级专题', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A', 'B'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC7467', title: 'Power system protection', titleZh: '电力系统保护', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC7469', title: 'Advanced electrical energy and power conversion systems', titleZh: '先进电能与功率变换系统', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ELEC7470', title: 'Advanced optimization and control strategies in modern power systems', titleZh: '现代电力系统先进优化与控制策略', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'EMEE6002', title: 'Sustainability and climate change', titleZh: '可持续发展与气候变化', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1&2', sections: ['A', 'B', 'C'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'EMEE6004', title: 'Energy conservation and management', titleZh: '能源节约与管理', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'EMEE6005', title: 'Renewable energy technology I: Fundamental', titleZh: '可再生能源技术 I:基础', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'EMEE6006', title: 'Renewable energy technology II: Advanced', titleZh: '可再生能源技术 II:进阶', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'EMEE6007', title: 'Energy and carbon audit', titleZh: '能源与碳审计', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'EMEE6010', title: 'Electricity quality and energy efficiency', titleZh: '电能质量与能源效率', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'EMEE6011', title: 'Energy saving lighting', titleZh: '节能照明', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'EMEE7013', title: 'Leadership in future energy industry', titleZh: '未来能源产业领导力', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'EMEE7014', title: 'Building information modelling for E&M engineers', titleZh: '面向机电工程师的建筑信息模型', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ICES7001', title: 'Advanced semiconductor device', titleZh: '先进半导体器件', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ICES7002', title: 'Mixed-signal integrated circuit', titleZh: '混合信号集成电路', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ICES7003', title: 'Computer system architecture', titleZh: '计算机系统结构', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ICES7004', title: 'Power management integrated circuit', titleZh: '电源管理集成电路', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A', 'B'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ICES7005', title: 'Advanced power electronics technology', titleZh: '先进电力电子技术', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ICES7006', title: 'Integrated memory device technology', titleZh: '集成存储器件技术', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ICES7008', title: 'Advanced electronic packaging and integration', titleZh: '先进电子封装与集成', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ICES7009', title: 'Integrated silicon photonics', titleZh: '集成硅光子学', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'ICES7010', title: 'Flexible electronics technology', titleZh: '柔性电子技术', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MEBS6000', title: 'Utility services', titleZh: '建筑公用设施服务', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MEBS6001', title: 'Electrical installations', titleZh: '电气装置', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MEBS6002', title: 'Lighting engineering', titleZh: '照明工程', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MEBS6003', title: 'Project management', titleZh: '项目管理', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MEBS6014', title: 'Computer modelling and simulation', titleZh: '计算机建模与仿真', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MEBS6015', title: 'Natural and hybrid ventilation of buildings', titleZh: '建筑自然通风与混合通风', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MEBS6016', title: 'Energy performance of buildings', titleZh: '建筑能源表现', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MEBS6019', title: 'Extra-low-voltage electrical systems in buildings', titleZh: '建筑特低压电气系统', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MEBS7010', title: 'Vertical transportation and drive', titleZh: '垂直运输与驱动', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MEBS7012', title: 'Air conditioning and refrigeration', titleZh: '空调与制冷', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MEBS7013', title: 'Fire service installations', titleZh: '消防设施', zhOfficial: false,
    list: 'XD', credits: 6, semester: '1', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'MEBS7015', title: 'Fire science and smoke control', titleZh: '消防科学与烟气控制', zhOfficial: false,
    list: 'XD', credits: 6, semester: '2', sections: ['A'],
    desc: '',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },

  // ============ 毕业论文 / 毕业项目 ============
  {
    code: 'IDAT7100', title: 'Dissertation', titleZh: '毕业论文(毕业设计)', zhOfficial: true,
    list: 'capstone', credits: 24, semester: '1', sections: ['A'],
    desc: '24 学分毕业论文(毕业设计):在工学院或相关学院导师指导下,个人或小组完成设计、实验或分析研究课题;需参加研讨会并提交完整书面报告。适用于 2025/26 及以后入学者。',
    note: '',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'IDAT7101', title: 'Capstone project', titleZh: '顶点项目(毕业项目)', zhOfficial: true,
    list: 'capstone', credits: 24, semester: 'full', sections: ['A'],
    desc: '毕业项目:在导师指导下完成综合性项目研究与实践,无固定上课时间。学分与适用入学年级以学院最终公布的课程规程为准。',
    note: '官方第一学期与第二学期在线选课清单均未列出本课程(第二学期清单的 Dissertation 部分为空),具体安排以学院通知为准。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },

  // ============ 必修培训活动(非学分,不计入 72 学分要求) ============
  {
    code: 'ENGWSHOP', title: 'English Workshop', titleZh: '英语工作坊', zhOfficial: false,
    list: 'training', credits: 0, semester: '1', sections: [],
    desc: '非学分必修英语工作坊,按 DW and PS 1 至 DW and PS 6 六个组别开班,每组连续三次课,星期与时段固定:周二班(DW and PS 1-3)16:00-18:30、周四班(DW and PS 4-5)10:00-12:30、周六班(DW and PS 6)10:00-12:30。全部场次于 3113 & 3114, 31/F, Hong Kong Plaza 举行。',
    note: '非学分必修培训活动,不计入 72 学分要求。请先确认自己所属组别再加入对应场次;各组别上课日期不同,以学院最新通知为准。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'LABSAFE-L', title: 'Laboratory Safety Training Session (Lecture)', titleZh: '实验室安全培训(讲座)', zhOfficial: false,
    list: 'training', credits: 0, semester: '1', sections: [],
    desc: '非学分必修实验室安全培训讲座,共 15 场,日期、星期与时间各不相同,全部于 31/F, HK Plaza 举行,集中在 2026 年 9 月 17 日至 10 月 9 日。通常参加其中一场即可,具体以学院通知为准。',
    note: '非学分必修培训活动,不计入 72 学分要求。讲座与考试为两个独立环节,需分别选择场次;完成要求以学院通知为准。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  },
  {
    code: 'LABSAFE-E', title: 'Laboratory Safety Training Session (Exam)', titleZh: '实验室安全培训(考试)', zhOfficial: false,
    list: 'training', credits: 0, semester: '1', sections: [],
    desc: '非学分必修实验室安全培训考试,共 5 场,日期、时间与地点各不相同:10 月 3 日于 MWT1,10 月 13 日、15 日与 17 日下午场于 LE1,10 月 17 日上午场于 LE4。通常参加其中一场即可,具体以学院通知为准。',
    note: '非学分必修培训活动,不计入 72 学分要求。考试场次 2 至 5(10 月 13 / 15 / 17 日)落在阅读周(10 月 12-17 日停课期间)内,请按学院通知准时参加。',
    prereq: '', exclusive: '', cef: false, isNew2026: false, movedToB2026: false
  }
];

// 毕业要求(2026/27 起统一 72 学分)
export const DEGREE_RULES = {
  total: 72,
  courseCredits: 48, // 课程学分(72 - 24 毕业论文)
  listAMin: 24, // List A 核心课至少 24 学分
  disciplineMin: 36, // 学科课(List A + List B)至少 36 学分
  electiveMax: 12, // 非本学科选修课(跨课程 + 跨系)最多 12 学分
  dissertation: 24 // IDAT7100 毕业论文
};

export function getCourse(code) {
  return COURSES.find((c) => c.code === code) || null;
}

export function listLabel(list) {
  return (LIST_META[list] || {}).label || '';
}

export function isElective(list) {
  return list === 'XC' || list === 'XD';
}

export function semesterText(sem) {
  switch (sem) {
    case '1': return '第一学期';
    case '2': return '第二学期';
    case '1&2': return '两学期均开';
    case 'full': return '全年';
    default: return '学期待定';
  }
}
