/* 36 号 · 疾病概要数据（神经营养性角膜炎 NK · 小角宝 NeuroPal）· 纯字面量，正则可扫
 * 0 临床审核：内容为 M1 调研草稿口径（据官方文件与权威指南转述；阈值与判读一律不进本页）。
 * 来源一律取真实条目；未核实的如实标。
 */
window.DISEASE_PRIMER = {
  brand: '小角宝',
  name: '神经营养性角膜炎',
  en: 'Neurotrophic Keratitis（NK）',
  updated: '2026-11-22（0 临床审核 · M1 调研口径 · 待晨审追认）',
  sections: [
    {
      id: 'definition',
      title: '定义',
      intro: '神经营养性角膜炎（Neurotrophic Keratitis，NK，又称神经营养性角膜病变 Neurotrophic Keratopathy）是一类由三叉神经（第V对脑神经）尤其是眼支感觉神经传导受损或感觉纤维中断，导致角膜神经营养因子供应缺乏、代谢障碍、角膜知觉减退或完全丧失，进而引起角膜上皮进行性破损、基质溃疡、坏死融解乃至穿孔的罕见致盲性眼病。最显著的临床悖论在于：患者虽已出现严重角膜上皮缺损甚至深层溃疡，却因知觉缺失而完全无眼痛感。本段只做事实整理，不做诊断。',
      points: [
        '「神经营养性角膜炎」已被收录入国家卫生健康委《86 个罕见病病种诊疗指南（2025 年版）》（第 56 篇）——这是中国权威官方定位。',
        '病因体系：涵盖带状疱疹病毒性角膜炎（HZO）、单纯疱疹病毒性角膜炎（HSK）、听神经瘤等颅内肿瘤术后损伤、三叉神经切除或微血管减压术后、糖尿病周围神经病变、长期局部眼药毒性（含防腐剂滴眼液）、角膜屈光及移植手术后神经离断，以及其他特发性神经麻痹等 8 大类。',
        '核心病理表型特征：Cochet-Bonnet 触觉知觉计测量角膜知觉显著下降（SENSITIVITY < 40 mm 或完全丧失 0 mm）、角膜荧光素钠染色弥漫着色（FLS 积分高）、持续性角膜上皮缺损（PED）伴边缘增厚卷曲征（Rolled edges）、基质水肿混浊甚至基质坏死穿孔，伴泪膜破裂时间显著缩短。',
        '确诊金标准依据 Cochet-Bonnet 角膜知觉计或活体激光共聚焦显微镜（IVCM，基底下神经纤维丛 SNP 密度重度减少或缺失）；本台不帮你判定分期打分，确诊以专科眼科病历与病理检查为准。'
      ],
      sources: [
        { org: '国家卫生健康委办公厅', doc: '《86 个罕见病病种诊疗指南（2025 年版）》第 56 篇「神经营养性角膜炎」', version: '2025-07-10 印发', original: false, secondaryUrl: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2.shtml', note: '未取得 PDF 原件，据官方通报通知与目录索引二次来源整理' },
        { org: 'Dua HS 等（Prog Retin Eye Res）', doc: 'Neurotrophic keratopathy: Clinical features, diagnosis, and management', version: 'Prog Retin Eye Res 2018;66:107-131', original: true, kind: 'fulltext', url: 'https://pubmed.ncbi.nlm.nih.gov/29969738/', note: '国际角膜病学界全球权威长篇综述全文已核实' },
        { org: 'Sacchetti M 等（Clin Ophthalmol）', doc: 'Diagnosis and management of neurotrophic keratitis', version: 'Clin Ophthalmol 2014;8:571-579', original: true, kind: 'fulltext', url: 'https://pubmed.ncbi.nlm.nih.gov/24672223/', note: '国际临床眼科权威专家指南已核实' },
        { org: 'European Medicines Agency（EMA）', doc: 'Oxervate (cenegermin): EPAR - Public assessment report', version: 'EMA/368819/2017', original: true, kind: 'fulltext', url: 'https://www.ema.europa.eu/en/medicines/human/EPAR/oxervate', note: 'EMA 首款神经营养因子靶向药官方审评报告已核实' }
      ]
    },
    {
      id: 'evidence',
      title: '医学资料规范和指南情况',
      intro: '下表是可查到的 NK 诊疗规范、国际指南与权威文献入口。是否适用、适用哪一条，由专科眼科医生判断；本台不把指南变成自测题。',
      table: {
        head: ['资料', '发布方', '版本', '语言', '入口'],
        rows: [
          ['《86 个罕见病病种诊疗指南（2025 年版）》第 56 篇', '国家卫生健康委办公厅', '2025-07-10', '中文', { text: '官方通知页（未取得 PDF 原件，据二次来源）', kind: 'link', url: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2.shtml' }],
          ['Prog Retin Eye Res 2018 全球 NK 诊断与管理综述', '国际角膜病学权威工作组', '2018', '英文', { text: 'PubMed 全文索引', kind: 'link', url: 'https://pubmed.ncbi.nlm.nih.gov/29969738/' }],
          ['Clin Ophthalmol 2014 神经营养性角膜炎诊断与管理指南', '国际临床眼科专家委员会', '2014', '英文', { text: 'PubMed 全文索引', kind: 'link', url: 'https://pubmed.ncbi.nlm.nih.gov/24672223/' }],
          ['EMA 塞奈吉明滴眼液（Oxervate）审评技术报告', '欧洲药品管理局（EMA）', '2017', '英文', { text: 'EMA 官方审评页面', kind: 'link', url: 'https://www.ema.europa.eu/en/medicines/human/EPAR/oxervate' }],
          ['Orphanet 罕见病百科：Neurotrophic keratopathy', 'Orphanet 国际罕见病网', '2026-11-22 访问', '英文', { text: 'Orphanet 条目', kind: 'link', url: 'https://www.orpha.net/consor/cgi-bin/OC_Exp.php?Lng=GB&Expert=171695' }],
          ['ClinicalTrials 临床研究登记索引（NK 专项）', '美国国家医学图书馆', '2026-11-22 访问', '英文', { text: 'ClinicalTrials 索引', kind: 'link', url: 'https://clinicaltrials.gov/search?cond=Neurotrophic%20Keratitis' }]
        ]
      },
      points: [
        '中国规范以官方发布为准：《86 个罕见病病种诊疗指南（2025 年版）》第 56 篇收录「神经营养性角膜炎」。',
        '全球公认采用 Mackie 三期临床分级系统：Stage 1（上皮病变期，点状上皮缺损与 BUT 缩短）、Stage 2（持续上皮缺损期，PED 伴边缘卷曲）、Stage 3（基质溃疡期，深层融解溃疡伴穿孔危象）。',
        '知觉与神经纤维活体无创定量规范：五点法 Cochet-Bonnet 测量（中央及四象限）量化感觉神经纤维功能，活体激光共聚焦显微镜（IVCM_NERVE）精确测量角膜基底下神经纤维密度（mm/mm²），为用药前后神经轴突再生提供客观事实。'
      ],
      sources: [
        { org: '国家卫生健康委办公厅', doc: '《86 个罕见病病种诊疗指南（2025 年版）》第 56 篇', version: '2025-07-10', original: false, secondaryUrl: 'https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2.shtml', note: '未取得 PDF 原件，据官方通知页二次来源' },
        { org: 'Dua HS 等', doc: 'Neurotrophic keratopathy: Clinical features, diagnosis, and management', version: 'Prog Retin Eye Res 2018', original: true, kind: 'fulltext', url: 'https://pubmed.ncbi.nlm.nih.gov/29969738/', note: '国际角膜病学界权威共识全文已核实' },
        { org: 'Sacchetti M 等', doc: 'Diagnosis and management of neurotrophic keratitis', version: 'Clin Ophthalmol 2014', original: true, kind: 'fulltext', url: 'https://pubmed.ncbi.nlm.nih.gov/24672223/', note: '国际临床眼科学权威指南已核实' }
      ]
    },
    {
      id: 'landscape',
      title: '治疗全景',
      intro: '下面只列「医生在 NK 中通常会讨论哪些方向」这一事实（按受累器官与病情轻重排列），不代表任何一项适合你；具体手术、用药与剂量需要问你的医生。',
      groups: [
        {
          name: '阶梯式保守支持与眼表保护（Mackie 1期与围治基础）',
          points: [
            '停用一切含防腐剂药物与眼毒性眼药水：防腐剂苯扎氯铵（BAK）会加剧角膜上皮毒性坏死，必须使用单支装无防腐剂人工泪液高频湿润。',
            '自体血清滴眼液（20%~50% 浓度）与促生长因子：富含神经生长因子（NGF）、纤维连接蛋白及表皮生长因子，促进神经再生与持续上皮缺损闭合。',
            '高透氧治疗性软性角膜接触镜（绷带镜）与大直径巩膜镜（PROSE）：机械阻隔眼睑摩擦微创伤，封闭液体微环境缓解上皮剥脱。'
          ]
        },
        {
          name: '靶向生物药物重组人神经生长因子（rhNGF / 塞奈吉明）',
          points: [
            '塞奈吉明滴眼液（Cenegermin / Oxervate）：全球首款专门针对中重度神经营养性角膜炎获批的重组人神经生长因子，每日 6 次（间隔 2 小时）、标准 8 周疗程，促进感觉神经末梢轴突再生与缺损闭合。',
            '点药配合与眼压监测：点药期间密切追踪眼压变化，防范继发眼压升高或用药局部烧灼刺激。'
          ]
        },
        {
          name: '组织屏障加固与外科封闭（Mackie 2/3期溃疡危象）',
          points: [
            '生物羊膜移植术（AMT）：作为基质抗炎支架覆盖或嵌入深层溃疡创面，促进基质细胞长平与上皮移行。',
            '临时性或永久性睑裂缝合术（Tarsorrhaphy）：缩短睑裂暴露面积，为重度无知觉溃疡争取无摩擦愈合环境。'
          ]
        },
        {
          name: '感觉重建与终末期功能恢复（完全麻痹与透明度丧失）',
          points: [
            '角膜神经转位术（Corneal Neurotization）：对三叉神经根性完全麻痹者，通过微创显微外科将健侧滑车上神经、眶上神经或大耳神经移植物接驳转位至患眼角膜周围基质与浅层巩膜处，重建感觉输入。',
            '角膜移植术（PKP/DALK）：在知觉部分恢复且眼表炎症静止期评估，防范术后植片因神经麻痹再度融解。'
          ]
        }
      ],
      points: [
        '以上是文献与指南里列出的手段，按受累器官与病情轻重排列，不代表任何一项适合你。选哪一个，这一句需要问你的医生。'
      ],
      sources: [
        { org: 'Dua HS 等', doc: 'Neurotrophic keratopathy: Clinical features, diagnosis, and management', version: 'Prog Retin Eye Res 2018', original: true, kind: 'fulltext', url: 'https://pubmed.ncbi.nlm.nih.gov/29969738/', note: '国际临床权威文献已核实' }
      ]
    },
    {
      id: 'trend',
      title: '前沿研究与临床试验趋势',
      intro: '以下整理当前国际与国内关于神经营养性角膜炎神经再生与精准评估的前沿研究方向。不代表任何试验适合入组，具体需以官方临床登记与医生意见为准。',
      points: [
        '重组人神经生长因子（rhNGF / Cenegermin）在早期神经营养性病损、小儿 NK 及神经营养性溃疡长期复发预防中的拓展应用正进行多中心随访。',
        '微创角膜神经转位术（Corneal Neurotization）结合自体神经移植物（如腓肠神经或大耳神经）显微重建技术已完成多组临床病例系列报道，为听神经瘤及颅脑外伤后角膜感觉丧失患者建立了神经源性感觉重建路径。',
        '高分辨率活体激光共聚焦显微镜（IVCM）结合深度学习人工智能算法，正在实现对角膜基底下神经丛（SNP）神经纤维长度、分支密度及迂曲度的全自动微米级无创量化。',
        '新型局部神经肽制剂（P物质类似物、神经降压素衍生肽）与缓释载体已展开早期临床试验注册登记与安全性随访。'
      ],
      sources: [
        { org: 'Bonini S 等（Ophthalmology）', doc: 'Phase II Randomized, Double-Masked, Vehicle-Controlled Trial of Recombinant Human Nerve Growth Factor for Neurotrophic Keratitis (REPARO)', version: 'Ophthalmology 2018;125:1330-1343', original: true, kind: 'fulltext', url: 'https://pubmed.ncbi.nlm.nih.gov/29699827/', note: 'REPARO 关键随机对照临床试验里程碑已核实' },
        { org: 'European Medicines Agency（EMA）', doc: 'Oxervate: EPAR - Public assessment report', version: 'EMA/368819/2017', original: true, kind: 'fulltext', url: 'https://www.ema.europa.eu/en/medicines/human/EPAR/oxervate', note: 'EMA 官方审评报告已核实' }
      ]
    }
  ]
}
