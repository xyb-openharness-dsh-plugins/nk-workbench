/**
 * 演示数据种子（真·唯一源 = public/demo-data.js；M2 起 prototypes/v0.2/demo-data.js 同字节优先）。
 * 首次开库（空库）把 A/B 两套合成档案灌库；幂等：非空库跳过（force 可重灌）。
 */
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));

function loadDemoData() {
  for (const rel of ['../prototypes/v0.2/demo-data.js', '../public/demo-data.js']) {
    try {
      const src = readFileSync(join(HERE, rel), 'utf8');
      return new Function('window', src + '; return window.DEMO_DATA;')({});
    } catch { /* 尝试下一个候选 */ }
  }
  throw new Error('demo-data.js 不可读（prototypes 与 public 都缺失）');
}

export function hasDemoData(db) {
  try {
    return db.prepare('SELECT COUNT(*) c FROM subjects').get().c > 0;
  } catch {
    return false;
  }
}

export function seedDemoData(db, { force = false } = {}) {
  const existing = db.prepare('SELECT COUNT(*) c FROM subjects').get().c;
  if (existing > 0 && !force) return { skipped: true, profiles: existing };
  if (force) {
    for (const t of ['import_conflicts', 'import_candidates', 'import_batches', 'profile_facts',
      'rhngf_events', 'treatment_events', 'nk_events', 'meds', 'documents', 'viewpoints', 'mind_notes',
      'visit_questions', 'hospitals', 'reports', 'lab_results', 'metric_group_titles',
      'section_titles', 'subjects', 'metric_defs']) {
      db.prepare(`DELETE FROM ${t}`).run();
    }
  }
  const D = loadDemoData();

  const mdIns = db.prepare('INSERT INTO metric_defs (key, title, category, unit, color, ord) VALUES (?,?,?,?,?,?)');
  for (const d of D.metricDefs ?? []) mdIns.run(d.db, d.key, d.category, d.unit, d.color, d.ord);

  const subIns = db.prepare('INSERT INTO subjects (profile_key, name, meta, headline, action_plan, dash_keys, created_on, is_demo) VALUES (?,?,?,?,?,?,?,?)');
  const factIns = db.prepare('INSERT INTO profile_facts (profile_key, fact_key, fact_value, fact_date, ver) VALUES (?,?,?,?,?)');
  const nkIns = db.prepare('INSERT INTO nk_events (profile_key, start_date, end_date, note, is_private, ver) VALUES (?,?,?,?,?,1)');
  const labIns = db.prepare('INSERT INTO lab_results (profile_key, metric_key, measured_on, value, unit, method, org, is_private, note, ver) VALUES (?,?,?,?,?,?,?,?,?,1)');
  const treatIns = db.prepare('INSERT INTO treatment_events (profile_key, event_date, kind, drug_name, note, is_private, ver) VALUES (?,?,?,?,?,?,1)');
  const medIns = db.prepare('INSERT INTO meds (profile_key, name, schedule_text, since_on, note, ver) VALUES (?,?,?,?,?,1)');
  const qIns = db.prepare('INSERT INTO visit_questions (profile_key, question, added_on, answered_on, is_private, ver) VALUES (?,?,?,?,?,1)');
  const hpIns = db.prepare('INSERT INTO hospitals (profile_key, name, dept, contact, ver) VALUES (?,?,?,?,?)');
  const repIns = db.prepare('INSERT INTO reports (profile_key, title, kind, reported_on, source_state, key_finding, is_private, ver) VALUES (?,?,?,?,?,?,?,1)');
  const docIns = db.prepare('INSERT INTO documents (profile_key, name, doc_type, doc_date, state, is_private) VALUES (?,?,?,?,?,0)');
  const mindIns = db.prepare('INSERT INTO mind_notes (profile_key, kind, noted_on, body, author, is_private, ver) VALUES (?,?,?,?,?,?,1)');

  const dbKey = {};
  for (const d of D.metricDefs ?? []) dbKey[d.key] = d.db;

  for (const p of D.profiles ?? []) {
    subIns.run(p.id, p.name, p.tag ?? null, null, p.profile?.['医生行动计划原话'] ?? null, null, D.TODAY, p.isDemo ? 1 : 0);
    for (const [k, v] of Object.entries(p.profile ?? {})) {
      if (k === '医生行动计划原话') continue;
      factIns.run(p.id, k, v, null, 1);
    }
    const events = p.bleeds && p.bleeds.length ? p.bleeds : (p.nkEvents || p.pmtEvents || p.events || []);
    for (const f of events) {
      nkIns.run(p.id, f.start || f.date, f.end ?? null, f.finding || f.title || f.note || '', f.private ? 1 : 0);
    }
    if (Array.isArray(p.labs)) {
      for (const pt of p.labs) {
        const dk = dbKey[pt.metric] ?? pt.metric;
        labIns.run(p.id, dk, pt.date ?? null, pt.value ?? null, pt.unit ?? null, pt.method ?? '裂隙灯显微镜', pt.org ?? '自录', pt.private ? 1 : 0, pt.finding ?? null);
      }
    }
    for (const [k, pts] of Object.entries(p.metrics ?? {})) {
      const dk = dbKey[k] ?? k;
      for (const pt of pts ?? []) {
        labIns.run(p.id, dk, pt.date ?? null, pt.value ?? null, pt.unit ?? null, pt.method ?? '裂隙灯显微镜', pt.org ?? '自录', pt.private ? 1 : 0, pt.finding ?? null);
      }
    }
    for (const t of p.treatments ?? []) {
      treatIns.run(p.id, t.date, t.kind ?? '用药', t.name ?? t.drug_name ?? '滴眼液', t.dose ?? null, t.private ? 1 : 0);
    }
    for (const m of p.meds ?? []) {
      medIns.run(p.id, m.name, m.schedule ?? m.scheduleText ?? null, m.since ?? m.sinceOn ?? null, m.note ?? null);
    }
    for (const q of p.questions ?? []) {
      const qText = q.text ?? q.question ?? q.q ?? '';
      const answeredOn = q.answeredOn ?? (q.answered ? (q.answerDate || D.TODAY) : null);
      qIns.run(p.id, qText, q.added ?? null, answeredOn, q.private ? 1 : 0);
    }
    for (const h of p.hospitals ?? []) {
      hpIns.run(p.id, h.name, h.dept ?? null, h.phone ?? h.contact ?? null, 1);
    }
    if ((!p.hospitals || p.hospitals.length === 0) && p.profile?.['就诊医院']) {
      hpIns.run(p.id, p.profile['就诊医院'], '角膜与眼表病专科', null, 1);
    }
    for (const r of p.reports ?? []) {
      repIns.run(p.id, r.title, r.kind ?? '检查', r.date ?? r.reportedOn ?? null, r.source ?? '原件已登记', r.finding ?? null, r.private ? 1 : 0);
    }
    for (const doc of p.docs ?? []) {
      docIns.run(p.id, doc.name, doc.type ?? '文档', doc.date ?? null, '已登记');
    }
    for (const mn of p.mindNotes ?? []) {
      mindIns.run(p.id, mn.kind ?? 'feel', mn.date ?? null, mn.body ?? '', mn.author ?? '本人', mn.private ? 1 : 0);
    }
  }
  return { skipped: false, profiles: (D.profiles ?? []).length, today: D.TODAY };
}
