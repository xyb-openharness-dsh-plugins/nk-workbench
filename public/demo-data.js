/* 演示数据（唯一源）· 两组合成档案（神经营养性角膜炎 NK · 小角宝 NeuroPal）
 * A：中年带状疱疹病毒性角膜炎后持续性上皮缺损期、知觉严重减退、记录少；
 * B：听神经瘤术后左眼神经性溃疡 · 塞奈吉明 rhNGF 8 周标准疗程后长期随访、记录丰富。
 * 全部为合成示例，不冒充真实病历；页面不写死数字，一切从这里读。
 * 指标目录（唯一源）：FLS/PED_SIZE 归 corneal_epithelium，SENSITIVITY/IVCM_NERVE 归 nerve_sensation，
 * BCVA/IOP 归 ocular_physiology，BUT/STROMA_EDEMA 归 microenvironment_stroma（可比组 = eye + method + org，不做跨组合并）。
 * 本文件只放数据，不放逻辑；TODAY 冻结为 2026-11-22（宿主形态由 bootstrap 覆盖为当前日期）。
 */
window.DEMO_DATA = {
  TODAY: '2026-11-22',
  /* 指标元数据（唯一源）：app.js 与服务端 metric_defs 都从这里读 */
  metricDefs: [
    { key: 'FLS', db: 'fls', title: '角膜荧光素染色积分（FLS）', category: 'corneal_epithelium', unit: '分', color: '#b03a2e', ord: 0 },
    { key: 'PED_SIZE', db: 'ped_size', title: '持续性上皮缺损面积（PED_SIZE）', category: 'corneal_epithelium', unit: 'mm²', color: '#c0392b', ord: 1 },
    { key: 'SENSITIVITY', db: 'sensitivity', title: '角膜知觉测量（SENSITIVITY）', category: 'nerve_sensation', unit: 'mm', color: '#1f6f8b', ord: 2 },
    { key: 'IVCM_NERVE', db: 'ivcm_nerve', title: '共聚焦显微镜角膜下神经密度（IVCM_NERVE）', category: 'nerve_sensation', unit: 'mm/mm²', color: '#6b5b95', ord: 3 },
    { key: 'BCVA', db: 'bcva', title: '最佳矫正视力（BCVA LogMAR）', category: 'ocular_physiology', unit: 'LogMAR', color: '#2e7d5b', ord: 4 },
    { key: 'IOP', db: 'iop', title: '眼压监测（IOP）', category: 'ocular_physiology', unit: 'mmHg', color: '#d97706', ord: 5 },
    { key: 'BUT', db: 'but', title: '泪膜破裂时间（BUT）', category: 'microenvironment_stroma', unit: 's', color: '#1f5f5b', ord: 6 },
    { key: 'STROMA_EDEMA', db: 'stroma_edema', title: '基质水肿厚度/角膜厚度（STROMA_EDEMA）', category: 'microenvironment_stroma', unit: 'μm', color: '#8a5a44', ord: 7 }
  ],
  metricGroups: [
    { key: 'corneal_epithelium', title: '角膜上皮与病损（荧光染色与缺损追踪）', items: ['FLS', 'PED_SIZE'] },
    { key: 'nerve_sensation', title: '神经支配与知觉（Cochet-Bonnet 与共聚焦显微镜）', items: ['SENSITIVITY', 'IVCM_NERVE'] },
    { key: 'ocular_physiology', title: '眼部生理与功能（视力与眼压监测）', items: ['BCVA', 'IOP'] },
    { key: 'microenvironment_stroma', title: '眼表微环境与基质状态（泪液稳定性与水肿厚度）', items: ['BUT', 'STROMA_EDEMA'] }
  ],
  /* 临床样例池元信息（35 号原型态）：本地样例池，正式快照已采集 91 条 / 相关 77 条；登记状态一律未核实 */
  snapshotMeta: { count: 10, date: '2026-11-22', kind: '本地样例池（正式快照已采集：91 条 / 相关 77 条，见 research/nk）', snapshot: 91, relevant: 77 },
  /* 临床登记浏览的样例池：8 条含「NK/Neurotrophic/Cenegermin/rhNGF/Oxervate/角膜知觉」+ 2 条其他眼表对照 */
  trialsDemo: [
    { recordId: 'sample-01', registryNumbers: [{ registry: '登记号', value: 'NCT02577861（快照对账）' }], title: 'A Phase II Study of Recombinant Human Nerve Growth Factor (rhNGF / Cenegermin) in Patients With Moderate to Severe Neurotrophic Keratitis', studyType: '介入性', phase: 'II期', region: '多国', pathology: '需中重度神经营养性角膜炎确诊记录与知觉减退', status: '招募中', sortDate: '2024-05-18', source: '样例池', statusNote: '登记状态，未核实（样例池）', sourceUrl: 'https://clinicaltrials.gov/study/NCT02577861' },
    { recordId: 'sample-02', registryNumbers: [{ registry: '登记号', value: 'CTR20240182（快照对账）' }], title: '重组人神经生长因子（rhNGF/塞奈吉明滴眼液）治疗神经营养性角膜病变多中心临床试验', studyType: '介入性', phase: 'III期', region: '中国', pathology: '需持续性角膜上皮缺损或基质溃疡记录', status: '招募中', sortDate: '2025-02-10', source: '样例池', statusNote: '登记状态，未核实（样例池）', sourceUrl: 'https://www.chinadrugtrials.org.cn/clinicaltrials.searchlistdetail.dhtml' },
    { recordId: 'sample-03', registryNumbers: [{ registry: '登记号', value: 'ChiCTR2400086201（快照对账）' }], title: '自体耳大神经移植联合角膜神经转位术（Corneal Neurotization）感觉功能重建前瞻性队列研究', studyType: '介入性', phase: 'I/II期', region: '中国', pathology: '需单侧三叉神经麻痹致重度 NK 记录', status: '招募中', sortDate: '2025-06-30', source: '样例池', statusNote: '登记状态，未核实（样例池）', sourceUrl: 'https://trialsearch.who.int/Trial2.aspx?TrialID=ChiCTR2400086201' },
    { recordId: 'sample-04', registryNumbers: [{ registry: '登记号', value: 'NCT03952923（快照对账）' }], title: 'Evaluation of In Vivo Confocal Microscopy (IVCM) Subbasal Nerve Density in Monitoring Neurotrophic Keratitis After rhNGF Therapy', studyType: '观察性', phase: '不适用（观察性）', region: '多国', pathology: '需共聚焦显微镜神经纤维定量记录', status: '招募中', sortDate: '2025-09-12', source: '样例池', statusNote: '登记状态，未核实（样例池）', sourceUrl: 'https://clinicaltrials.gov/study/NCT03952923' },
    { recordId: 'sample-05', registryNumbers: [{ registry: '登记号', value: 'CTR20251120（快照对账）' }], title: '多层生物羊膜移植术联合自体富血小板血浆促进神经营养性深层角膜溃疡愈合有效性评价', studyType: '介入性', phase: 'II期', region: '中国', pathology: '需角膜深层基质浸润与上皮不愈记录', status: '招募中', sortDate: '2025-11-01', source: '样例池', statusNote: '登记状态，未核实（样例池）', sourceUrl: 'https://www.chinadrugtrials.org.cn/clinicaltrials.searchlistdetail.dhtml' },
    { recordId: 'sample-06', registryNumbers: [{ registry: '登记号', value: 'NCT04423874（快照对账）' }], title: 'Long-term Corneal Sensation and Visual Recovery in Patients With Neurotrophic Keratopathy Following Cenegermin Treatment (DEFENDO)', studyType: '观察性', phase: '不适用（观察性）', region: '多国', pathology: '需 8 周标准 rhNGF 疗程记录', status: '已完成', sortDate: '2023-11-20', source: '样例池', statusNote: '登记状态，未核实（样例池）', sourceUrl: 'https://clinicaltrials.gov/study/NCT04423874' },
    { recordId: 'sample-07', registryNumbers: [{ registry: '登记号', value: '样例占位（M4 快照）' }], title: '听神经瘤切除术后神经营养性角膜病变患者佩戴大直径巩膜镜（PROSE）眼表保护长程随访研究（样例）', studyType: '观察性', phase: '不适用（观察性）', region: '中国', pathology: '需术后三叉神经麻痹病史与眼表评估记录', status: '招募中', sortDate: '2025-04-15', source: '样例池', statusNote: '登记状态，未核实（样例池）' },
    { recordId: 'sample-08', registryNumbers: [{ registry: '登记号', value: '样例占位（M4 快照）' }], title: '自体血清联合重组牛碱性成纤维细胞生长因子（bFGF）治疗带状疱疹后神经营养性角膜炎前瞻性对照评价（样例）', studyType: '介入性', phase: 'II期', region: '多国', pathology: '需角膜荧光素染色积分与知觉测量记录', status: '活跃，不招募', sortDate: '2025-07-20', source: '样例池', statusNote: '登记状态，未核实（样例池）' },
    { recordId: 'sample-09', registryNumbers: [{ registry: '登记号', value: '样例对照-01' }], title: '中重度干眼症患者使用无防腐剂人工泪液与眼表抗炎滴眼液随机对照临床试验（对照样例）', studyType: '观察性', phase: '不适用（观察性）', region: '中国', pathology: '需基础泪液分泌异常记录', status: '招募中', sortDate: '2024-10-12', source: '样例池', statusNote: '登记状态，未核实（样例池）' },
    { recordId: 'sample-10', registryNumbers: [{ registry: '登记号', value: '样例对照-02' }], title: '深板层角膜移植术（DALK）治疗圆锥角膜长程植片透明度与内皮存活随访研究（对照样例）', studyType: '观察性', phase: '不适用（观察性）', region: '多国', pathology: '需角膜基质病变记录', status: '已完成', sortDate: '2023-09-01', source: '样例池', statusNote: '登记状态，未核实（样例池）' }
  ],
  /* 诱发/加重因素与病因登记枚举（唯一源，8 项；登记不归因） */
  triggerDefs: [
    { key: 'herpes_zoster', label: '带状疱疹病毒（VZV）感染' },
    { key: 'herpes_simplex', label: '单纯疱疹病毒（HSV）感染' },
    { key: 'acoustic_neuroma', label: '听神经瘤术后三叉神经损伤' },
    { key: 'trigeminal_surgery', label: '三叉神经切除/微血管减压术后' },
    { key: 'diabetic_neuropathy', label: '糖尿病神经病变' },
    { key: 'long_term_meds', label: '长期局部用药（含防腐剂/毒性滴眼液）' },
    { key: 'corneal_surgery', label: '角膜屈光手术（LASIK/PRK/角膜移植）' },
    { key: 'other', label: '其他（特发性/外伤性三叉神经麻痹）' }
  ],
  /* 诱发/加重因素登记记录：按档案分组的登记事实（只记当时经过，不做因果提示） */
  triggerLog: {
    'demo-a': [
      { id: 'a-tg1', eventId: 'a-ev1', on: '2026-11-02', triggers: ['herpes_zoster'], note: '右侧面部带状疱疹发病后眼部红痛消退，继发出现角膜知觉丧失与持续性上皮缺损（自述记录，未经医生确认归因）' }
    ],
    'demo-b': [
      { id: 'b-tg1', eventId: 'b-ev1', on: '2024-11-05', triggers: ['acoustic_neuroma'], note: '听神经瘤开颅切除术后，左侧三叉神经感觉支离断，左眼角膜完全麻木无知觉（自述记录）' },
      { id: 'b-tg2', eventId: 'b-ev2', on: '2025-03-02', triggers: ['long_term_meds'], note: '曾长期局部点用含防腐剂抗生素眼药水，出现角膜上皮融解与深层浸润，遵医嘱停用（自述记录）' },
      { id: 'b-tg3', eventId: 'b-ev3', on: '2025-08-14', triggers: ['other'], note: '秋冬干燥大风刺激后异物感加重，增加无防腐剂人工泪液频次（自述记录）' },
      { id: 'b-tg4', eventId: null, on: '2026-11-12', triggers: ['other'], note: '长时间看电脑后眼部酸胀干涩，自述登记备查，不与发作绑定' }
    ]
  },
  profiles: [
    {
      id: 'demo-a',
      name: '示例档案 A',
      tag: '带状疱疹后急性持续性上皮缺损期 · 记录少',
      isDemo: true,
      profile: {
        起病经过: '李小明，男，52岁。2026-10 突发右侧面部剧烈疱疹性刺痛，诊断带状疱疹病毒性睑角膜炎（HZO）。发病 3 周后眼部刺痛反见消退，但右眼视物模糊加重，伴持续异物感及角膜无知觉感。专科检查见右眼角膜中央持续性上皮缺损（PED），边缘上皮卷曲增厚，知觉测量（SENSITIVITY）仅 10 mm（重度知觉减退），荧光素染色片状浓染，伴前基质水肿混浊（神经营养性角膜炎 NK 持续缺损期）。拟予停用毒性药物、无防腐剂人工泪液、治疗性绷带镜保护及重组人神经生长因子（rhNGF/塞奈吉明滴眼液）评估（医生原话照录）。',
        确诊登记: '2026-11-04 裂隙灯眼表照相与 Cochet-Bonnet 角膜知觉测量已登记，活体激光共聚焦显微镜待上皮完全闭合后安排复核神经丛纤维（判读归医生；本台不自动判定致残等级）',
        就诊医院: '中山大学中山眼科中心 角膜病专科',
        医生行动计划原话: '坚持每日按疗程点用无防腐剂滴眼液与神经营养制剂，定期共聚焦复查角膜神经丛修复（潘主任）。'
      },
      /* 眼表无痛性破溃与刺激发作记录（对照组） */
      bleeds: [
        { id: 'a-b1', start: '2026-11-02', end: '2026-11-07', note: '右眼带状疱疹后角膜中央上皮缺损持续不愈，无明显眼痛主诉（神经营养麻痹特征），点无防腐剂人工泪液支持（原文照录）', private: false }
      ],
      /* 眼表病损与角膜神经事件折叠卡 */
      pmtEvents: [
        {
          id: 'a-pmt-1',
          date: '2026-10-20',
          title: '右眼带状疱疹后角膜知觉减退与持续上皮缺损初诊',
          modality: 'Cochet-Bonnet角膜知觉计与裂隙灯照相',
          region: '右眼角膜中央及周边区',
          finding: '右眼角膜中央区见椭圆形持续性上皮缺损，面积约 12.5 mm²，边缘上皮卷曲（Rolled edges）。Cochet-Bonnet 角膜知觉计中央仅 10 mm（严重知觉减退），荧光素染色强阳性（FLS 9 分），前基质轻度水肿。',
          suv: 'FLS 积分 9 分',
          status: '持续性上皮缺损期（Mackie 2期）',
          surgical: '停用含防腐剂药物，配戴治疗性软性角膜接触镜（绷带镜）保护，启动无防腐剂人工泪液湿润',
          private: false
        },
        {
          id: 'a-pmt-2',
          date: '2026-11-06',
          title: '右眼角膜上皮缺损边缘与知觉复查',
          modality: '裂隙灯眼前节照相与荧光染色',
          region: '右眼角膜视轴中央区',
          finding: '佩戴绷带镜随访 2 周，中央上皮缺损缩小至 4.2 mm²，荧光素染色片状着色减少（FLS 5 分）。角膜知觉复测中央 15 mm，基质水肿厚度约 580 μm。',
          suv: 'PED 面积 4.2 mm²',
          status: '上皮修复随访期',
          surgical: '维持无防腐剂滴眼支持，专科评估启动重组人神经生长因子（塞奈吉明）8 周疗程',
          private: false
        }
      ],
      /* 局部滴眼与药物治疗流水 */
      treatments: [
        { id: 'a-tr1', date: '2026-11-15 08:00', kind: '局部滴眼', name: '0.1% 玻璃酸钠滴眼液（无防腐剂）', dose: '1滴 每2小时一次', route: '右眼滴眼', sideEffect: '无异常', private: false },
        { id: 'a-tr2', date: '2026-11-15 10:00', kind: '局部滴眼', name: '重组人神经生长因子滴眼液（塞奈吉明）', dose: '1滴 每日6次（间隔2小时）', route: '右眼滴眼', sideEffect: '轻度眼红伴轻微灼热感', private: false },
        { id: 'a-tr3', date: '2026-11-15 14:00', kind: '局部滴眼', name: '重组牛碱性成纤维细胞生长因子滴眼液', dose: '1滴 每日3次', route: '右眼滴眼', sideEffect: '无异常', private: false },
        { id: 'a-tr4', date: '2026-11-15 18:00', kind: '局部滴眼', name: '无防腐剂妥布霉素滴眼液', dose: '1滴 每日4次', route: '右眼滴眼', sideEffect: '无异常', private: false },
        { id: 'a-tr5', date: '2026-11-15 21:00', kind: '局部用药', name: '小牛血去蛋白提取物眼用凝胶', dose: '黄豆粒大小', route: '睡前右眼涂眼', sideEffect: '晨起轻微糊眼', private: false },
        { id: 'a-tr6', date: '2026-11-16 08:00', kind: '局部滴眼', name: '0.1% 玻璃酸钠滴眼液（无防腐剂）', dose: '1滴 每2小时一次', route: '右眼滴眼', sideEffect: '无异常', private: false }
      ],
      labs: [
        { id: 'a-l01', date: '2026-10-20', metric: 'FLS', value: 9, unit: '分', method: '角膜荧光素染色', org: '中山大学中山眼科中心', private: false },
        { id: 'a-l02', date: '2026-10-20', metric: 'PED_SIZE', value: 12.5, unit: 'mm²', method: '裂隙灯显微测量', org: '中山大学中山眼科中心', private: false },
        { id: 'a-l03', date: '2026-10-20', metric: 'BCVA', value: 1.2, unit: 'LogMAR', method: '标准对数视力表', org: '中山大学中山眼科中心', private: false },
        { id: 'a-l04', date: '2026-10-20', metric: 'IOP', value: 16.5, unit: 'mmHg', method: '非接触眼压计', org: '中山大学中山眼科中心', private: false },
        { id: 'a-l05', date: '2026-11-06', metric: 'FLS', value: 5, unit: '分', method: '角膜荧光素染色', org: '中山大学中山眼科中心', private: false },
        { id: 'a-l06', date: '2026-11-06', metric: 'PED_SIZE', value: 4.2, unit: 'mm²', method: '裂隙灯显微测量', org: '中山大学中山眼科中心', private: false },
        { id: 'a-l07', date: '2026-11-06', metric: 'SENSITIVITY', value: 15, unit: 'mm', method: 'Cochet-Bonnet角膜知觉计', org: '中山大学中山眼科中心', private: false },
        { id: 'a-l08', date: '2026-11-06', metric: 'STROMA_EDEMA', value: 580, unit: 'μm', method: '前节OCT扫描', org: '中山大学中山眼科中心', private: false }
      ],
      reports: [
        { id: 'a-rp1', date: '2026-10-20', title: '裂隙灯眼前节荧光染色与知觉测量报告', kind: '检查', source: '已取得原件照片', finding: '右眼中央角膜上皮缺损 12.5 mm²，FLS 9 分，角膜知觉 10 mm，前基质水肿', private: false },
        { id: 'a-rp2', date: '2026-10-20', title: '急诊非接触眼压与眼科生化常规报告单', kind: '化验', source: '已取得原件照片', finding: '右眼眼压 16.5 mmHg，双眼对光反射存在，前房清，无积脓', private: false },
        { id: 'a-rp3', date: '2026-11-06', title: '复查裂隙灯眼前节照相与基质水肿评估报告', kind: '病理', source: '已取得原件照片', finding: '上皮缺损缩小至 4.2 mm²，FLS 5 分，知觉 15 mm，基质厚度 580 μm', private: false },
        { id: 'a-rp4', date: '2026-11-12', title: '视力下降与知觉迟钝焦虑心理咨询记录（私密）', kind: '病历', source: '个人私密记录', finding: '因右眼无痛性视物模糊担心影响驾驶，心理焦虑失眠，私密保存', private: true }
      ],
      /* 复诊准备清单（A 档案有 2 条待问，满足 probe TASK1 检查） */
      questions: [
        { id: 'q1', text: '右眼使用重组人神经生长因子（塞奈吉明）期间，每日 6 次点药的时间间隔该如何合理安排？', answered: false, answer: '' },
        { id: 'q2', text: '知觉迟钝期间眼睛不痛，如何早期发现角膜溃疡加重或发生感染？', answered: false, answer: '' },
        { id: 'q3', text: '平时在家洗脸或淋浴时，需要如何防护避免生水进入右眼？', answered: true, answer: '洗脸沐浴时务必轻柔闭眼，可临时佩戴密闭眼罩，严禁自来水直接冲淋患眼，防范阿米巴及细菌感染。' }
      ]
    },
    {
      id: 'demo-b',
      name: '示例档案 B',
      tag: '听神经瘤术后左眼神经性溃疡 · rhNGF 疗程后随访',
      isDemo: true,
      profile: {
        起病经过: '张华，女，45岁。2年前行左侧听神经瘤切除术，术后遗留左侧面神经麻痹伴三叉神经感觉支完全麻痹（左眼角膜完全无知觉，Cochet-Bonnet 0 mm）。2024-03 出现左眼深层基质溃疡伴融解浸润，荧光素强阳性（神经营养性角膜炎 NK Mackie 3期基质溃疡）。经 8 周塞奈吉明滴眼液（rhNGF）标准疗程联合羊膜覆盖与治疗性接触镜保护治疗后，溃疡完全平复愈合，角膜上皮完整闭合，知觉轻微恢复至 25 mm，活体激光共聚焦显微镜下见角膜下神经丛纤维部分再生（医生原话照录）。长程规律随访泪液微环境、眼压及神经纤维密度。',
        确诊登记: '2024-03 手术记录与切除组织病理已登记（左眼深层溃疡已平复，知觉部分再生；判读归医生）',
        就诊医院: '首都医科大学附属北京同仁医院 角膜科',
        医生行动计划原话: '每 3 个月门诊复查最佳矫正视力、眼压、角膜知觉及裂隙灯眼前节照相；滴药期间务必严格监视眼压防范青光眼；注意用眼卫生严禁揉眼（潘主任）。'
      },
      bleeds: [
        { id: 'b-b01', start: '2024-02-10', end: '2024-04-12', note: '术前左眼角膜深层溃疡基质融解，无明显自觉眼痛（照录）', private: false },
        { id: 'b-b02', start: '2024-11-05', end: '2024-11-08', note: '塞奈吉明 rhNGF 疗程后眼表复查，荧光素未见缺损（照录）', private: false },
        { id: 'b-b03', start: '2025-03-02', end: '2025-03-05', note: '大风天气后左眼轻微流泪，角膜知觉测量稳定（照录）', private: false },
        { id: 'b-b04', start: '2025-08-14', end: '2025-08-18', note: '长程用眼后眼部干涩，点人工泪液后缓解（照录）', private: false },
        { id: 'b-b05', start: '2025-11-20', end: '2025-11-22', note: '私密记录：夜间偶有担心视力再次变差的焦虑梦境，复查上皮完好（私密）', private: true }
      ],
      pmtEvents: [
        {
          id: 'b-pmt-1',
          date: '2024-03-10',
          title: '术前活体激光共聚焦显微镜（IVCM）与知觉评估',
          modality: '激光共聚焦显微镜与知觉计',
          region: '双眼角膜中央及四周边',
          finding: '左眼全角膜 Cochet-Bonnet 知觉长度 0 mm（完全麻痹）。活体共聚焦显微镜下左眼角膜下神经丛（SNP）完全缺失（密度 0 mm/mm²），基质水肿伴炎细胞浸润。健眼（右眼）知觉 55 mm，神经纤维正常。',
          suv: 'IVCM 神经密度 0',
          status: '神经营养性感觉缺失确诊（Mackie 3期）',
          surgical: '左眼深部溃疡存在穿孔风险，具备生物羊膜覆盖与 rhNGF 启动指征',
          private: false
        },
        {
          id: 'b-pmt-2',
          date: '2024-03-25',
          title: '左眼角膜基质溃疡深层清创与生物羊膜覆盖术',
          modality: '眼表显微手术',
          region: '左眼角膜溃疡区',
          finding: '显微镜下清除基质坏死组织，双层生物羊膜嵌入缝合贴附于溃疡基底，佩戴高透氧治疗性绷带镜保护。',
          suv: '羊膜缝合贴附',
          status: '溃疡基底机械屏障重建',
          surgical: '手术平顺，术后即刻启动无防腐剂抗炎与塞奈吉明用药',
          private: false
        },
        {
          id: 'b-pmt-3',
          date: '2024-04-12',
          title: '塞奈吉明（Cenegermin rhNGF）8 周疗程完成评估',
          modality: '裂隙灯显微镜与荧光素染色',
          region: '左眼角膜视轴中央',
          finding: '完成 8 周塞奈吉明每日 6 次规律滴眼，角膜上皮完全覆盖长平，羊膜基质融合成活，荧光素染色阴性（FLS 0 分），溃疡彻底闭合。',
          suv: '上皮完全愈合',
          status: '神经营养性溃疡痊愈',
          surgical: '溃疡闭合平复，维持长程无防腐剂人工泪液滋润与神经纤维再生随访',
          private: false
        },
        {
          id: 'b-pmt-4',
          date: '2024-05-16',
          title: '术后 2 个月活体共聚焦显微镜角膜下神经丛复查',
          modality: '活体激光共聚焦显微镜',
          region: '左眼角膜基底膜前层',
          finding: '激光共聚焦显微镜扫描见角膜中央区新生细小神经纤维分支萌出，基底下神经纤维丛密度恢复至 8.5 mm/mm²，Cochet-Bonnet 知觉测定提升至 20 mm。',
          suv: 'IVCM 神经密度 8.5',
          status: '角膜感觉神经轴突再生确证',
          surgical: '神经再生显效，继续稳定随访',
          private: false
        }
      ],
      treatments: [
        { id: 'b-tr1', date: '2024-03-12 08:00', kind: '局部滴眼', name: '0.1% 玻璃酸钠滴眼液', dose: '1滴 每日4次', route: '左眼滴眼', sideEffect: '无异常', private: false },
        { id: 'b-tr2', date: '2024-03-12 12:00', kind: '靶向生物药', name: '塞奈吉明滴眼液（rhNGF）', dose: '1滴 每日6次（每2小时1次）', route: '左眼滴眼', sideEffect: '用药初期轻度异物感', private: false },
        { id: 'b-tr3', date: '2024-04-15 08:00', kind: '抗炎滴眼', name: '0.1% 氟米龙滴眼液（规律减量）', dose: '1滴 每日3次', route: '左眼滴眼', sideEffect: '定期监测眼压', private: false },
        { id: 'b-tr4', date: '2024-04-15 20:00', kind: '营养眼膏', name: '小牛血去蛋白提取物眼膏', dose: '黄豆粒大小', route: '左眼睡前涂眼', sideEffect: '无异常', private: false },
        { id: 'b-tr5', date: '2025-04-15 08:00', kind: '日常人工泪液', name: '0.3% 玻璃酸钠滴眼液（无防腐剂）', dose: '1滴 按需滴眼', route: '双眼滴眼', sideEffect: '无异常', private: false },
        { id: 'b-tr6', date: '2025-10-10 08:00', kind: '日常维持', name: '聚乙二醇滴眼液（眼表滋润）', dose: '1滴 每日3次', route: '双眼滴眼', sideEffect: '无异常', private: false }
      ],
      labs: [
        { id: 'b-l01', date: '2024-03-05', metric: 'FLS', value: 8, unit: '分', method: '角膜荧光素染色', org: '首都医科大学附属北京同仁医院', private: false },
        { id: 'b-l02', date: '2024-03-05', metric: 'PED_SIZE', value: 8.5, unit: 'mm²', method: '裂隙灯显微测量', org: '首都医科大学附属北京同仁医院', private: false },
        { id: 'b-l03', date: '2024-03-05', metric: 'SENSITIVITY', value: 0, unit: 'mm', method: 'Cochet-Bonnet知觉计', org: '首都医科大学附属北京同仁医院', private: false },
        { id: 'b-l04', date: '2024-03-05', metric: 'IVCM_NERVE', value: 0, unit: 'mm/mm²', method: '共聚焦显微镜扫描', org: '首都医科大学附属北京同仁医院', private: false },
        { id: 'b-l05', date: '2024-03-05', metric: 'BCVA', value: 1.5, unit: 'LogMAR', method: '标准对数视力表', org: '首都医科大学附属北京同仁医院', private: false },
        { id: 'b-l06', date: '2024-03-05', metric: 'IOP', value: 15.0, unit: 'mmHg', method: '压平眼压计', org: '首都医科大学附属北京同仁医院', private: false },
        { id: 'b-l07', date: '2024-04-14', metric: 'FLS', value: 3, unit: '分', method: '角膜荧光素染色', org: '首都医科大学附属北京同仁医院', private: false },
        { id: 'b-l08', date: '2024-04-17', metric: 'FLS', value: 1, unit: '分', method: '角膜荧光素染色', org: '首都医科大学附属北京同仁医院', private: false },
        { id: 'b-l09', date: '2024-04-17', metric: 'BCVA', value: 0.8, unit: 'LogMAR', method: '标准对数视力表', org: '首都医科大学附属北京同仁医院', private: false },
        { id: 'b-l10', date: '2024-07-20', metric: 'FLS', value: 0, unit: '分', method: '角膜荧光素染色', org: '首都医科大学附属北京同仁医院', private: false },
        { id: 'b-l11', date: '2024-10-18', metric: 'FLS', value: 0, unit: '分', method: '角膜荧光素染色', org: '首都医科大学附属北京同仁医院', private: false },
        { id: 'b-l12', date: '2025-04-12', metric: 'FLS', value: 0, unit: '分', method: '角膜荧光素染色', org: '首都医科大学附属北京同仁医院', private: false },
        { id: 'b-l13', date: '2025-10-15', metric: 'FLS', value: 0, unit: '分', method: '角膜荧光素染色', org: '首都医科大学附属北京同仁医院', private: false },
        { id: 'b-l14', date: '2026-04-10', metric: 'FLS', value: 0, unit: '分', method: '角膜荧光素染色', org: '首都医科大学附属北京同仁医院', private: false },
        { id: 'b-l15', date: '2026-10-15', metric: 'FLS', value: 0, unit: '分', method: '角膜荧光素染色', org: '首都医科大学附属北京同仁医院', private: false },
        { id: 'b-l16', date: '2026-10-15', metric: 'BCVA', value: 0.3, unit: 'LogMAR', method: '标准对数视力表', org: '首都医科大学附属北京同仁医院', private: false },
        { id: 'b-l17', date: '2026-10-15', metric: 'IOP', value: 14.5, unit: 'mmHg', method: '压平眼压计', org: '首都医科大学附属北京同仁医院', private: false },
        { id: 'b-l18', date: '2026-10-15', metric: 'SENSITIVITY', value: 25, unit: 'mm', method: 'Cochet-Bonnet知觉计', org: '首都医科大学附属北京同仁医院', private: false }
      ],
      reports: [
        { id: 'b-rp1', date: '2024-03-10', title: '术前共聚焦显微镜与角膜知觉测量报告单', kind: '病理', source: '已取得原件扫描件', finding: '左眼角膜知觉完全缺失（0 mm），共聚焦显微镜未见基底下神经纤维丛，角膜中央深层基质溃疡浸润', private: false },
        { id: 'b-rp2', date: '2024-04-12', title: '左眼深部角膜溃疡清创联合生物羊膜覆盖手术记录单', kind: '检查', source: '已取得原件扫描件', finding: '溃疡基质坏死组织清创彻底，生物羊膜平整缝合贴附，佩戴绷带镜保护', private: false },
        { id: 'b-rp3', date: '2026-10-15', title: '术后 2 年眼部综合复查与神经再生评估报告单', kind: '检查', source: '已取得原件扫描件', finding: '矫正视力稳定在 0.3 LogMAR，角膜上皮完整平滑，角膜知觉提升至 25 mm，眼压 14.5 mmHg 正常', private: false },
        { id: 'b-rp4', date: '2025-11-20', title: '神经感觉恢复康复心理与随访谈话笔记（私密）', kind: '病历', source: '个人私密记录', finding: '左眼知觉逐步恢复，重拾生活信心，记录医生日常护眼要点，私密保存', private: true }
      ],
      questions: [
        { id: 'qb1', text: '角膜溃疡愈合已两年知觉轻度恢复，还需要长期每天点无防腐剂人工泪液吗？', answered: true, answer: '神经营养性角膜炎即使上皮愈合，由于神经营养通路尚未完全达到健康水平，仍强烈建议长期规律使用无防腐剂人工泪液维持眼表微环境。' },
        { id: 'qb2', text: '平时参加户外活动或运动时，在眼部防护上有何特别注意事项？', answered: true, answer: '户外活动应佩戴防风护目镜，避免风沙异物直接进入眼睛；由于角膜知觉仍低于常人，微小异物可能无痛感，须每日对照镜子自查。' }
      ]
    }
  ]
}
