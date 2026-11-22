# 开发需求与默认值 · 小角宝 NeuroPal（神经营养性角膜炎工作台）

> 无人值守开发窗口（2026-11-22）：不提问、不停等；以下默认值汇总进报告待追认。

## 一、范围

- 服务主体：已确诊神经营养性角膜炎（NK，含带状疱疹病毒 HZO、单纯疱疹病毒 HSK、听神经瘤/脑桥小脑角开颅术后、三叉神经痛射频/微血管减压术后、糖尿病周围神经病变、长期局部药物毒性、角膜屈光/移植术后大范围神经切断、特发性及严重外伤）的患者本人与照护者家庭（见 `docs/USER-RESEARCH.md`）。
- 病程覆盖：原发三叉神经感觉损伤评估—Cochet-Bonnet 角膜知觉（SENSITIVITY）与体内激光共聚焦显微镜下神经丛密度（IVCM_NERVE）确诊—Mackie 三期临床分期演变—持续性角膜上皮缺损（PED）与边缘卷曲增厚监测—重组人神经生长因子塞奈吉明（Cenegermin rhNGF）8 周疗程管理—急诊多层羊膜充填覆盖（AMT）与角膜神经转位术（Corneal Neurotization）感觉重建随访—双向眼压（IOP 高眼压青光眼危象 vs 穿孔渗漏极低眼压）安全防线—眼表微环境日常护理；不含自动诊断与致盲率预测。
- 一期场景：`docs/SCENARIOS.md` S1–S10。

## 二、四条不可让步（本仓落点）

1. **配置目录真入口**：顶栏「配置目录」优先调用 `bridge.uiWorkspace.pickDirectory()`，拿不到才降级 `showDirectoryPicker`；主目录本身 / 桌面 / 下载根目录 / tmp 在客户端与服务端双重硬拒；落点 `cordis.patch.yml` 的 `config.root: !!js dshHomePath('nk')` + `dsh/index.js` 真读 `config.root`，选完回显并持久化至 `app_setting`。
2. **临床试验四段齐全**：按 35 号实现建档（仅已确认字段）→ 检索（关键词/病理/状态/阶段/地区，按条件排、不掺分）→ 匹配（`pct = 符合 ÷ 已对照`、待确认按 0 计、四档分层、可对照 <2 不给百分数、证据链三态）→ 呈现/收藏（`saved_trial`，拒收零副作用）；卡头写清候选池口径（实测 91 条，快照 2026-11-22）与快照日期，`trialMatch` 返回全表计数 `total` 与 `honestyNote`。
3. **demo 之外可新建患者并写进 sqlite**：顶栏/侧栏档案级「新建我的档案」→ `POST /api/nk/subjects`（及 `/subjects` 别名兼容）→ `INSERT INTO subjects(..., is_demo=0)`；新建后立即切换、整页联动；多档案可列可切，会话与草稿按档案隔离；各类记录（`sensation / defect / lab / treatment / meds / iop / q / hospital / report / doc / feel / family`）与私密切换均走 API 落库，刷新仍在。
4. **模块完整性（MinerU 六部件零占位）**：接通路由、services（`dsh/index.js` 与独立形态同源）、UI（设置 MinerU tab 真表单 + 报告归档「导入解析」子页四步指南与候选核对表）、测试（`test/mineru.test.mjs` 四组 E2E）；全站零「表单为占位 / 未接入 MinerU」桩文案。

## 三、验收门禁

- 六件门禁（随 `npm run check`）：`check-data-dir` / `check-trial-chain` / `check-patient-create` / `check-trial-snapshot` / `check-trial-matching` / `check-placeholder-free`；每件 `--self-test` 必须能红。
- 面板契约：`node scripts/check-agent-pane-contract.mjs .`（含 `--self-test`）。
- 探针：`probe-disease-primer.mjs` · `probe-page-view.mjs`，且 `--self-test` 能红。
- 家族一致性：`npm run audit`（`check-conformance.mjs`）0 失败。

## 四、隐私三出口

私密行（`is_private=1` 或 `private: true`）在读模型与前端过滤函数层统一排除：看板摘要预览 / 导出 / AI 上下文三出口共用同一过滤函数；页面内显式标注「N 条中私密 M 条未计入」；更正保留历史版本标记。

## 五、可回退默认值

| # | 默认值项 | 取值 | 说明 |
| --- | --- | --- | --- |
| D-1 | 品牌名 | 小角宝 NeuroPal（神经营养性角膜炎工作台） | 十处版本/品牌位同步 |
| D-2 | 病种选择 | 神经营养性角膜炎（NK · Neurotrophic Keratitis） | 见 `docs/CLINICAL-DATA.md` |
| D-3 | 服务主体 | 已确诊单眼/双眼 NK 患者本人与照护者家庭（听神经瘤术后、疱疹后、糖尿病神经病变等） | 见 `docs/USER-RESEARCH.md` |
| D-4 | 视觉风格 | 治愈暖纸（healing-paper）+ 澄净冷青（clinical-sage）双向切换，支持畏光护眼暗纸 | 原型保留风格切换与低照度畏光模式 |
| D-5 | MinerU 接入 | 六部件全链接通：密钥落 `~/.nk-workbench/mineru-token`（0600） | 本机抽取必过 E2E，云通道如实返回 |
| D-6 | 冻结基准日 | `2026-11-22` | 宿主态由 `/api/bootstrap` 注入 |
| D-7 | 医学阈值与适应证 | Cochet-Bonnet 角膜知觉（0–60mm）、PED 缺损面积、FLS 积分、IVCM 神经密度与双向 IOP 阈值（21/30 及 <6 mmHg）照录权威共识 | 只做信息整理，不作诊断与推荐 |
| D-8 | 对外发布冻结 | Release Notes 与 BACKLOG 存 `docs/release-draft/` | 按规范自动签认 |

## 六、来源与红线（K1–K6）

- **K1 不做诊断与鉴别推断**：不根据角膜照片或知觉长度自动判定是否为确诊 NK，不替患者下诊断结论，不推算致盲率百分比。
- **K2 不做病情分级与预后机器评分**：不输出“重度失明预警/复明概率”，不自动计算患者角膜穿孔概率。
- **K3 不推荐手术术式与药物剂量**：不建议“首选神经转位术 / 立即做羊膜覆盖”，不计算塞奈吉明调整方案，只记录医嘱原话与复诊备忘。
- **K4 真实来源证据**：国内指南共识与国际 NK 工作组指南优先，未获批药物国内审批状态如实标注【待核】。
- **K5 私密三出口代码级隔离**：患者自述心理压力、畏光生活困境等标私密后绝不进入看板摘要、导出文件与 AI 提示词。
- **K6 0 访谈 0 临床审核诚实声明**：在首页、疾病概要、README 与签认文档中显式标注。
