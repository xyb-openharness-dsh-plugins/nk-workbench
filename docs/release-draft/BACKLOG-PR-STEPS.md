# BACKLOG 回填 PR 步骤草稿（31 号口径，冻结待授权）

1. `cd ~/Downloads/.github`（确认本地 `.github` 仓工作区干净）
2. `git pull --ff-only origin main`（改 `BACKLOG.md` 前先拉取最新 `main`）
3. 编辑 `BACKLOG.md`：罕见病 R2 表第 424 行（序号 #45「角膜缘干细胞缺乏症」）状态列：
   - 现状态：`| 45 | 角膜缘干细胞缺乏症 | 261 | T2 | ⬜ 招募中 | 👤🤝📝 |`
   - 改为：`| 45 | 角膜缘干细胞缺乏症 | 261 | T2 | 🔵 [lscd-workbench](https://github.com/xyb-openharness-dsh-plugins/lscd-workbench) v0.1.0（2026-11-22 认领，小膜宝 LimbalPal，[Issue #97](https://github.com/xyb-openharness-dsh-plugins/.github/issues/97)；M0–M6+D1–D4 全绿、MinerU 六部件全链、装机 0.1.0；V3 真机待人工） | 👤🤝📝 |`
4. 只改状态列与仓库登记，不动其他行。
5. `git checkout -b backlog/lscd-status && git commit -am "docs(backlog): mark #45 lscd-workbench in progress" && git push -u origin backlog/lscd-status` → 提 PR 到 `.github` `main`。
6. PR 描述引用 issue #97 与 `lscd-workbench` commit。
