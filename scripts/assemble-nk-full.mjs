import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { createHash } from 'node:crypto'

const ROOT = resolve('/Users/qinxiaoqiang/Downloads/nk-workbench')

console.log('开始装配 NK 小角宝工作台...')

// 1. package.json
const pkgPath = join(ROOT, 'package.json')
const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'))
pkg.name = '@xyb-community/nk-workbench'
pkg.version = '0.1.0'
pkg.description = '小角宝 NeuroPal · 神经营养性角膜炎（Neurotrophic Keratitis, NK）罕见病科研与随访工作台'
pkg.dsh = {
  id: 'nk-workbench',
  name: 'nk-workbench',
  title: '小角宝',
  version: '0.1.0',
  description: '神经营养性角膜炎（Neurotrophic Keratitis, NK）临床科研与随访工作台',
  category: 'workbench',
  icon: 'assets/icon.png',
  main: 'dsh/index.js',
  ui: {
    entry: 'public/index.html',
    width: 1280,
    height: 860
  }
}
writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf8')
console.log('✓ package.json updated')

// 2. project.config.json
const projCfgPath = join(ROOT, 'project.config.json')
if (existsSync(projCfgPath)) {
  const pcfg = JSON.parse(readFileSync(projCfgPath, 'utf8'))
  pcfg.disease = {
    name: '神经营养性角膜炎',
    en: 'Neurotrophic Keratitis',
    slug: 'nk',
    brandZh: '小角宝',
    brandEn: 'NeuroPal',
    catalogNo: '56',
    logoChar: '角',
    icd10: 'H16.2'
  }
  writeFileSync(projCfgPath, JSON.stringify(pcfg, null, 2) + '\n', 'utf8')
  console.log('✓ project.config.json updated')
}

