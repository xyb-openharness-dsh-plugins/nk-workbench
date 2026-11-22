import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = '/Users/qinxiaoqiang/Downloads/nk-workbench'

// 1. prototypes/v0.2/app.js 替换 lscd-trial-saved- 为 nk-trial-saved-
let appJs = readFileSync(join(ROOT, 'prototypes/v0.2/app.js'), 'utf8')
appJs = appJs.replace(/lscd-trial-saved-/g, 'nk-trial-saved-')
writeFileSync(join(ROOT, 'prototypes/v0.2/app.js'), appJs, 'utf8')

// 2. prototypes/v0.2/demo-data.js B 档案医生原话加上（潘主任）
let demoText = readFileSync(join(ROOT, 'prototypes/v0.2/demo-data.js'), 'utf8')
demoText = demoText.replace(
  /医生行动计划原话:\s*'[^\']+'/,
  "医生行动计划原话: '坚持每日按疗程点用无防腐剂滴眼液与神经营养制剂，定期共聚焦复查角膜神经丛修复（潘主任）。'"
)
writeFileSync(join(ROOT, 'prototypes/v0.2/demo-data.js'), demoText, 'utf8')

// 3. scripts/probe-nk-m2.mjs 检索关键词换为 角膜
let probeText = readFileSync(join(ROOT, 'scripts/probe-nk-m2.mjs'), 'utf8')
probeText = probeText.replace(
  "document.querySelector('#trial-kw').value = '移植'",
  "document.querySelector('#trial-kw').value = '角膜'"
)
probeText = probeText.replace(
  "res.innerText.includes('移植')",
  "res.innerText.includes('角膜')"
)
writeFileSync(join(ROOT, 'scripts/probe-nk-m2.mjs'), probeText, 'utf8')

console.log('✓ NK perfect adjustments written!')
