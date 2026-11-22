# Release notes 草稿 · v0.1.0（冻结待授权）

- 包：`xyb-community-lscd-workbench-0.1.0.tgz`
- sha256：`fd089ac26b879191f5a527b6281a03ef280ab21cefbeea1c927d8dd76712e454`
- 变更：
  - 角膜缘干细胞缺乏症（LSCD）患者与照护者工作台全新初始发布，品牌定名为「**小膜宝**」（小膜宝 LimbalPal · 角膜缘干细胞缺乏症工作台 · slug: `lscd`）。
  - 主视觉采用官方母题「**治愈暖纸 Healing Paper**」，并支持暗纸与冷青切换，无障碍对比度合规。
  - 核心功能：
    - 四组 8 项特征指标监测（`FLS` 角膜荧光素染色积分 / `PED_SIZE` 持续性上皮缺损面积 / `CJ_STAGE` 裂隙灯结膜化分级 / `NV_SECTOR` 新生血管钟点数 / `BCVA` LogMAR 最佳矫正视力 / `IOP` 眼压 / `BUT` 泪膜破裂时间 / `IVCM_STEM` 共聚焦上皮表型密度）；
    - 眼表急性期与慢性病程流水（`lscd_events`，化学热烧伤、酸碱处置、血管翳进展）、干细胞移植手术管理（`transplant_events`，LSCT/CLET/SLET 与羊膜移植 AMT）、激素用药与眼压预警流水；
    - 疾病概要「?」整页四段（定义/规范/全景/趋势，无空链接，原件声明齐备）；
    - 35 号临床试验四段真实链路（建档/检索/匹配/收藏，实测快照 96 条，直接相关 79 条）；
    - 档案级「新建我的档案」真写入本机 SQLite（`is_demo=0`）；
    - 配置目录真入口，双重硬拒主目录/桌面/下载根/tmp；
    - MinerU 六部件全链路闭环（0600 密钥落盘与掩码回显、导入登记、双模抽取、候选 in_use=0、核对入库防重）。
  - 原生 AI 对话面板 9 条契约全部合规通过。
  - 装机验证：`release/xyb-community-lscd-workbench-0.1.0.tgz` 安装至 DSH Desktop profile 验证通过（`check-profile` 1/1 通过，`verify-desktop-load` exit 0 通过，数据库 `lscd_workbench.sqlite` 真实自动生成）。
- 已知限制：V3 真机走查待人工；医学阈值全部【待核】（0 临床审核）；2025 版《86 个罕见病病种诊疗指南》第 45 篇官方 PDF 原件如实标注据官方通知页目录二次来源。
- 授权状态：待晨审追认后执行 tag 与 Release 正式发布。
