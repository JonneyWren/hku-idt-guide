// 2026-27 两学期开课安排
// 来源:2026-Sem1-Engg.pdf(香港大学工程学院 2026-27 第一学期全院课表,2026-08-28 版)
//       2026-Sem1-CDS.pdf(CDS 学院 2026-27 第一学期课表,2026-08-28 版,COMP/DASC 跨系选修)
// 第二学期:2026-Sem2-Engg.pdf(工学院 2026-27 第二学期全院课表,2026-12-17 发布)
//          2026-Sem2-CDS.pdf(CDS 学院 2026-27 第二学期课表,2026-12 发布)
//          工学院课表未列出的密集课程(DASE7154/DASE7155/DASE7212)仍取 2026-09-02 版全校课表(2026-12-18 更新)
// 逐页坐标解析后按「课程代码 + 星期 + 时间 + 班次」去重;同一课程出现在多个专业页时取信息最完整的一份
// term: 1 = 第一学期,2 = 第二学期(时间地点取自 2026-12 公布的官方第二学期课表)
// section: 课表标注的班次字母;留空表示官方课表未标注班次
// dateNote: 官方课表标注的指定上课日期(密集课程 / 分段授课)
// dates: 场次的实际上课日期(ISO 数组);非学分必修培训等按具体日期开展的活动使用本字段,
//        课表与日历导出按日期逐次生成,不做每周循环(与 dateNote 二选一,datesText() 统一取文本)

