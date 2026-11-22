# 项目规格 · 小角宝 NeuroPal（神经营养性角膜炎 NK 工作台）v0.1

状态：无人值守草案（0 访谈 · 0 临床审核）；确认人/日期：待晨审追认。

## 服务主体与价值

已确诊神经营养性角膜炎（NK，覆盖 8 大病因枚举：带状疱疹病毒 `herpes_zoster`、单纯疱疹病毒 `herpes_simplex`、听神经瘤术后 `acoustic_neuroma`、三叉神经手术 `trigeminal_surgery`、糖尿病神经病变 `diabetic_neuropathy`、长期局部用药毒性 `long_term_meds`、角膜屈光或移植手术 `corneal_surgery`、其他 `other`）的患者本人与家庭照护者代记：将散落的 Cochet-Bonnet 角膜知觉长度（SENSITIVITY）与体内共聚焦显微镜角膜下神经密度（IVCM_NERVE）、角膜荧光素染色积分（FLS）与持续性上皮缺损面积（PED_SIZE）、双眼眼压（IOP）与最佳矫正视力（BCVA）、泪膜破裂时间（BUT）与基质水肿厚度（STROMA_EDEMA）、Mackie 三期临床分级演变、重组人神经生长因子塞奈吉明（Cenegermin rhNGF）8 周每日 6 次点药打卡与缺损闭合毫米测量、多层羊膜充填覆盖术（AMT）与角膜神经转位术（Corneal Neurotization）围术期随访、双向眼压（高眼压危象 vs 穿孔渗漏低眼压）防范、无防腐剂人工泪液与自体血清日常护理清单整理为结构化、可追溯、防混淆的医学数字工作台。在门诊复查时 30 秒向医生说清双眼知觉恢复毫米数、PED 缺损闭合进度、塞奈吉明用药周数与近期眼压。全程坚决不出现任何“致盲率预测/建议做哪种手术/替医生调药”等算法诊断或干预结论。

## 参考基准（WORKBENCH-DEV-CHECKLIST §1）

- **主视觉母题**：「治愈暖纸 Healing Paper」（主基调：温润纸色系搭配守护暖意），并支持「澄净冷青 Clinical Sage」、晨曦大字与病房低照度暗纸（Paper Twilight）。特别为神经性角膜病损与畏光患者优化高对比柔和无频闪阅读模式。
- **结构与交互基准**：
  - 首页 Hero 与疾病概要（Disease Primer）顶栏双入口。
  - 4 组 8 项 194px 定高 3D 翻转卡（最近值、参考区间、变动方向、最近 3 次趋势迷你图、检测机构与双眼 OD/OS 分轨）。
  - Mackie 三期临床阶段演变卡：直观展示上皮点状病变（1期）、持续性上皮缺损 PED 伴边缘卷曲（2期）与基质溃疡融解穿孔（3期）的病程转归。
  - 一图秀（OneChart）：对齐高保真渲染规范（单调三次平滑样条 `smoothPath`、梯度节点、立体白色描边、悬浮 `.chart-tip` 提示、4 条网格刻度线），单点不连线，跨眼别（OD/OS）、跨方法、跨医院自动断开。
  - 32 号折叠卡：`rhngf_events` 塞奈吉明 8 周疗程打卡卡、角膜神经转位术感觉随访卡、双向 IOP 眼压安全折叠卡。
  - 视口锁高与右侧原生 AI 面板 35% 布局（遵循 9 条契约）。
  - 原型保留 `SHOW_STYLE_PICKER = true` 供动态风格切换演示。

## 页面与数据

- **一级 9 页 / 二级 21 叶子**（路由清单见 `docs/07-INTERACTIVE-DESIGN.md` 与交互原型）：
  1. 速览 `dash`（`summary` / `stage`）
  2. 化验与特征指标 `labs`（`cards` / `onechart` / `table`）
  3. 神经支配与感觉 `sensation` (`sensitivity` / `ivcm` / `symptoms`)
  4. 上皮缺损与溃疡 `defect` (`ped` / `mackie` / `cornea_map`)
  5. 靶向生长因子与手术 `treatment` (`rhngf` / `amt` / `neurotization`)
  6. 眼表用药与眼压安全 `meds` (`daily` / `iop_monitor` / `serum`)
  7. 就诊准备 `visits` (`questions` / `checklist` / `hospitals`)
  8. 报告归档 `reports` (`list` / `mineru` / `docs`)
  9. 临床研究 `clinical` (`match` / `search` / `saved`)
- **数据模型**：
  `subjects`（含 `is_demo` 标记与 8 项病因枚举）+ `lab_results`（四组 8 项专属建模，含 `eye` 字段 OD/OS）+ `nk_events`（Mackie分期/无痛感觉缺失/边缘卷曲/溃疡等事件）+ `rhngf_events`（塞奈吉明 8 周每日 6 次用药流水）+ `treatment_events`（羊膜移植 AMT / 角膜神经转位术 / 穿透性移植）+ `iop_events`（双眼眼压流水与双向报警）+ `med_logs`（人工泪液、自体血清、消炎药水）+ `visit_questions` + `hospitals` + `reports` + `documents` + `mind_notes` + `profile_facts` + 导入三表（`import_batches` / `import_candidates` / `import_conflicts`）+ `saved_trials` + `app_setting`；19 张业务表规范冻结，判读列 0；派生值全在读时动态计算。