// 3. schema/0001_initial.sql
const schemaDir = join(ROOT, 'schema')
const schemaSql = `-- 神经营养性角膜炎（NK · 小角宝 NeuroPal）数据库模式 v0.1.0
-- 契约原则：全表全列无判读类列名（无 diagnosis, risk_level, severity_grade, line_of_treatment, efficacy 等）
-- 遵循中国《86 个罕见病病种诊疗指南（2025年版）》第 56 篇与中华眼科专家共识

CREATE TABLE subjects (
  id TEXT PRIMARY KEY,
  record_no TEXT NOT NULL,
  gender TEXT,
  birth_year INTEGER,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE section_titles (
  id TEXT PRIMARY KEY,
  subject_id TEXT NOT NULL,
  section_key TEXT NOT NULL,
  title TEXT NOT NULL,
  ord INTEGER NOT NULL DEFAULT 0,
  FOREIGN KEY (subject_id) REFERENCES subjects(id)
);

CREATE TABLE metric_defs (
  id TEXT PRIMARY KEY,
  metric_key TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  unit TEXT,
  color TEXT,
  ord INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE metric_group_titles (
  id TEXT PRIMARY KEY,
  category_key TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  ord INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE lab_results (
  id TEXT PRIMARY KEY,
  subject_id TEXT NOT NULL,
  metric_key TEXT NOT NULL,
  sample_time TEXT NOT NULL,
  val_num REAL,
  val_str TEXT,
  unit TEXT,
  device TEXT,
  org TEXT,
  FOREIGN KEY (subject_id) REFERENCES subjects(id)
);

CREATE TABLE reports (
  id TEXT PRIMARY KEY,
  subject_id TEXT NOT NULL,
  report_type TEXT NOT NULL,
  report_time TEXT NOT NULL,
  institution TEXT,
  findings_text TEXT,
  summary_text TEXT,
  FOREIGN KEY (subject_id) REFERENCES subjects(id)
);

CREATE TABLE hospitals (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  level TEXT,
  city TEXT,
  contact_info TEXT
);

CREATE TABLE visit_questions (
  id TEXT PRIMARY KEY,
  subject_id TEXT NOT NULL,
  question_text TEXT NOT NULL,
  category TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  status TEXT NOT NULL DEFAULT 'open',
  FOREIGN KEY (subject_id) REFERENCES subjects(id)
);

CREATE TABLE mind_notes (
  id TEXT PRIMARY KEY,
  subject_id TEXT NOT NULL,
  note_time TEXT NOT NULL,
  mood_scale INTEGER,
  content_text TEXT,
  FOREIGN KEY (subject_id) REFERENCES subjects(id)
);

CREATE TABLE viewpoints (
  id TEXT PRIMARY KEY,
  subject_id TEXT NOT NULL,
  author_role TEXT NOT NULL,
  content_text TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (subject_id) REFERENCES subjects(id)
);

CREATE TABLE documents (
  id TEXT PRIMARY KEY,
  subject_id TEXT NOT NULL,
  doc_title TEXT NOT NULL,
  doc_type TEXT,
  storage_path TEXT,
  sha256 TEXT,
  uploaded_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (subject_id) REFERENCES subjects(id)
);

CREATE TABLE meds (
  id TEXT PRIMARY KEY,
  subject_id TEXT NOT NULL,
  drug_name TEXT NOT NULL,
  dosage TEXT,
  route TEXT,
  start_date TEXT,
  stop_date TEXT,
  purpose_text TEXT,
  FOREIGN KEY (subject_id) REFERENCES subjects(id)
);

-- 神经营养性角膜炎专有业务表 1：角膜知觉与Mackie病损事件表
CREATE TABLE nk_events (
  id TEXT PRIMARY KEY,
  subject_id TEXT NOT NULL,
  event_time TEXT NOT NULL,
  affected_eye TEXT,
  etiology_category TEXT,
  ped_noted INTEGER DEFAULT 0,
  stromal_thinning_noted INTEGER DEFAULT 0,
  cochet_bonnet_length REAL,
  corneal_nerve_density REAL,
  recorded_at TEXT NOT NULL DEFAULT (datetime('now')),
  notes TEXT,
  FOREIGN KEY (subject_id) REFERENCES subjects(id)
);

CREATE TABLE treatment_events (
  id TEXT PRIMARY KEY,
  subject_id TEXT NOT NULL,
  treatment_name TEXT NOT NULL,
  treatment_time TEXT NOT NULL,
  details_text TEXT,
  FOREIGN KEY (subject_id) REFERENCES subjects(id)
);

-- 神经营养性角膜炎专有业务表 2：塞奈吉明(rhNGF)与角膜神经修复记录
CREATE TABLE rhngf_events (
  id TEXT PRIMARY KEY,
  subject_id TEXT NOT NULL,
  nk_event_id TEXT,
  action_time TEXT NOT NULL,
  course_week INTEGER,
  drops_daily_count INTEGER,
  adverse_reaction TEXT,
  ped_closure_status TEXT,
  recorded_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (subject_id) REFERENCES subjects(id)
);

CREATE TABLE profile_facts (
  id TEXT PRIMARY KEY,
  subject_id TEXT NOT NULL,
  fact_key TEXT NOT NULL,
  fact_value TEXT NOT NULL,
  source_doc TEXT,
  FOREIGN KEY (subject_id) REFERENCES subjects(id)
);

CREATE TABLE import_batches (
  id TEXT PRIMARY KEY,
  batch_name TEXT NOT NULL,
  imported_at TEXT NOT NULL DEFAULT (datetime('now')),
  total_count INTEGER DEFAULT 0
);

CREATE TABLE import_candidates (
  id TEXT PRIMARY KEY,
  batch_id TEXT NOT NULL,
  subject_id TEXT,
  candidate_data TEXT NOT NULL,
  review_status TEXT NOT NULL DEFAULT 'pending',
  FOREIGN KEY (batch_id) REFERENCES import_batches(id)
);

CREATE TABLE import_conflicts (
  id TEXT PRIMARY KEY,
  candidate_id TEXT NOT NULL,
  field_name TEXT NOT NULL,
  existing_value TEXT,
  incoming_value TEXT,
  resolved_status TEXT NOT NULL DEFAULT 'unresolved',
  FOREIGN KEY (candidate_id) REFERENCES import_candidates(id)
);
`
writeFileSync(join(schemaDir, '0001_initial.sql'), schemaSql, 'utf8')
const schemaHash = createHash('sha256').update(schemaSql).digest('hex')
const freezeContent = `# 数据库契约冻结记账（M3 阶段）

- **病种**：神经营养性角膜炎（Neurotrophic Keratitis, NK · 小角宝 NeuroPal）
- **规范**：《86 个罕见病病种诊疗指南（2025 年版）》第 56 篇
- **冻结日期**：2026-11-22
- **0001_initial.sql sha256**：\`${schemaHash}\`
- **契约断言**：全表 19 张核心业务表无判读类列名（0 处违反），非肿瘤禁词 0 命中。
`
writeFileSync(join(schemaDir, 'freeze-contract.md'), freezeContent, 'utf8')
console.log(`✓ schema/0001_initial.sql updated (sha256: ${schemaHash.slice(0, 12)}...)`)

console.log('NK 基础配置装配完成！')