export const TIMETABLE = {
  IDAT7211: [
    { term: 1, section: 'A', day: 'MON', start: '16:00', end: '18:30', venue: 'MWT2', instructor: 'Dr. Carman Xiaoyan Yu', dateNote: '' },
    { term: 2, section: 'A', day: 'THU', start: '16:00', end: '18:30', venue: 'CPD-LG.07', instructor: 'Dr. Carman Xiaoyan Yu', dateNote: '' }
  ],
  IDAT7212: [
    { term: 1, section: 'A', day: 'TUE', start: '19:00', end: '21:30', venue: 'LE2', instructor: 'Dr. Z. Ali', dateNote: '' },
    { term: 2, section: 'A', day: 'TUE', start: '19:00', end: '21:30', venue: 'LE5', instructor: 'Dr. Z. Ali', dateNote: '' }
  ],
  IDAT7213: [
    { term: 1, section: 'A', day: 'WED', start: '12:00', end: '14:30', venue: 'MWT2', instructor: 'Prof. P. Lu, Prof. Fu Zhang', dateNote: '' },
    { term: 2, section: 'A', day: 'MON', start: '15:00', end: '17:30', venue: '31/F, HK Plaza', instructor: 'Dr. Ziqing Ma', dateNote: '' },
    { term: 2, section: 'A', day: 'SAT', start: '10:00', end: '12:30', venue: 'CYPP3', instructor: 'Prof. Fu Zhang; Prof. Liuping Wang', dateNote: '' }
  ],
  IDAT7215: [
    { term: 1, section: 'A', day: 'THU', start: '19:00', end: '21:30', venue: 'KKLG109', instructor: 'Dr. Z. Ali', dateNote: '' }
  ],
  IDAT7222: [
    { term: 1, section: 'A', day: 'MON', start: '19:00', end: '21:30', venue: '31/F, HK Plaza', instructor: 'Dr. C.K. Chan, Dr. Z. Ali', dateNote: '' }
  ],
  IDAT7224: [
    { term: 1, section: 'A', day: 'FRI', start: '19:00', end: '21:30', venue: 'KK201', instructor: 'Dr. C.K. Chan', dateNote: '' }
  ],
  CIVL6054: [
    { term: 1, section: 'A', day: 'THU', start: '19:00', end: '21:30', venue: 'LE9', instructor: 'Prof. X.T. Yan / Ir Prof. M.K.R. Luk / Prof. C.K. Mak', dateNote: '' }
  ],
  CIVL6061: [
    { term: 1, section: 'A', day: 'TUE', start: '10:00', end: '12:30', venue: 'Lecture Rooms 801A & 801B, MSc Student Commons, 8/F, Pacific Plaza, 418 Des Voeux Road West, Shek Tong Tsui, Hong Kong.', instructor: 'Prof. T.F.M. Chui / Ir Prof. K. Shih / Ir Prof. T. Zhang', dateNote: '' }
  ],
  DASE7034: [
    { term: 1, section: '', day: 'FRI', start: '15:00', end: '18:00', venue: 'MWT7', instructor: 'Dr JW Wang', dateNote: '' },
    { term: 1, section: '', day: 'SAT', start: '14:30', end: '17:30', venue: 'KK202', instructor: 'Dr JW Wang', dateNote: '' },
    { term: 2, section: 'C', day: 'THU', start: '19:00', end: '22:00', venue: 'CYCP1', instructor: 'Dr JW Wang', dates: ['2027-03-11'] },
    { term: 2, section: 'C', day: 'FRI', start: '19:00', end: '22:00', venue: 'CYCP1', instructor: 'Dr JW Wang', dates: ['2027-03-12'] },
    { term: 2, section: 'C', day: 'SAT', start: '14:30', end: '17:30', venue: 'CBA', instructor: 'Dr JW Wang', dateNote: '' }
  ],
  DASE7111: [
    { term: 1, section: 'A', day: 'FRI', start: '19:00', end: '22:00', venue: 'KKLG109 & HW101 (lab sessions)', instructor: 'Dr JW Wang', dateNote: '' }
  ],
  DASE7139: [
    { term: 1, section: 'A', day: 'WED', start: '19:00', end: '22:00', venue: 'HW103, HW104A, HW104B, HW105 & HW106', instructor: 'Dr JC Chen', dateNote: '' },
    { term: 2, section: 'B', day: 'WED', start: '19:00', end: '22:00', venue: 'HW103, HW104A &B, HW105 & HW106', instructor: 'Dr. JC Chen', dateNote: '' }
  ],
  ELEC6098: [
    { term: 1, section: 'A', day: 'MON', start: '19:00', end: '22:00', venue: 'TT404', instructor: 'Dr Victor Ng / Dr Andrew HC Wu', dateNote: '' },
    { term: 1, section: 'B', day: 'WED', start: '16:00', end: '19:00', venue: 'Lecture room 1, MSc Student Commons, 8/F, Pacific Plaza, 418 Des Voeux Road West, Sai Ying Pun', instructor: 'Dr Victor Ng / Dr Andrew HC Wu', dateNote: '' },
    { term: 2, section: 'C', day: 'SAT', start: '09:00', end: '12:00', venue: 'Lecture room 1, MSc Student Commons, 8/F, Pacific Plaza, 418 Des Voeux Road West, Sai Ying Pun', instructor: 'Prof. Charleston Sin', dates: ['2027-01-23', '2027-01-30', '2027-02-20', '2027-02-27', '2027-03-06'] },
    { term: 2, section: 'C', day: 'SAT', start: '13:00', end: '16:00', venue: 'Lecture room 1, MSc Student Commons, 8/F, Pacific Plaza, 418 Des Voeux Road West, Sai Ying Pun', instructor: 'Prof. Charleston Sin', dates: ['2027-01-23', '2027-01-30', '2027-02-20', '2027-02-27', '2027-03-06'] }
  ],
  ELEC6603: [
    { term: 1, section: 'A', day: 'THU', start: '15:00', end: '18:00', venue: 'Lecture room 1&2, MSc Student Commons, 8/F, Pacific Plaza, 418 Des Voeux Road West, Sai Ying Pun', instructor: 'Mr Vincent Wong', dateNote: '' },
    { term: 1, section: 'B', day: 'THU', start: '19:00', end: '22:00', venue: 'KB223', instructor: 'Mr Vincent Wong', dateNote: '' },
    { term: 2, section: 'C', day: 'WED', start: '19:00', end: '22:00', venue: 'Lecture room 2, MSc Student Commons, 8/F, Pacific Plaza, 418 Des Voeux Road West, Sai Ying Pun', instructor: 'Dr. Vincent Wong / Mr. Anthony Ngai', dateNote: '' }
  ],
  ELEC6604: [
    { term: 1, section: 'A', day: 'MON', start: '13:00', end: '16:00', venue: 'Lecture room 1, MSc Student Commons, 8/F, Pacific Plaza, 418 Des Voeux Road West, Sai Ying Pun', instructor: 'Dr Grantham KH Pang', dateNote: '' },
    { term: 1, section: 'B', day: 'FRI', start: '13:00', end: '16:00', venue: 'Lecture room 1, MSc Student Commons, 8/F, Pacific Plaza, 418 Des Voeux Road West, Sai Ying Pun', instructor: 'Dr Grantham KH Pang', dateNote: '' }
  ],
  IDAT7217: [
    { term: 1, section: 'A', day: 'FRI', start: '15:00', end: '17:30', venue: 'MB201', instructor: 'Dr. Z. Ali', dateNote: '' }
  ],
  IDAT7220: [
    { term: 1, section: 'A', day: 'MON', start: '19:00', end: '21:30', venue: '31/F, HK Plaza', instructor: 'Mr. Donn Gonda', dateNote: '' },
    { term: 2, section: 'A', day: 'THU', start: '19:00', end: '21:30', venue: 'KK201', instructor: 'Mr. Donn Gonda', dateNote: '' }
  ],
  MECH6010: [
    { term: 1, section: 'A', day: 'TUE', start: '19:00', end: '21:30', venue: 'CYPP2', instructor: 'Prof. Yue Chen, Prof. Y. Lu', dateNote: '' },
    { term: 2, section: 'C/D', day: 'WED', start: '16:00', end: '18:30', venue: 'CBC', instructor: 'Prof. Yue Chen, Prof. Y. Lu', dateNote: '' }
  ],
  MECH6034: [
    { term: 1, section: '', day: 'TUE', start: '15:00', end: '17:30', venue: 'CYPP2', instructor: 'Prof. Y.H. Chen, Dr. C.K. Chan', dateNote: '' },
    { term: 1, section: '', day: 'THU', start: '19:00', end: '21:30', venue: 'CYCP1', instructor: 'Prof. Y.H. Chen, Dr. C.K. Chan', dateNote: '' },
    { term: 2, section: 'A', day: 'MON', start: '15:00', end: '17:30', venue: 'RHT', instructor: 'Prof. Y.H. Chen', dateNote: '' }
  ],
  MECH6046: [
    { term: 1, section: 'A', day: 'FRI', start: '17:00', end: '19:30', venue: '31/F, HK Plaza', instructor: 'Prof. Dong-Myeong Shin, Prof. Lizhi Xu', dateNote: '' },
    { term: 2, section: 'A/B', day: 'FRI', start: '19:00', end: '21:30', venue: 'MWT1', instructor: 'Prof. Dong-Myeong Shin, Prof. Lizhi Xu', dateNote: '' }
  ],
  MECH7010: [
    { term: 1, section: 'A', day: 'FRI', start: '19:00', end: '21:30', venue: 'MWT1', instructor: 'Prof. Y.H. Chen, Prof. Fu Zhang', dateNote: '' },
    { term: 2, section: 'A/B', day: 'TUE', start: '19:00', end: '21:30', venue: 'KK201', instructor: 'Prof. Y.H. Chen, Prof. Fu Zhang', dateNote: '' }
  ],
  RECO7605: [
    { term: 1, section: '', day: 'TUE', start: '18:30', end: '21:30', venue: 'TBC', instructor: 'Dr. Jing Wang', dateNote: 'October 20, 2026' },
    { term: 1, section: '', day: 'SAT', start: '10:00', end: '13:00', venue: 'TBC', instructor: 'Dr. Jing Wang', dateNote: 'October 17, 31; November 7, 14, 21, 28' }
  ],
  TDLL6024: [
    { term: 1, section: 'A', day: 'TUE', start: '14:00', end: '17:00', venue: 'Room 101, Runme Shaw Building', instructor: 'Mr Thomas Underwood', dateNote: '' },
    { term: 1, section: 'B', day: 'THU', start: '14:00', end: '17:00', venue: 'Room 101, Runme Shaw Building', instructor: 'Mr Thomas Underwood', dateNote: '' },
    { term: 1, section: 'C', day: 'SAT', start: '09:00', end: '12:00', venue: 'Room 101, Runme Shaw Building', instructor: 'Mr Thomas Underwood', dateNote: '' }
  ],
  TDLL6334: [
    { term: 1, section: 'A', day: 'FRI', start: '18:30', end: '21:30', venue: 'Room 101, Runme Shaw Building', instructor: 'Mr. Donn Gonda', dateNote: '' }
  ],
  URBA6011: [
    { term: 1, section: 'A', day: 'WED', start: '14:00', end: '16:00', venue: 'KB720', instructor: 'Prof. Yimeng Song', dateNote: '' }
  ],
  LATX7513: [
    { term: 1, section: 'A', day: 'FRI', start: '16:00', end: '18:30', venue: 'CYCP1', instructor: 'Prof. Chuyu Wei, Prof. LX Huang, Prof. MX Huang, Prof. Shijun Guo, Dr. Ziqing Ma', dateNote: '' }
  ],
  LATX7517: [
    { term: 1, section: 'A', day: 'TUE', start: '13:00', end: '15:30', venue: '31/F, HK Plaza', instructor: 'Prof. Joseph Chan (Business)', dateNote: '' }
  ],
  LATX7518: [
    { term: 1, section: 'A', day: 'WED', start: '19:00', end: '21:30', venue: 'KK201', instructor: 'Prof. Yuanwei Liu (EEE), Dr. Zhaolin Wang (EEE)', dateNote: '' }
  ],
  MECH6019: [
    { term: 1, section: 'A', day: 'THU', start: '19:00', end: '21:30', venue: 'CYPP3', instructor: 'Prof. Y.C.D. Leung, Dr. Raymond Fong', dateNote: '' }
  ],
  MECH6045: [
    { term: 1, section: 'A', day: 'WED', start: '19:00', end: '21:30', venue: 'CPD-LG.07', instructor: 'Prof. W.D. Li, Dr. Cuiping Zhang', dateNote: '' }
  ],
  MECH7014: [
    { term: 1, section: 'A', day: 'SAT', start: '14:30', end: '17:00', venue: 'MWT1', instructor: 'Prof. K. M. Leung', dateNote: '' },
    { term: 2, section: 'A/B', day: 'SAT', start: '10:00', end: '12:30', venue: 'WLGH', instructor: 'Dr. K. M. Leung', dateNote: '' }
  ],
  MECH7016: [
    { term: 1, section: 'A', day: 'SAT', start: '10:00', end: '12:30', venue: 'MWT1', instructor: 'Prof. K. M. Leung, Mr. Andy Pang', dateNote: '' }
  ],
  MECH7020: [
    { term: 1, section: 'A', day: 'MON', start: '13:00', end: '15:30', venue: '31/F, HK Plaza', instructor: 'Prof. Peng Lu, Dr. Nan Chen', dateNote: '' }
  ],
  MECH7029: [
    { term: 1, section: 'A', day: 'WED', start: '16:00', end: '18:30', venue: '601A + 601B, MSc Student Commons', instructor: 'Prof. LX Huang', dateNote: '' },
    { term: 2, section: 'A/B', day: 'FRI', start: '15:00', end: '17:30', venue: 'CPD-LG.10', instructor: 'Prof. LX Huang, Prof. Dong Yang, Dr. Tang Tianquan', dateNote: '' }
  ],
  MECH7030: [
    { term: 1, section: 'A', day: 'MON', start: '16:00', end: '18:30', venue: '801A + 801B, MSc Student Commons', instructor: 'Prof. Penghao Duan, Prof. C.H. Liu', dateNote: '' },
    { term: 2, section: 'A/B', day: 'THU', start: '19:00', end: '21:30', venue: 'CBA', instructor: 'Prof. Penghao Duan, Prof. C.H. Liu', dateNote: '' }
  ],
  MEST7412: [
    { term: 1, section: 'A', day: 'FRI', start: '19:00', end: '21:30', venue: 'LE2', instructor: 'Prof. Yue Chen', dateNote: '' }
  ],
  MEST7418: [
    { term: 1, section: 'A', day: 'MON', start: '19:00', end: '21:30', venue: 'KKLG109', instructor: 'Prof. Wen Di Li, Prof. Nicholas Fang', dateNote: '' }
  ],
  MEST7419: [
    { term: 1, section: 'A', day: 'TUE', start: '19:00', end: '21:30', venue: 'CPD-LG.10', instructor: 'Dr. Cuiping Zhang', dateNote: '' }
  ],
  MEST7420: [
    { term: 1, section: 'A', day: 'WED', start: '15:00', end: '17:30', venue: '31/F, HK Plaza', instructor: 'Dr. Cuiping Zhang', dateNote: '' }
  ],
  MEST7421: [
    { term: 1, section: 'A', day: 'THU', start: '19:00', end: '21:30', venue: 'KK202', instructor: 'Dr. Cuiping Zhang', dateNote: '' }
  ],
  CIVL6004: [
    { term: 1, section: 'A', day: 'WED', start: '19:00', end: '21:30', venue: 'Lecture Rooms 601A & 601B, MSc Student Commons, 6/F, Pacific Plaza, 418 Des Voeux Road West, Shek Tong Tsui, Hong Kong.', instructor: 'Ir Prof. J. Yang / Prof. Y. Zhao', dateNote: '' }
  ],
  CIVL6006: [
    { term: 1, section: 'A', day: 'MON', start: '19:00', end: '21:30', venue: 'KKLG102', instructor: 'Prof. H.R. Duan', dateNote: '' }
  ],
  CIVL6007: [
    { term: 1, section: 'A', day: 'MON', start: '19:00', end: '21:30', venue: 'LE7', instructor: 'Ir Dr. C.P. Wong', dateNote: '' }
  ],
  CIVL6013: [
    { term: 1, section: 'A', day: 'WED', start: '19:00', end: '21:30', venue: 'Lecture Rooms 801A & 801B, MSc Student Commons, 8/F, Pacific Plaza, 418 Des Voeux Road West, Shek Tong Tsui, Hong Kong.', instructor: 'Ir Prof. A.K.H. Kwan', dateNote: '' }
  ],
  CIVL6026: [
    { term: 1, section: 'A', day: 'THU', start: '19:00', end: '21:30', venue: 'LE7', instructor: 'Ir Prof. S.H. Lo', dateNote: '' }
  ],
  CIVL6053: [
    { term: 1, section: 'A', day: 'FRI', start: '19:00', end: '21:30', venue: 'CYPP2', instructor: 'Prof. X.W. Deng / Dr. Neptune Yu', dateNote: '' }
  ],
  CIVL7019: [
    { term: 1, section: 'A', day: 'FRI', start: '19:00', end: '21:30', venue: 'LE8', instructor: 'Prof. J.T. Ke', dateNote: '' }
  ],
  CIVL7023: [
    { term: 1, section: 'A', day: 'THU', start: '19:00', end: '21:30', venue: 'KKLG102', instructor: 'Prof. X. Li', dateNote: '' }
  ],
  CIVL7024: [
    { term: 1, section: 'A', day: 'MON', start: '19:00', end: '21:30', venue: 'LE8', instructor: 'Prof. X.G. Wang', dateNote: '' }
  ],
  DASE7015: [
    { term: 1, section: '', day: 'MON', start: '19:00', end: '22:00', venue: 'KK201', instructor: 'Mr. Wilson Chow', dateNote: '' },
    { term: 1, section: '', day: 'THU', start: '19:00', end: '22:00', venue: 'LE4', instructor: 'Mr. Wilson Chow', dateNote: '' },
    { term: 2, section: 'C', day: 'THU', start: '19:00', end: '22:00', venue: 'MWT6', instructor: 'Mr. Wilson Chow', dateNote: '' }
  ],
  DASE7020: [
    { term: 1, section: '', day: 'TUE', start: '19:00', end: '22:00', venue: 'MB237', instructor: 'Dr JWC Ng', dateNote: '' },
    { term: 1, section: '', day: 'FRI', start: '10:00', end: '13:00', venue: 'HW103', instructor: 'Dr JWC Ng', dateNote: '' },
    { term: 2, section: 'C', day: 'WED', start: '10:00', end: '13:00', venue: 'CPD-LG.08', instructor: 'Dr JWC Ng', dateNote: '' }
  ],
  DASE7113: [
    { term: 1, section: 'A', day: 'MON', start: '19:00', end: '22:00', venue: 'KK202', instructor: 'Prof. JY Li', dateNote: '' }
  ],
  DASE7119: [
    { term: 1, section: 'A', day: 'WED', start: '14:00', end: '17:00', venue: 'HW106', instructor: 'Dr SH Choi', dateNote: '' },
    { term: 2, section: 'B', day: 'WED', start: '14:00', end: '17:00', venue: 'HW106', instructor: 'Dr SH Choi', dateNote: '' }
  ],
  DASE7137: [
    { term: 1, section: '', day: 'TUE', start: '10:00', end: '13:00', venue: 'HW106', instructor: 'Dr. Leith Chan', dateNote: '' },
    { term: 1, section: '', day: 'FRI', start: '15:00', end: '18:00', venue: 'HW106', instructor: 'Dr. Leith Chan', dateNote: '' }
  ],
  DASE7138: [
    { term: 1, section: 'A', day: 'MON', start: '15:00', end: '18:00', venue: 'LE5', instructor: 'Prof. Calvin Or', dateNote: '' }
  ],
  DASE7140: [
    { term: 1, section: '', day: 'SAT', start: '10:00', end: '13:00', venue: 'KK202', instructor: 'Dr. SJ Qin', dateNote: '' },
    { term: 1, section: '', day: 'SAT', start: '14:30', end: '17:30', venue: 'KK201', instructor: 'Dr. SJ Qin', dateNote: '' },
    { term: 2, section: 'C', day: 'SAT', start: '10:00', end: '13:00', venue: 'MB167', instructor: 'Dr. SJ Qin', dateNote: '' }
  ],
  DASE7141: [
    { term: 1, section: 'A', day: 'THU', start: '10:00', end: '13:00', venue: 'HW103 & HW101 (lab session)', instructor: 'Prof. RY Zhong', dateNote: '' },
    { term: 2, section: 'B', day: 'THU', start: '14:00', end: '17:00', venue: 'HW103 & HW101 (lab session)', instructor: 'Prof. RY Zhong', dateNote: '' }
  ],
  DASE7142: [
    { term: 1, section: 'A', day: 'WED', start: '14:00', end: '17:00', venue: 'HW103', instructor: 'Prof. SC Lin', dateNote: '' },
    { term: 2, section: 'B', day: 'THU', start: '14:00', end: '17:00', venue: 'MSc Student Commons - 801', instructor: 'Prof. SC Lin', dateNote: '' }
  ],
  DASE7143: [
    { term: 1, section: 'A', day: 'MON', start: '10:00', end: '13:00', venue: 'HW101', instructor: 'Prof. SY Hu', dateNote: '' },
    { term: 2, section: 'B', day: 'TUE', start: '10:00', end: '13:00', venue: 'HW101', instructor: 'Prof. SY Hu', dateNote: '' }
  ],
  DASE7154: [
    { term: 2, section: 'A', day: 'FRI', start: '10:00', end: '12:50', venue: 'CYPP3', instructor: '', dates: ['2027-01-08', '2027-01-15'] },
    { term: 2, section: 'A', day: 'MON', start: '10:00', end: '12:50', venue: 'CYCP1', instructor: '', dates: ['2027-01-04', '2027-01-11'] },
    { term: 2, section: 'A', day: 'THU', start: '10:00', end: '12:50', venue: 'KKLG109', instructor: '', dates: ['2027-01-07', '2027-01-14'] },
    { term: 2, section: 'A', day: 'TUE', start: '10:00', end: '12:50', venue: 'CYCP1', instructor: '', dates: ['2027-01-05', '2027-01-12'] },
    { term: 2, section: 'A', day: 'WED', start: '10:00', end: '12:50', venue: 'CYPP3', instructor: '', dates: ['2027-01-06', '2027-01-13'] }
  ],
  DASE7155: [
    { term: 2, section: 'A', day: 'FRI', start: '14:00', end: '16:50', venue: 'CYCP1', instructor: '', dates: ['2027-01-08'] },
    { term: 2, section: 'A', day: 'MON', start: '14:00', end: '16:50', venue: 'CYCP1', instructor: '', dates: ['2027-01-04', '2027-01-11'] },
    { term: 2, section: 'A', day: 'SAT', start: '14:00', end: '16:50', venue: 'CYPP3', instructor: '', dates: ['2027-01-09'] },
    { term: 2, section: 'A', day: 'THU', start: '14:00', end: '16:50', venue: 'CYCP1', instructor: '', dates: ['2027-01-07', '2027-01-14'] },
    { term: 2, section: 'A', day: 'TUE', start: '14:00', end: '16:50', venue: 'CYPP4', instructor: '', dates: ['2027-01-05', '2027-01-12'] },
    { term: 2, section: 'A', day: 'WED', start: '14:00', end: '16:50', venue: 'CYCP1', instructor: '', dates: ['2027-01-06', '2027-01-13'] }
  ],
  DASE7212: [
    { term: 2, section: 'A', day: 'FRI', start: '14:00', end: '16:50', venue: 'CYPP3', instructor: '', dates: ['2027-01-08', '2027-01-15'] },
    { term: 2, section: 'A', day: 'MON', start: '14:00', end: '16:50', venue: 'CYPP3', instructor: '', dates: ['2027-01-04', '2027-01-11'] },
    { term: 2, section: 'A', day: 'THU', start: '14:00', end: '16:50', venue: 'CYPP3', instructor: '', dates: ['2027-01-07', '2027-01-14'] },
    { term: 2, section: 'A', day: 'TUE', start: '14:00', end: '16:50', venue: 'CYCP1', instructor: '', dates: ['2027-01-05', '2027-01-12'] },
    { term: 2, section: 'A', day: 'WED', start: '14:00', end: '16:50', venue: 'CYPP3', instructor: '', dates: ['2027-01-06', '2027-01-13'] }
  ],
  DASE7310: [
    { term: 1, section: 'A', day: 'MON', start: '19:00', end: '22:00', venue: 'KK102', instructor: 'Prof. PC Chen', dateNote: '' }
  ],
  DASE7341: [
    { term: 1, section: 'A', day: 'FRI', start: '19:00', end: '22:00', venue: 'LE4', instructor: 'Mr. N Xu', dateNote: '' },
    { term: 2, section: 'B', day: 'FRI', start: '19:00', end: '22:00', venue: 'KKLG109', instructor: 'Mr. N Xu', dateNote: '' }
  ],
  DASE7501: [
    { term: 1, section: '', day: 'THU', start: '14:00', end: '17:00', venue: 'HW103, HW104B, HW105 & HW106', instructor: 'Prof. HP Chen', dateNote: '' },
    { term: 1, section: '', day: 'THU', start: '19:00', end: '22:00', venue: 'HW103, HW104B, HW105 & HW106', instructor: 'Prof. HP Chen', dateNote: '' },
    { term: 2, section: 'C', day: 'THU', start: '10:00', end: '13:00', venue: 'HW103 & HW104A & B, HW105 & HW106', instructor: 'Prof. HP Chen', dateNote: '' }
  ],
  DASE7502: [
    { term: 1, section: '', day: 'TUE', start: '15:00', end: '18:00', venue: 'HW101 & HW104A & B', instructor: 'Prof. J Liu', dateNote: '' },
    { term: 1, section: '', day: 'FRI', start: '10:00', end: '13:00', venue: 'HW101 & HW104A & B', instructor: 'Prof. J Liu', dateNote: '' },
    { term: 2, section: 'C', day: 'TUE', start: '19:00', end: '22:00', venue: 'HW101 & HW104A & B', instructor: 'Prof. J Liu', dateNote: '' }
  ],
  DASE7503: [
    { term: 1, section: '', day: 'MON', start: '15:00', end: '18:00', venue: 'HW104A & B, HW105 & HW106', instructor: 'Dr. HH Cheung', dateNote: '' },
    { term: 1, section: '', day: 'THU', start: '10:00', end: '13:00', venue: 'HW104 A & B, HW105 & HW106', instructor: 'Dr. HH Cheung', dateNote: '' },
    { term: 2, section: 'C', day: 'MON', start: '15:00', end: '18:00', venue: 'HW104A & B, HW105 & HW106', instructor: 'Dr. HH Cheung', dateNote: '' }
  ],
  DASE7506: [
    { term: 1, section: 'A', day: 'WED', start: '19:00', end: '22:00', venue: 'LE2', instructor: 'Prof. JY Chen', dateNote: '' }
  ],
  DASE7507: [
    { term: 1, section: 'A', day: 'WED', start: '10:00', end: '13:00', venue: 'MWT7', instructor: 'Dr X Ma', dateNote: '' }
  ],
  DASE7508: [
    { term: 1, section: 'A', day: 'TUE', start: '19:00', end: '22:00', venue: 'KK202', instructor: 'Prof. SN Liu', dateNote: '' }
  ],
  DASE7509: [
    { term: 1, section: 'A', day: 'TUE', start: '10:00', end: '13:00', venue: 'HW103 & HW104A & B', instructor: 'Prof. Y Xu', dateNote: '' }
  ],
  DASE7902: [
    { term: 1, section: 'A', day: 'THU', start: '19:00', end: '22:00', venue: 'MB201', instructor: 'Mr. Bill Chan', dateNote: '' },
    { term: 2, section: 'B', day: 'MON', start: '15:00', end: '18:00', venue: 'HW103', instructor: 'Mr. Bill Chan', dateNote: '' }
  ],
  ELEC6008: [
    { term: 1, section: 'A', day: 'WED', start: '13:00', end: '16:00', venue: 'Lecture room 1&2, MSc Student Commons, 8/F, Pacific Plaza, 418 Des Voeux Road West, Sai Ying Pun', instructor: 'Dr Andrew HC Wu', dateNote: '' }
  ],
  ELEC6026: [
    { term: 1, section: 'A', day: 'THU', start: '19:00', end: '22:00', venue: 'KB223', instructor: 'Prof SC Chan', dateNote: '' }
  ],
  ELEC6027: [
    { term: 1, section: 'A', day: 'WED', start: '19:00', end: '21:30', venue: 'CYCP1', instructor: 'Dr Albert TL Lee', dateNote: '' }
  ],
  ELEC6036: [
    { term: 1, section: 'A', day: 'SAT', start: '09:00', end: '12:00', venue: 'CYPP3', instructor: 'Dr Vincent WL Tam', dateNote: '' }
  ],
  ELEC6063: [
    { term: 1, section: 'A', day: 'THU', start: '13:00', end: '15:30', venue: 'Lecture room 1, MSc Student Commons, 6/F, Pacific Plaza, 418 Des Voeux Road West, Sai Ying Pun', instructor: 'Prof. Wallace CH Choy', dateNote: '' }
  ],
  ELEC6080: [
    { term: 1, section: 'A', day: 'FRI', start: '13:00', end: '16:00', venue: 'CBA', instructor: 'Mr Vincent Wong', dateNote: '' },
    { term: 1, section: 'B', day: 'FRI', start: '19:00', end: '22:00', venue: 'CBA', instructor: 'Mr Vincent Wong', dateNote: '' }
  ],
  ELEC6081: [
    { term: 1, section: 'A', day: 'TUE', start: '09:00', end: '12:00', venue: 'RHT', instructor: 'Dr Andrew HC Wu', dateNote: '' }
  ],
  ELEC6085: [
    { term: 1, section: 'A', day: 'WED', start: '19:00', end: '22:00', venue: 'KB132', instructor: 'Ir Patrick YC Yeung', dateNote: '' }
  ],
  ELEC6095: [
    { term: 1, section: 'A', day: 'MON', start: '19:00', end: '22:00', venue: 'LE5', instructor: 'Dr KH Lam / Prof Jin Zhong', dateNote: '' }
  ],
  ELEC6097: [
    { term: 1, section: 'A', day: 'THU', start: '16:00', end: '18:30', venue: 'MW103', instructor: 'Prof Lawrence K Yeung', dateNote: '' }
  ],
  ELEC6099: [
    { term: 1, section: 'A', day: 'MON', start: '16:00', end: '18:30', venue: 'MBG07', instructor: 'Dr Qunsong Zeng', dateNote: '' }
  ],
  ELEC6103: [
    { term: 1, section: 'A', day: 'FRI', start: '16:00', end: '19:00', venue: 'CBA', instructor: 'Mr Richard CK Pang', dateNote: '' }
  ],
  ELEC7011: [
    { term: 1, section: 'A', day: 'MON', start: '11:00', end: '13:30', venue: 'TBC', instructor: 'Prof Yi Wang', dateNote: '' },
    { term: 1, section: 'B', day: 'TUE', start: '19:00', end: '21:30', venue: 'CYPP3', instructor: 'Prof Yi Wang', dateNote: '' }
  ],
  ELEC7013: [
    { term: 1, section: 'A', day: 'SAT', start: '09:00', end: '12:00', venue: 'CPD-3.15', instructor: 'Ir Prof Paul WY Poon / Ir CC Ngan', dateNote: '' }
  ],
  ELEC7029: [
    { term: 1, section: 'A', day: 'TUE', start: '19:30', end: '22:00', venue: 'CBA', instructor: 'Dr David CW Ng', dateNote: '' },
    { term: 1, section: 'B', day: 'FRI', start: '19:30', end: '22:00', venue: 'Lecture room 1, MSc Student Commons, 8/F, Pacific Plaza, 418 Des Voeux Road West, Sai Ying Pun', instructor: 'Dr David CW Ng', dateNote: '' }
  ],
  ELEC7043: [
    { term: 1, section: 'A', day: 'TUE', start: '13:00', end: '16:00', venue: 'Lecture room 1, MSc Student Commons, 8/F, Pacific Plaza, 418 Des Voeux Road West, Sai Ying Pun', instructor: 'Prof Xiaojuan Qi', dateNote: '' },
    { term: 1, section: 'C', day: 'TUE', start: '13:00', end: '16:00', venue: 'Lecture room 1&2, MSc Student Commons, 6/F, Pacific Plaza, 418 Des Voeux Road West, Sai Ying Pun', instructor: 'TBC', dateNote: '' }
  ],
  ELEC7082: [
    { term: 1, section: 'A', day: 'MON', start: '19:00', end: '22:00', venue: 'CPD-LG.10', instructor: 'Dr Joch Z Lin', dateNote: '' },
    { term: 2, section: 'B', day: 'MON', start: '10:00', end: '13:00', venue: 'Lecture room 1&2, MSc Student Commons, 8/F, Pacific Plaza, 418 Des Voeux Road West, Sai Ying Pun', instructor: 'Prof. Edward PK Tsang', dates: ['2027-02-22', '2027-03-01', '2027-03-15', '2027-03-22'] },
    { term: 2, section: 'C', day: 'TUE', start: '19:00', end: '22:00', venue: 'MWT1', instructor: 'Prof. Edward PK Tsang', dates: ['2027-02-16', '2027-02-23', '2027-03-02', '2027-03-23', '2027-03-30'] },
    { term: 2, section: 'B', day: 'THU', start: '10:00', end: '13:00', venue: 'Lecture room 1&2, MSc Student Commons, 6/F, Pacific Plaza, 418 Des Voeux Road West, Sai Ying Pun', instructor: 'Prof. Edward PK Tsang', dates: ['2027-02-18', '2027-02-25', '2027-03-04', '2027-03-18', '2027-03-25', '2027-04-01'] },
    { term: 2, section: 'C', day: 'FRI', start: '19:00', end: '22:00', venue: 'Lecture room 1&2, MSc Student Commons, 8/F, Pacific Plaza, 418 Des Voeux Road West, Sai Ying Pun', instructor: 'Prof. Edward PK Tsang', dates: ['2027-02-19', '2027-02-26', '2027-03-05', '2027-03-19', '2027-04-02'] }
  ],
  ELEC7084: [
    { term: 1, section: 'A', day: 'WED', start: '09:00', end: '11:30', venue: 'MW325', instructor: 'Dr Victor CS Lee', dateNote: '' }
  ],
  ELEC7402: [
    { term: 1, section: 'A', day: 'TUE', start: '19:00', end: '21:30', venue: 'MB142', instructor: 'Dr Herman TW Ching', dateNote: '' }
  ],
  ELEC7403: [
    { term: 1, section: 'A', day: 'SAT', start: '15:00', end: '18:00', venue: 'CPD-3.15', instructor: 'Dr Jason Chow', dateNote: '' }
  ],
  ELEC7404: [
    { term: 1, section: 'A', day: 'THU', start: '19:00', end: '22:00', venue: 'KB132', instructor: 'Dr KM Leung', dateNote: '' }
  ],
  ELEC7467: [
    { term: 1, section: 'A', day: 'SAT', start: '12:00', end: '15:00', venue: 'CPD-2.45', instructor: 'Ir Prof FC Chan', dateNote: '' }
  ],
  ELEC7469: [
    { term: 1, section: 'A', day: 'FRI', start: '19:00', end: '22:00', venue: 'CYPP3', instructor: 'Dr Daniel YC Cheng', dateNote: '' }
  ],
  EMEE6002: [
    { term: 1, section: 'A', day: 'TUE', start: '19:00', end: '21:30', venue: 'CYCC501', instructor: 'Dr Wilton WT Fok / Dr Albert TL Lee', dateNote: '' },
    { term: 1, section: 'B', day: 'FRI', start: '14:00', end: '18:00', venue: 'TBC (HKU Shenzhen Qianhai campus)', instructor: 'Dr Wilton WT Fok / Dr Albert TL Lee', dateNote: '23.10.2026, 30.10.2026, 06.11.2026, 13.11.2026' },
    { term: 1, section: 'B', day: 'FRI', start: '16:00', end: '18:00', venue: 'Lecture room 1&2, MSc Student Commons, 8/F, Pacific Plaza, 418 Des Voeux Road West, Sai Ying Pun', instructor: 'Dr Wilton WT Fok / Dr Albert TL Lee', dateNote: '20.11.2026' },
    { term: 1, section: 'B', day: 'SAT', start: '09:00', end: '13:00', venue: 'TBC (HKU Shenzhen Qianhai campus)', instructor: 'Dr Wilton WT Fok / Dr Albert TL Lee', dateNote: '24.10.2026, 31.10.2026, 14.11.2026' },
    { term: 2, section: 'C', day: 'TUE', start: '16:00', end: '18:30', venue: 'Lecture room 1&2, MSc Student Commons, 6/F, Pacific Plaza, 418 Des Voeux Road West, Sai Ying Pun', instructor: 'Dr Wilton WT Fok / Dr Albert TL Lee', dateNote: '' }
  ],
  EMEE6005: [
    { term: 1, section: 'A', day: 'FRI', start: '19:00', end: '21:30', venue: 'MB217', instructor: 'Dr Match WL Ko', dateNote: '' }
  ],
  EMEE6007: [
    { term: 1, section: 'A', day: 'TUE', start: '19:00', end: '21:30', venue: 'MWT7', instructor: 'Dr WWH Ching / Dr Raymond CL Fong', dateNote: '' }
  ],
  EMEE6011: [
    { term: 1, section: 'A', day: 'MON', start: '19:00', end: '21:30', venue: 'CPD-4.17', instructor: 'Prof Anthony HW Choi', dateNote: '' }
  ],
  EMEE7013: [
    { term: 1, section: 'A', day: 'SAT', start: '09:00', end: '12:00', venue: 'CPD-3.15', instructor: 'Ir Prof Paul WY Poon / Ir CC Ngan', dateNote: '' }
  ],
  ICES7001: [
    { term: 1, section: 'A', day: 'MON', start: '09:00', end: '12:00', venue: 'Lecture room 1, MSc Student Commons, 8/F, Pacific Plaza, 418 Des Voeux Road West, Sai Ying Pun', instructor: 'Prof Tianshuo Zhao', dateNote: '' }
  ],
  ICES7008: [
    { term: 1, section: 'A', day: 'SAT', start: '09:00', end: '12:00', venue: 'KKLG103', instructor: 'Prof Ziyang Gao', dateNote: '' }
  ],
  ICES7009: [
    { term: 1, section: 'A', day: 'TUE', start: '13:00', end: '16:00', venue: 'Lecture room 2, MSc Student Commons, 8/F, Pacific Plaza, 418 Des Voeux Road West, Sai Ying Pun', instructor: 'Prof Chao Xiang', dateNote: '' }
  ],
  MEBS6001: [
    { term: 1, section: 'A', day: 'WED', start: '19:00', end: '22:00', venue: 'CYPP3', instructor: 'Dr Tsz Wood Ching', dateNote: '' }
  ],
  MEBS6002: [
    { term: 1, section: 'A', day: 'MON', start: '19:00', end: '22:00', venue: 'CYCP1', instructor: 'Ir KF Chan / Dr Edward WC Lo', dateNote: '' }
  ],
  MEBS6014: [
    { term: 1, section: 'A', day: 'SAT', start: '10:00', end: '13:00', venue: 'KB223', instructor: 'Ir YW Lam', dateNote: '' }
  ],
  MEBS6015: [
    { term: 1, section: 'A', day: 'TUE', start: '19:00', end: '22:00', venue: 'KB223', instructor: 'Prof Y Li', dateNote: '' }
  ],
  MEBS6019: [
    { term: 1, section: 'A', day: 'THU', start: '19:00', end: '22:00', venue: 'CPD-2.42', instructor: 'Dr KH Lam', dateNote: '' }
  ],
  MEBS7013: [
    { term: 1, section: 'A', day: 'FRI', start: '19:00', end: '22:00', venue: 'Lecture room 1, MSc Student Commons, 6/F, Pacific Plaza, 418 Des Voeux Road West, Sai Ying Pun', instructor: 'Dr MY Ng', dateNote: '' }
  ],
  COMP7103: [
    { term: 1, section: 'A', day: 'SAT', start: '14:00', end: '16:30', venue: 'MWT2', instructor: 'Prof. Ben Kao', dateNote: '5 September 2026, 12 September 2026, 19 September 2026, 3 October 2026, 10 October 2026, 17 October 2026, 31 October 2026, 7 November 2026, 14 November 2026, 21 November 2026, 28 November 2026' },
    { term: 1, section: 'A', day: 'MON', start: '19:00', end: '21:30', venue: 'CPD-3.28', instructor: 'Prof. Ben Kao', dateNote: '12 October 2026' }
  ],
  COMP7309: [
    { term: 1, section: 'A', day: 'WED', start: '19:00', end: '22:00', venue: 'MWT1', instructor: 'Dr. Daniel Ebler', dateNote: '2 September 2026, 9 September 2026, 16 September 2026, 23 September 2026, 30 September 2026, 7 October 2026, 21 October 2026, 28 October 2026, 4 November 2026, 11 November 2026' }
  ],
  COMP7506: [
    { term: 1, section: 'A', day: 'THU', start: '19:00', end: '22:00', venue: 'CYPP2', instructor: 'Dr. TW Chim', dateNote: '3 September 2026, 10 September 2026, 17 September 2026, 24 September 2026, 8 October 2026, 22 October 2026, 29 October 2026, 5 November 2026, 12 November 2026, 19 November 2026' }
  ],
  COMP7507: [
    { term: 1, section: 'A', day: 'SAT', start: '14:00', end: '17:00', venue: 'KB223', instructor: 'Dr. Loretta Choi', dateNote: '5 September 2026, 19 September 2026, 3 October 2026, 10 October 2026, 17 October 2026, 31 October 2026, 7 November 2026, 14 November 2026, 21 November 2026, 28 November 2026' },
    { term: 2, section: 'B', day: 'SAT', start: '14:00', end: '17:00', venue: 'KK102', instructor: 'Dr. Loretta Choi', dates: ['2027-01-30', '2027-02-13', '2027-02-20', '2027-02-27', '2027-03-06', '2027-03-20', '2027-04-03', '2027-04-10', '2027-04-17', '2027-04-24'] }
  ],
  COMP7508: [
    { term: 1, section: 'A', day: 'FRI', start: '19:00', end: '22:00', venue: 'MWT2', instructor: 'Prof. Taku Koruma', dateNote: '4 September 2026, 18 September 2026, 25 September 2026, 2 October 2026, 9 October 2026, 30 October 2026, 6 November 2026, 13 November 2026, 20 November 2026, 27 November 2026' }
  ],
  COMP7802: [
    { term: 1, section: 'A', day: 'MON', start: '19:00', end: '22:00', venue: 'HW312', instructor: 'Dr. C.D. Shum', dateNote: '7 September 2026, 14 September 2026, 21 September 2026, 28 September 2026, 5 October 2026, 26 October 2026, 2 November 2026, 9 November 2026, 16 November 2026, 23 November 2026' }
  ],
  COMP7906: [
    { term: 1, section: 'A', day: 'TUE', start: '19:00', end: '22:00', venue: 'MWT1', instructor: 'Dr. Russell Yiu', dateNote: '1 September 2026, 8 September 2026, 15 September 2026, 22 September 2026, 29 September 2026, 6 October 2026, 20 October 2026, 27 October 2026, 3 November 2026, 10 November 2026' }
  ],
  COMP7104: [
    { term: 1, section: 'A', day: 'SAT', start: '14:00', end: '17:00', venue: 'CYCP1', instructor: 'Prof. Bogdan Cautis', dateNote: '17 October 2026, 31 October 2026, 7 November 2026, 14 November 2026, 21 November 2026' },
    { term: 1, section: 'A', day: 'SUN', start: '14:00', end: '17:00', venue: 'CYPP4', instructor: 'Prof. Bogdan Cautis', dateNote: '18 October 2026, 1 November 2026, 8 November 2026, 15 November 2026, 22 November 2026' }
  ],
  // ============ 必修培训活动(非学分,按学院公布的具体日期开展) ============
  // dates: 场次的实际上课日期;课表与日历导出按日期逐次生成,不做每周循环
  ENGWSHOP: [
    { term: 1, section: 'DW and PS 1', day: 'TUE', start: '16:00', end: '18:30', venue: '3113 & 3114, 31/F, Hong Kong Plaza', instructor: '', dates: ['2026-09-15', '2026-09-22', '2026-09-29'] },
    { term: 1, section: 'DW and PS 2', day: 'TUE', start: '16:00', end: '18:30', venue: '3113 & 3114, 31/F, Hong Kong Plaza', instructor: '', dates: ['2026-10-20', '2026-10-27', '2026-11-03'] },
    { term: 1, section: 'DW and PS 3', day: 'TUE', start: '16:00', end: '18:30', venue: '3113 & 3114, 31/F, Hong Kong Plaza', instructor: '', dates: ['2026-11-10', '2026-11-17', '2026-11-24'] },
    { term: 1, section: 'DW and PS 4', day: 'THU', start: '10:00', end: '12:30', venue: '3113 & 3114, 31/F, Hong Kong Plaza', instructor: '', dates: ['2026-09-17', '2026-09-24', '2026-10-08'] },
    { term: 1, section: 'DW and PS 5', day: 'THU', start: '10:00', end: '12:30', venue: '3113 & 3114, 31/F, Hong Kong Plaza', instructor: '', dates: ['2026-10-22', '2026-10-29', '2026-11-05'] },
    { term: 1, section: 'DW and PS 6', day: 'SAT', start: '10:00', end: '12:30', venue: '3113 & 3114, 31/F, Hong Kong Plaza', instructor: '', dates: ['2026-10-31', '2026-11-07', '2026-11-14'] }
  ],
  'LABSAFE-L': [
    { term: 1, section: 'Lecture 1', day: 'THU', start: '14:00', end: '16:00', venue: '31/F, HK Plaza', instructor: '', dates: ['2026-09-17'] },
    { term: 1, section: 'Lecture 2', day: 'FRI', start: '10:30', end: '12:30', venue: '31/F, HK Plaza', instructor: '', dates: ['2026-09-18'] },
    { term: 1, section: 'Lecture 3', day: 'MON', start: '16:00', end: '18:00', venue: '31/F, HK Plaza', instructor: '', dates: ['2026-09-21'] },
    { term: 1, section: 'Lecture 4', day: 'TUE', start: '10:30', end: '12:30', venue: '31/F, HK Plaza', instructor: '', dates: ['2026-09-22'] },
    { term: 1, section: 'Lecture 5', day: 'WED', start: '10:00', end: '12:00', venue: '31/F, HK Plaza', instructor: '', dates: ['2026-09-23'] },
    { term: 1, section: 'Lecture 6', day: 'THU', start: '17:00', end: '19:00', venue: '31/F, HK Plaza', instructor: '', dates: ['2026-09-24'] },
    { term: 1, section: 'Lecture 7', day: 'MON', start: '16:00', end: '18:00', venue: '31/F, HK Plaza', instructor: '', dates: ['2026-09-28'] },
    { term: 1, section: 'Lecture 8', day: 'TUE', start: '10:30', end: '12:30', venue: '31/F, HK Plaza', instructor: '', dates: ['2026-09-29'] },
    { term: 1, section: 'Lecture 9', day: 'WED', start: '10:00', end: '12:00', venue: '31/F, HK Plaza', instructor: '', dates: ['2026-09-30'] },
    { term: 1, section: 'Lecture 10', day: 'FRI', start: '14:00', end: '16:00', venue: '31/F, HK Plaza', instructor: '', dates: ['2026-10-02'] },
    { term: 1, section: 'Lecture 11', day: 'MON', start: '17:00', end: '19:00', venue: '31/F, HK Plaza', instructor: '', dates: ['2026-10-05'] },
    { term: 1, section: 'Lecture 12', day: 'TUE', start: '18:00', end: '20:00', venue: '31/F, HK Plaza', instructor: '', dates: ['2026-10-06'] },
    { term: 1, section: 'Lecture 13', day: 'WED', start: '10:00', end: '12:00', venue: '31/F, HK Plaza', instructor: '', dates: ['2026-10-07'] },
    { term: 1, section: 'Lecture 14', day: 'THU', start: '18:00', end: '20:00', venue: '31/F, HK Plaza', instructor: '', dates: ['2026-10-08'] },
    { term: 1, section: 'Lecture 15', day: 'FRI', start: '14:00', end: '16:00', venue: '31/F, HK Plaza', instructor: '', dates: ['2026-10-09'] }
  ],
  'LABSAFE-E': [
    { term: 1, section: 'Exam 1', day: 'SAT', start: '13:00', end: '14:00', venue: 'MWT1', instructor: '', dates: ['2026-10-03'] },
    { term: 1, section: 'Exam 2', day: 'TUE', start: '18:30', end: '19:30', venue: 'LE1', instructor: '', dates: ['2026-10-13'] },
    { term: 1, section: 'Exam 3', day: 'THU', start: '18:30', end: '19:30', venue: 'LE1', instructor: '', dates: ['2026-10-15'] },
    { term: 1, section: 'Exam 4', day: 'SAT', start: '10:30', end: '11:30', venue: 'LE4', instructor: '', dates: ['2026-10-17'] },
    { term: 1, section: 'Exam 5', day: 'SAT', start: '12:30', end: '13:30', venue: 'LE1', instructor: '', dates: ['2026-10-17'] }
  ],
  URBA6009: [
    { term: 2, section: 'A', day: 'MON', start: '15:00', end: '17:00', venue: 'LE1', instructor: 'Dr. Jun Ma', dateNote: '' },
    { term: 2, section: 'A', day: 'WED', start: '15:00', end: '17:00', venue: 'TT403', instructor: 'Dr. Jun Ma', dateNote: '' }
  ],
  URBA6002: [
    { term: 2, section: 'A', day: 'MON', start: '15:00', end: '17:00', venue: 'LE1', instructor: 'Prof. Zhan Zhao, Dr. Jun Ma', dateNote: '' },
    { term: 2, section: 'A', day: 'WED', start: '15:00', end: '17:00', venue: 'TT403', instructor: 'Prof. Zhan Zhao, Dr. Jun Ma', dateNote: '' }
  ],
  TDLL6333: [
    { term: 2, section: 'A', day: 'MON', start: '18:30', end: '21:30', venue: 'Room 104, Runme Shaw Building', instructor: 'Mr Thomas Underwood', dateNote: '' }
  ],
  TDLL6332: [
    { term: 2, section: 'A', day: 'TUE', start: '18:30', end: '21:30', venue: 'Room 206, Runme Shaw Building', instructor: 'Dr. Chad Kwong', dateNote: '' }
  ],
  MEST7422: [
    { term: 2, section: 'A', day: 'TUE', start: '19:00', end: '21:30', venue: 'KK102', instructor: 'Dr. Cuiping Zhang', dateNote: '' }
  ],
  MEST7416: [
    { term: 2, section: 'A', day: 'SAT', start: '10:00', end: '12:30', venue: 'KK101', instructor: 'Dr. Cuiping Zhang', dateNote: '' }
  ],
  MEST7414: [
    { term: 2, section: 'A', day: 'THU', start: '19:00', end: '21:30', venue: 'KK101', instructor: 'Professor Lizhi Xu, Prof. W.D. Li', dateNote: '' }
  ],
  MEST7413: [
    { term: 2, section: 'A', day: 'WED', start: '19:00', end: '21:30', venue: 'LE5', instructor: 'Dr. Junqiu Zhang', dateNote: '' }
  ],
  MECH7028: [
    { term: 2, section: 'A/B', day: 'TUE', start: '19:00', end: '21:30', venue: '801A + 801B, MSc Student Commons', instructor: 'Prof. Chuyu Wei', dateNote: '' }
  ],
  MECH7027: [
    { term: 2, section: 'A', day: 'WED', start: '16:00', end: '18:30', venue: '31/F, HK Plaza', instructor: 'Prof. Weixin Song', dateNote: '' }
  ],
  MECH7023: [
    { term: 2, section: 'A/B', day: 'THU', start: '15:00', end: '17:30', venue: 'WLGH', instructor: 'Prof. Weixin Song', dateNote: '' }
  ],
  MECH7017: [
    { term: 2, section: 'A/B', day: 'MON', start: '19:00', end: '21:30', venue: 'LE2', instructor: 'Prof. Liuping Wang', dateNote: '' }
  ],
  MECH7015: [
    { term: 2, section: 'A/B', day: 'SAT', start: '14:00', end: '16:30', venue: 'MWT2', instructor: 'Dr. K. M. Leung', dateNote: '' }
  ],
  MECH7011: [
    { term: 2, section: 'A/B', day: 'WED', start: '19:00', end: '21:30', venue: 'CPD-LG.10', instructor: 'Prof. Chuyu Wei, Prof. Zhou Yihao', dateNote: '' }
  ],
  MEBS7015: [
    { term: 2, section: 'A', day: 'FRI', start: '19:00', end: '22:00', venue: 'LE6', instructor: 'Dr MY Ng', dateNote: '' }
  ],
  MEBS7012: [
    { term: 2, section: 'A', day: 'SAT', start: '14:00', end: '17:00', venue: 'LE8', instructor: 'Ir YW Lam', dateNote: '' }
  ],
  MEBS7010: [
    { term: 2, section: 'A', day: 'MON', start: '19:00', end: '22:00', venue: 'LE7', instructor: 'Dr TP So', dates: ['2027-01-18', '2027-01-25', '2027-02-01', '2027-04-12', '2027-04-19', '2027-04-26'] },
    { term: 2, section: 'A', day: 'SAT', start: '10:00', end: '13:00', venue: 'Online', instructor: 'Dr TP So', dates: ['2027-02-20', '2027-02-27', '2027-03-06', '2027-03-20'] }
  ],
  MEBS6016: [
    { term: 2, section: 'A', day: 'THU', start: '19:00', end: '22:00', venue: 'CYPP2', instructor: 'Dr WH Ching', dateNote: '' }
  ],
  MEBS6003: [
    { term: 2, section: 'A', day: 'TUE', start: '19:00', end: '22:00', venue: 'CYPP3', instructor: 'Ir KF Chan / Ir CS Ho', dateNote: '' }
  ],
  MEBS6000: [
    { term: 2, section: 'A', day: 'WED', start: '19:00', end: '22:00', venue: 'CYPP4', instructor: 'Dr CM Hui', dateNote: '' }
  ],
  LATX7526: [
    { term: 2, section: 'A', day: 'THU', start: '16:00', end: '19:00', venue: 'CYPP4', instructor: 'Prof. Penghao Duan', dateNote: '' }
  ],
  LATX7524: [
    { term: 2, section: 'A', day: 'MON', start: '13:00', end: '15:30', venue: 'CYPP3', instructor: 'Prof. Chuyu Wei, Prof. K.Y. Chan', dateNote: '' }
  ],
  LATX7519: [
    { term: 2, section: 'A', day: 'WED', start: '16:00', end: '18:30', venue: '801A + 801B, MSc Student Commons', instructor: 'Dr Alex Zhicheng Huang (Law)', dateNote: '' }
  ],
  LATX7515: [
    { term: 2, section: 'A', day: 'TUE', start: '16:00', end: '18:30', venue: '801A + 801B, MSc Student Commons', instructor: 'Dr. Ming Wang, Prof. Zhiqiang Li', dateNote: '' }
  ],
  IDAT7225: [
    { term: 2, section: 'A', day: 'WED', start: '19:00', end: '21:30', venue: 'KK102', instructor: 'Prof. Zhongliang Jiang', dateNote: '' }
  ],
  IDAT7221: [
    { term: 2, section: 'A', day: 'MON', start: '19:00', end: '21:30', venue: 'CPD-LG.09', instructor: 'Dr. C.K. Chan', dateNote: '' }
  ],
  IDAT7218: [
    { term: 2, section: 'A', day: 'THU', start: '14:00', end: '16:30', venue: '31/F, HK Plaza', instructor: 'Dr. Z. Ali', dateNote: '' }
  ],
  IDAT7214: [
    { term: 2, section: 'A', day: 'FRI', start: '15:00', end: '17:30', venue: 'CBA', instructor: 'Dr. Z. Ali', dateNote: '' }
  ],
  ICES7010: [
    { term: 2, section: 'A', day: 'MON', start: '18:00', end: '18:50', venue: 'LE9', instructor: 'Prof. Shiming Zhang', dateNote: '' },
    { term: 2, section: 'A', day: 'WED', start: '09:00', end: '10:50', venue: 'LE9', instructor: 'Prof. Shiming Zhang', dateNote: '' }
  ],
  ICES7006: [
    { term: 2, section: 'A', day: 'WED', start: '13:00', end: '15:30', venue: 'MB103', instructor: 'Prof. Can Li', dateNote: '' }
  ],
  ICES7005: [
    { term: 2, section: 'A', day: 'TUE', start: '13:00', end: '16:00', venue: 'Lecture room 1, MSc Student Commons, 8/F, Pacific Plaza, 418 Des Voeux Road West, Sai Ying Pun', instructor: 'Prof. Qiang Li', dateNote: '' }
  ],
  ICES7004: [
    { term: 2, section: 'A', day: 'TUE', start: '19:00', end: '22:00', venue: 'Lecture room 2, MSc Student Commons, 8/F, Pacific Plaza, 418 Des Voeux Road West, Sai Ying Pun', instructor: 'Dr Albert TL Lee / Dr David CW Ng', dateNote: '' },
    { term: 2, section: 'B', day: 'TUE', start: '19:00', end: '22:00', venue: 'Lecture room 2, MSc Student Commons, 6/F, Pacific Plaza, 418 Des Voeux Road West, Sai Ying Pun', instructor: 'Dr Albert TL Lee / Dr David CW Ng', dateNote: '' }
  ],
  ICES7003: [
    { term: 2, section: 'A', day: 'MON', start: '13:00', end: '16:00', venue: 'Lecture room 1, MSc Student Commons, 8/F, Pacific Plaza, 418 Des Voeux Road West, Sai Ying Pun', instructor: 'Prof. Darong Hunag', dateNote: '' }
  ],
  ICES7002: [
    { term: 2, section: 'A', day: 'FRI', start: '19:30', end: '22:00', venue: 'Lecture room 1&2, MSc Student Commons, 6/F, Pacific Plaza, 418 Des Voeux Road West, Sai Ying Pun', instructor: 'Dr David CW Ng', dateNote: '' }
  ],
  EMEE7014: [
    { term: 2, section: 'A', day: 'THU', start: '19:00', end: '22:00', venue: 'EH102', instructor: 'Ir KF Chan / Ir Dr George CK Wong', dateNote: '' }
  ],
  EMEE6010: [
    { term: 2, section: 'A', day: 'MON', start: '19:00', end: '22:00', venue: 'LE3', instructor: 'Dr KH Lam', dateNote: '' }
  ],
  EMEE6006: [
    { term: 2, section: 'A', day: 'THU', start: '19:00', end: '21:30', venue: 'MW103', instructor: 'Prof. PCY Chow / Prof. Dong-Myeong Shin', dateNote: '' }
  ],
  EMEE6004: [
    { term: 2, section: 'A', day: 'TUE', start: '19:00', end: '21:30', venue: 'CPD-LG.10', instructor: 'Dr Raymond CL Fong / Prof. KY Chan', dateNote: '' }
  ],
  ELEC7470: [
    { term: 2, section: 'A', day: 'FRI', start: '19:00', end: '22:00', venue: 'MB237', instructor: 'Dr Daniel YC Cheng', dateNote: '' }
  ],
  ELEC7466: [
    { term: 2, section: 'B', day: 'WED', start: '19:00', end: '22:00', venue: 'Lecture room 1a&b, MSc Student Commons, 6/F, Pacific Plaza, 418 Des Voeux Road West, Sai Ying Pun', instructor: 'Dr Jason Chow', dateNote: '' },
    { term: 2, section: 'A', day: 'SAT', start: '13:00', end: '16:00', venue: 'EH101', instructor: 'Dr Edward WC Lo', dateNote: '' }
  ],
  ELEC7456: [
    { term: 2, section: 'A', day: 'WED', start: '19:00', end: '22:00', venue: 'EH101', instructor: 'Ir Prof. Geoffrey L Chan / Dr Edward WC Lo', dateNote: '' }
  ],
  ELEC7408: [
    { term: 2, section: 'A', day: 'TUE', start: '19:00', end: '21:30', venue: 'LE8', instructor: 'Ir CL Leung / Dr Andrew HC Wu', dateNote: '' }
  ],
  ELEC7405: [
    { term: 2, section: 'A', day: 'THU', start: '19:00', end: '22:00', venue: 'LE9', instructor: 'Dr KM Leung', dateNote: '' }
  ],
  ELEC7089: [
    { term: 2, section: 'A', day: 'TUE', start: '19:00', end: '21:30', venue: 'KKLG106', instructor: 'Dr Vincent WL Tam', dateNote: '' }
  ],
  ELEC7088: [
    { term: 2, section: 'A', day: 'FRI', start: '16:00', end: '18:30', venue: 'KK201 KK202', instructor: 'Dr Wilton WT Fok / Ms Carol Y Chen / Mr HH Au-yeung', dates: ['2027-03-12'] }
  ],
  ELEC7085: [
    { term: 2, section: 'A', day: 'TUE', start: '19:00', end: '21:30', venue: 'MWT5', instructor: 'Dr Jacky CW Lam', dateNote: '' }
  ],
  ELEC7083: [
    { term: 2, section: 'A', day: 'TUE', start: '16:00', end: '18:30', venue: 'MWT5', instructor: 'Prof. Edith CH Ngai', dateNote: '' }
  ],
  DASE7505: [
    { term: 2, section: 'A', day: 'WED', start: '10:00', end: '13:00', venue: 'MWT7', instructor: 'Prof. C Sun', dateNote: '' }
  ],
  DASE7504: [
    { term: 2, section: 'A', day: 'MON', start: '10:00', end: '13:00', venue: 'HW103 & HW104B', instructor: 'Dr. Benny Lo', dateNote: '' }
  ],
  DASE7337: [
    { term: 2, section: 'A', day: 'MON', start: '19:00', end: '22:00', venue: 'KKLG109', instructor: 'Prof. Y Cheng', dateNote: '' }
  ],
  DASE7251: [
    { term: 2, section: 'A', day: 'TUE', start: '19:00', end: '22:00', venue: 'KK202', instructor: 'Mr. D Meyer', dateNote: '' }
  ],
  DASE7222: [
    { term: 2, section: 'A', day: 'THU', start: '10:00', end: '13:00', venue: 'MSc Student Commons - 801', instructor: 'Prof. FN Zhang', dateNote: '' }
  ],
  DASE7158: [
    { term: 2, section: 'A', day: 'FRI', start: '14:00', end: '17:00', venue: 'HW106', instructor: 'Prof. X Li', dateNote: '' }
  ],
  DASE7128: [
    { term: 2, section: 'A', day: 'FRI', start: '10:00', end: '13:00', venue: 'HW103', instructor: 'Prof. CKL Or', dateNote: '' }
  ],
  COMP7903: [
    { term: 2, section: 'A', day: 'TUE', start: '19:00', end: '22:00', venue: 'LE4', instructor: 'Dr. Michael Kwan', dates: ['2027-01-19', '2027-01-26', '2027-02-02', '2027-02-16', '2027-02-23', '2027-03-02', '2027-03-23', '2027-03-30', '2027-04-06', '2027-04-13'] }
  ],
  COMP7901: [
    { term: 2, section: 'A', day: 'MON', start: '19:00', end: '22:00', venue: 'CDP-3.28', instructor: 'Dr. Kevin Pun', dates: ['2027-01-11', '2027-01-18', '2027-01-25', '2027-02-01', '2027-02-15', '2027-02-22', '2027-03-01', '2027-03-08', '2027-03-15', '2027-03-22'] }
  ],
  COMP7503: [
    { term: 2, section: 'B', day: 'MON', start: '19:00', end: '22:00', venue: 'MWT1', instructor: 'Dr. Chi Man Liu', dates: ['2027-01-18', '2027-01-25', '2027-02-01', '2027-02-15', '2027-02-22', '2027-03-01', '2027-03-15', '2027-03-22', '2027-04-12', '2027-04-19'] }
  ],
  COMP7308: [
    { term: 2, section: 'A', day: 'SAT', start: '14:00', end: '17:00', venue: 'MWT1', instructor: 'Prof. Jia Pan', dates: ['2027-01-23', '2027-01-30', '2027-02-13', '2027-02-20', '2027-02-27', '2027-03-06', '2027-03-20', '2027-04-03', '2027-04-10', '2027-04-17'] }
  ],
  CIVL7028: [
    { term: 2, section: 'A', day: 'TUE', start: '19:00', end: '21:30', venue: 'MB237', instructor: 'Ir S.Y. Chan / Mr. Robert Alan Gerrard / Ms. Adeline Chan', dateNote: '' }
  ],
  CIVL7025: [
    { term: 2, section: 'A', day: 'FRI', start: '19:00', end: '21:30', venue: 'KKLG104', instructor: 'Prof. W.J. Cao / Prof. S.H. Cheung', dateNote: '' }
  ],
  CIVL7022: [
    { term: 2, section: 'A', day: 'WED', start: '19:00', end: '21:30', venue: 'MB237', instructor: 'Ir CF Lam', dateNote: '' }
  ],
  CIVL7020: [
    { term: 2, section: 'A', day: 'MON', start: '19:00', end: '21:30', venue: 'KKLG104', instructor: 'Prof. F.T.K. Au / Dr. C.Y. Leung', dateNote: '' }
  ],
  CIVL7018: [
    { term: 2, section: 'A', day: 'FRI', start: '19:00', end: '21:30', venue: 'LE8', instructor: 'Prof. J.T. Ke', dateNote: '' }
  ],
  CIVL7015: [
    { term: 2, section: 'A', day: 'WED', start: '15:00', end: '17:30', venue: 'Lecture Rooms 601A & 601B, MSc Student Commons, 6/F, Pacific Plaza, 418 Des Voeux Road West, Shek Tong Tsui, Hong Kong.', instructor: 'Prof. H. Ye', dateNote: '' }
  ],
  CIVL7006: [
    { term: 2, section: 'A', day: 'FRI', start: '19:00', end: '21:30', venue: 'LE7', instructor: 'Prof. W.Y. Szeto', dateNote: '' }
  ],
  CIVL6081: [
    { term: 2, section: 'A', day: 'WED', start: '15:00', end: '17:30', venue: 'LE9', instructor: 'Prof. O. Wai', dateNote: '' }
  ],
  CIVL6080: [
    { term: 2, section: 'A', day: 'FRI', start: '19:00', end: '21:30', venue: 'LE2', instructor: 'Prof. X.G. Wang', dateNote: '' }
  ],
  CIVL6079: [
    { term: 2, section: 'A', day: 'MON', start: '19:00', end: '21:30', venue: 'LE6', instructor: 'Prof. C.E. Choi / Ir K. Ho / Dr. J.S.H. Kwan / Dr. R.W.M. Yan', dateNote: '' }
  ],
  CIVL6064: [
    { term: 2, section: 'A', day: 'THU', start: '19:00', end: '21:30', venue: 'CYPP4', instructor: 'Prof. Y. Bai', dateNote: '' }
  ],
  CIVL6063: [
    { term: 2, section: 'A', day: 'WED', start: '19:00', end: '21:30', venue: 'Lecture Rooms 801A & 801B, MSc Student Commons, 8/F, Pacific Plaza, 418 Des Voeux Road West, Shek Tong Tsui, Hong Kong.', instructor: 'Prof. J.J. Wang', dateNote: '' }
  ],
  CIVL6027: [
    { term: 2, section: 'A', day: 'WED', start: '19:00', end: '21:30', venue: 'LE8', instructor: 'Prof. J. Yang / Dr. J.S.H. Kwan', dateNote: '' }
  ],
  CIVL6003: [
    { term: 2, section: 'A', day: 'THU', start: '19:00', end: '21:30', venue: 'MWT7', instructor: 'Prof. R.K.L. Su / Dr. W.H. Siu', dateNote: '' }
  ],
};