- **演示数据两套**（`prototypes/v0.2/demo-data.js` 唯一源）：
  - **A 套（听神经瘤术后继发单眼中重度 NK · Mackie 2期 · 塞奈吉明靶向治疗期）**：男性 45 岁，后颅窝听神经瘤切除术后 4 个月损伤右侧三叉神经眼支（病因：`acoustic_neuroma`）。右眼（OD）完全失去知觉（Cochet-Bonnet SENSITIVITY = 0 mm），持续性角膜上皮缺损 PED_SIZE = 4.2 mm²，缺损边缘光滑增厚卷曲，FLS 荧光素积分 10 分，前节 OCT 显示前基质水肿增厚（STROMA_EDEMA = 610 μm），共聚焦显微镜下神经丛密度 IVCM_NERVE = 1.2 mm/mm²（纤维重度缺失断裂），BUT 2 秒，视力 BCVA 1.00 LogMAR（0.1）；左眼（OS）完全健康（SENSITIVITY 55 mm，FLS 0 分，BCVA 0.0 LogMAR，IVCM_NERVE 19.5 mm/mm²，IOP 15 mmHg）。目前在博鳌先行区使用塞奈吉明滴眼液（rhNGF 20 μg/mL，第 3 周，每日 6 次）联合保护性角膜绷带镜治疗，密切监测缺损闭合。
  - **B 套（带状疱疹病毒性角膜炎后终末期 NK · Mackie 3期基质溃疡穿孔抢救后 · 神经转位随访期）**：女性 62 岁，左侧额面部带状疱疹累及三叉神经 1 年半，诱发左眼（OS）终末期重度神经营养性角膜炎（病因：`herpes_zoster`）。曾因基质严重坏死融解变薄（STROMA_EDEMA 骤降至 210 μm，融解变薄 > 60%）发生微穿孔危机，急诊行多层羊膜充填覆盖术保住眼球。2 个月前行自体腓肠神经移植辅助的「角膜神经转位术（Corneal Neurotization）」，目前处于术后神经感觉恢复随访期。左眼（OS）当前指标：SENSITIVITY = 15 mm（知觉由 0 mm 逐步萌出），PED_SIZE = 0.8 mm²（基质溃疡大部分再上皮化），STROMA_EDEMA = 480 μm（局灶基质瘢痕变薄稳定），FLS = 4 分，IVCM_NERVE = 5.8 mm/mm²（共聚焦可见纤细新生神经纤维长入），BCVA = 0.70 LogMAR（0.2），IOP = 16 mmHg；右眼（OD）健康正常（SENSITIVITY 55 mm，FLS 0 分，BCVA 0.0 LogMAR，IOP 14 mmHg）。

## 关键口径

- **核心化验与检查四组 8 项**：
  - `corneal_epithelium`（角膜上皮与病损）：FLS（角膜荧光素染色积分，分，0~12）、PED_SIZE（上皮持续缺损面积，mm²）。
  - `nerve_sensation`（神经支配与知觉）：SENSITIVITY（Cochet-Bonnet 角膜知觉长度，mm，0~60）、IVCM_NERVE（共聚焦显微镜角膜下神经密度，mm/mm²）。
  - `ocular_physiology`（眼部生理与功能）：BCVA（LogMAR 最佳矫正视力）、IOP（眼压，mmHg，10~21）。
  - `microenvironment_stroma`（眼表微环境与基质状态）：BUT（泪膜破裂时间，秒，>10）、STROMA_EDEMA（基质水肿厚度/角膜厚度，μm，530~560）。
- **可比组原则**：`eye (OD/OS) + method + org + unit`，左右眼绝对隔离，不同检测方法绝不合并不连线。
- **双向眼压报警防线**：IOP > 21 mmHg 输出客观黄色观察提醒；IOP ≥ 30 mmHg 触发红色高眼压危象排查警示；IOP < 6 mmHg 触发溃疡穿孔与渗漏低眼压急诊就医提醒（纯事实文字，无处方推荐）。
- **私密三出口过滤**：看板摘要、档案导出、AI 面板上下文共用同一代码级过滤函数，私密记录绝不流出。
- **临床试验四段（35 号标准）**：
  1. 建档：仅已确认入库的真实字段参与匹配。
  2. 检索：支持关键词/病理类型/招募状态/分期/地区，按客观条件排序、不掺任何机器分数。
  3. 匹配：`符合度 pct = 符合项 ÷ 已对照项`，待确认按 0 计，四档分层呈现，可对照项 <2 不给百分数，证据链呈现客观符合/不符合/未登记三态。
  4. 呈现与收藏：卡片头部显式标明候选池口径（实测 91 条，快照 2026-11-22）与诚实声明。
  
## 明确不做（边界清单，K1–K6 红线）

- **K1 不做诊断与鉴别推断**：不替患者下诊断结论，不根据角膜照片或知觉长度自动判定是否为确诊 NK，不计算致盲率百分比。
- **K2 不做病情分级与预后机器评分**：分级属于临床医嘱派生，不落库、不展示“你的病情属于中度/重度”等机器断言。
- **K3 不推荐手术与调整用药剂量**：不推荐患者应立即做神经转位或羊膜手术，不计算塞奈吉明调整方案，只原样记录医嘱执行情况。
- **K4 真实证据与诚实留痕**：未取得原件必须如实声明，国内审评审批与医保准入状态一律标注【待核】。
- **K5 私密三出口绝对隔离**：自述心情、家庭矛盾打私密后绝不进入看板摘要、导出文件和 AI 提示词。
- **K6 0 访谈 0 临床审核诚实声明**：首页、疾病概要及对外文档显式声明未开展患者访谈和临床专家审核。
