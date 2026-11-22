# 开发计划 · 小噬宝 PhagoPal（家族性噬血细胞综合征工作台 · M0–M9）

## 认领与选择理由

- **病种定位**：家族性噬血细胞淋巴组织细胞增生症（Familial Hemophagocytic Lymphohistiocytosis, FHL），已列入国家卫生健康委等五部门《第一批罕见病目录》（2018 年，序号 26）。
- **选择理由**：
  1. FHL 是一组常染色体隐性遗传的原发性免疫缺陷病，因穿孔素或外排转运相关蛋白基因突变导致细胞毒功能障碍与恶性细胞因子风暴；
  2. 临床核心痛点在于「起病急骤、高热不退、多系血细胞减少与极度高铁蛋白」，需紧急进行 HLH-2004 方案诱导化疗，并在缓解期尽快行异基因造血干细胞移植（allo-HSCT）才能根治；
  3. 随访数据围绕四组 8 项指标（血清铁蛋白 SF、sCD25、IL-6、血小板 PLT、血红蛋白 Hb、中性粒细胞绝对值 ANC、纤维蛋白原 Fib、甘油三酯 TG）展开，高度结构化；
  4. 高热体温峰值记录、骨髓穿刺活检噬血细胞、致病基因（PRF1/UNC13D/STX11/STXBP2）与 allo-HSCT 移植全周期流水是其独特业务线，与已有罕见病工作台差异化明确。
- **样板与底本**：
  - 视觉与设计系统：治愈暖纸（healing-paper）母题，对齐小粉宝曲线与节点高保真规范；
  - 临床试验快照：research/fhl/ 四件套实测（241 条试验，188 条直接相关）；
  - 全链工程底本：原生 AI 对话面板 9 条契约与六道不可让步门禁。

## 里程碑推进表（M0–M9）

| 里程碑 | 目标与交付物 | 验收标准 | 闸口 |
| --- | --- | --- | --- |
| M0 骨架 | 仓工程初始化、`cordis.patch.yml` 补 `config.root: !!js dshHomePath('fhl')` + 基础契约 | 文件齐备、无跨仓残留病种名 | — |
| M1 调研与 SPEC | 10 主题医学约束、用户研究、家族对比与 `DIFF-MATRIX.md` | 重名率实测数（0% ≤ 70%）、K1–K6 红线落文档 | G1 |
| M2 原型 | `prototypes/v0.2/` 八件套（两套合成档案 A/B、核心指标翻转卡、骨穿活检时间轴、35 号临床试验三子页、疾病概要三件套、风格预览） | 探针全绿、`check-probe-coverage` 22 条叶子全覆盖 | G2 |
| M3 数据模型 | `schema/0001_initial.sql` (19表严格0判读列) + `0002_app_setting.sql` + `freeze-contract.md`（sha256 账本） | `check-schema-words` 0 命中、迁移单测全过 | G3 |
| M4 临床库 | `research/fhl/` 四件套（241 条试验，188 条直接相关） | `manifest = jsonl = sqlite` 三方计数一致、`check-trial-snapshot` PASS | — |
| M5 开发版 | `dsh/` 服务层 + `src/client.js` → `lib/client.js`（原生 AI 面板九条契约）+ `migrate-public.mjs` + 单测全套 | 六件门禁全 exit 0、`npm run check` / `npm test` / `npm run audit` 全绿 | V1 |
| M6 装机与 D1–D4 | D1 六门禁 → D2 独立体检 → D3 验收自修 → D4 `npm pack` + 装入本机 DSH Desktop `profiles/web` + `check-profile.mjs` 核验 | 装机副本 `check-profile` 通过 | V2/V3 |
| M7/M8 冻结草稿 | `docs/release-draft/` 备妥 Release Notes 与 BACKLOG 状态回填草稿 | 草稿落盘，未经授权不公开发布 | — |
| M9 经验回流 | 本轮实战新发现回流与文档完善 | 自检与单测全绿 | — |