const DAY_ZH = { MON: '周一', TUE: '周二', WED: '周三', THU: '周四', FRI: '周五', SAT: '周六', SUN: '周日' };

export function getSections(code) {
  return TIMETABLE[code] || [];
}

export function dayText(day) {
  return DAY_ZH[day] || '';
}

// 指定学期课表标注的班次字母(去重,按出现顺序;并班 A/B 拆开)。term 省略时为全部学期
export function sectionLabels(code, term) {
  const out = [];
  getSections(code).forEach(s => {
    if (term && s.term !== Number(term)) return;
    (s.section || '').split('/').forEach(x => { if (x && out.indexOf(x) < 0) out.push(x); });
  });
  return out;
}


const MONTH_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// 场次指定日期文本:优先用官方 dateNote,否则由 dates(ISO 数组)生成英文全称日期
export function datesText(sec) {
  if (!sec) return '';
  if (sec.dateNote) return sec.dateNote;
  if (!sec.dates || !sec.dates.length) return '';
  return sec.dates.map(iso => {
    const p = iso.split('-').map(Number);
    const d = new Date(p[0], p[1] - 1, p[2]);
    return d.getDate() + ' ' + MONTH_EN[d.getMonth()] + ' ' + d.getFullYear();
  }).join(', ');
}

// 是否为按指定日期开展的场次(一次性 / 少次数活动,非全学期每周循环)
export function isDated(sec) {
  return !!(sec && sec.dates && sec.dates.length);
}

// 场次日期的紧凑文本(周课表小方块用):月/日,与前一次同年同月时只写日
// 例 ['2026-09-15','2026-09-22','2026-09-29'] -> 9/15·22·29;['2026-10-03'] -> 10/3
export function shortDates(sec) {
  if (!sec || !sec.dates || !sec.dates.length) return '';
  let prev = null;
  return sec.dates.map(iso => {
    const p = iso.split('-').map(Number);
    const txt = (prev && prev[0] === p[0] && prev[1] === p[1]) ? String(p[2]) : p[1] + '/' + p[2];
    prev = p;
    return txt;
  }).join('·');
}