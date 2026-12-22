/**
 * Course data, one root per course (CEFR level): course/ is DELF B1, course/b2/
 * DELF B2, course/c1/ DALF C1. Each holds the map of its days, the grammar points, one file per day and
 * one question bank per grammar point (questions/). A day is fixed material —
 * except the remediation days, whose grammar is drawn from the learner's
 * weakest points and fixed when the day is first opened. The intensity only
 * decides how much of a day is due.
 *
 * Two shapes of course: the DELF ones have 50 days that all hold the same
 * modules, and quotas say how many items of each are due. A long course
 * (course.weeks: DALF C1) is organised in short stages whose days differ: each item
 * carries a tier (1: due at every intensity, 2: from the middle one, 3: at the
 * highest), items being listed by tier within their module.
 *
 * The material is written in French with explanations for the learner in
 * Chinese; for another interface language each file's translation
 * (<root>/i18n/<locale>/<same path>) is laid over it (content.js). A missing
 * translation leaves the original, so a course can be translated piece by piece.
 */
import { localize } from './content.js';
import { getLocale, t } from './i18n.js';

/** The language the course material's explanations are written in. */
export const SOURCE_LOCALE = 'zh-CN';

/** The levels a learner can switch between; a level without a root is announced, not open yet. */
export const LEVELS = [
  { id: 'delf-b1', level: 'B1', root: '/course' },
  { id: 'delf-b2', level: 'B2', root: '/course/b2' },
  { id: 'dalf-c1', level: 'C1', root: '/course/c1' }
];
export const levelOf = (id) => LEVELS.find((l) => l.id === id) || null;

let current = null, course = null, nodes = null, days = null, banks = null, lang = SOURCE_LOCALE;
const loaded = new Map();

async function json(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
  return r.json();
}

/** A translation file, or null when there is none (yet) or it cannot be fetched. */
async function translation(url) {
  try {
    const r = await fetch(url);
    return r.ok ? await r.json() : null;
  } catch (e) { return null; }
}

/** A course file in the interface language: the material with its translation laid over it. */
function material(root, file, locale) {
  const base = json(`${root}/${file}`);
  if (locale === SOURCE_LOCALE) return base;
  return Promise.all([base, translation(`${root}/i18n/${locale}/${file}`)]).then(([b, tr]) => localize(b, tr));
}

/** Loads a course (once per interface language) and makes it the current one. */
export async function loadCourse(id = 'delf-b1', locale = getLocale()) {
  const lv = levelOf(id);
  if (!lv || !lv.root) throw new Error(`Unknown course: ${id}`);
  const key = `${id}|${locale}`;
  if (!loaded.has(key)) {
    const p = Promise.all([material(lv.root, 'course.json', locale), material(lv.root, 'grammar.json', locale)])
      .then(([c, n]) => ({ lv, locale, course: c, nodes: n, days: new Map(), banks: new Map() }));
    loaded.set(key, p);
    p.catch(() => loaded.delete(key));
  }
  const x = await loaded.get(key);
  ({ course, nodes, days, banks } = x);
  current = lv; lang = x.locale;
  return course;
}

export const getCourse = () => course;
export const currentLevel = () => current;
export const node = (id) => nodes.find((n) => n.id === id) || null;
export const allNodes = () => nodes;

/** One day's material; the neighbours are fetched in the background. */
export function loadDay(d) {
  const m = days;
  if (!m.has(d)) {
    const p = material(current.root, `days/${String(d).padStart(2, '0')}.json`, lang);
    m.set(d, p);
    p.catch(() => m.delete(d));
  }
  return m.get(d);
}
export function prefetch(d) { for (const n of [d + 1, d - 1]) if (n >= 1 && n <= course.days) loadDay(n).catch(() => {}); }

export const MODULES = ['grammar', 'reading', 'listening', 'atelier', 'writing', 'speaking', 'application'];
/** A day's items of a module (a course without a workshop has none). */
export const itemsOf = (day, module) => day.items[module] || [];
/** The stage (étape) a day belongs to in a long course, or null. */
export const weekOf = (d) => (course.weeks ? course.weeks.find((w) => d >= w.from && d <= w.to) || null : null);

// ── grammar questions: one bank per node (questions/<node>.json), loaded when needed ──
export const nodeOf = (qid) => qid.replace(/-\d+$/, '');
function loadBank(id) {
  const m = banks;
  if (!m.has(id)) {
    const p = material(current.root, `questions/${id}.json`, lang).then((qs) => qs.map((q) => Object.assign({ node: id }, q)));
    m.set(id, p);
    p.catch(() => m.delete(id));
  }
  return m.get(id);
}
/** The questions with these ids, as a Map id → question. */
export async function loadQuestions(ids) {
  const nodeIds = [...new Set(ids.map(nodeOf))];
  const all = (await Promise.all(nodeIds.map(loadBank))).flat();
  const byId = new Map(all.map((q) => [q.id, q]));
  return new Map(ids.filter((id) => byId.has(id)).map((id) => [id, byId.get(id)]));
}

// ── Remediation days: the learner's three weakest grammar points ──
const WEAK_UNTIL_DAY = 30, WEAK = 3;
const remedialTotal = () => course.remedialQuestions || course.quotas.high.grammar;

/** The weakest grammar points taught by Day 30 (in a long course, before day d): lowest accuracy first (unpractised = 50 %), then most practised, then earliest. */
export function weakestNodes(S, d = S.day) {
  const until = course.weeks ? Math.max(WEAK_UNTIL_DAY, d - 1) : WEAK_UNTIL_DAY;
  const stat = {};
  for (const g of Object.values(S.grammar)) {
    const x = stat[g.nodeId] || (stat[g.nodeId] = { a: 0, c: 0 });
    x.a++; if (g.correct) x.c++;
  }
  return nodes.filter((n) => n.firstDay <= until).map((n) => {
    const x = stat[n.id] || { a: 0, c: 0 };
    return { id: n.id, a: x.a, score: x.a ? x.c / x.a : 0.5, day: n.firstDay };
  }).sort((p, q) => p.score - q.score || q.a - p.a || p.day - q.day).slice(0, WEAK).map((x) => x.id);
}

/** A remediation day's grammar points: the ones fixed when the day was first opened, else the current weakest. */
export const remedialNodes = (S, d) => (S.remedial[String(d)] || weakestNodes(S, d));

/** 12 questions: half on the weakest point, then 30 % and 20 %, interleaved; each point continues its bank after what was already taught. */
function remedialIds(S, d) {
  const ids = remedialNodes(S, d), total = remedialTotal();
  const a = Math.ceil(total * 0.5), b = Math.ceil((total - a) * 0.6), left = [a, b, total - a - b].slice(0, ids.length);
  const seq = [];
  while (seq.length < total && left.some((x) => x > 0)) left.forEach((x, i) => { if (x > 0 && seq.length < total) { seq.push(ids[i]); left[i]--; } });
  const used = {};
  for (const [p, points] of Object.entries(S.remedial)) if (Number(p) < d) for (const id of remedialSequenceNodes(points)) used[id] = (used[id] || 0) + 1;
  const ord = {};
  return seq.map((id) => {
    const n = node(id), k = (n.taught + (used[id] || 0) + (ord[id] = (ord[id] || 0) + 1) - 1) % n.bank;
    return `${id}-${String(k + 1).padStart(2, '0')}`;
  });
}
function remedialSequenceNodes(ids) {
  const total = remedialTotal(), a = Math.ceil(total * 0.5), b = Math.ceil((total - a) * 0.6);
  return ids.flatMap((id, i) => Array(i === 0 ? a : i === 1 ? b : total - a - b).fill(id));
}

/** The day's grammar question ids in order (the plan is a prefix). */
export const grammarIds = (day, S) => (day.remedial ? remedialIds(S, day.day) : day.grammar);
const focusIds = (day, S) => (day.remedial ? remedialNodes(S, day.day) : day.focus);

/** What is due on a day at an intensity: a prefix of the day's fixed sequences. */
export function plan(day, intensity, S) {
  const q = course.quotas[intensity] || course.quotas.standard;
  if (course.weeks) return tieredPlan(day, q, S);
  return {
    atelier: [],
    grammar: grammarIds(day, S).slice(0, q.grammar),
    reading: day.items.reading.slice(0, q.reading),
    listening: day.items.listening.slice(0, q.listening),
    writing: day.items.writing.slice(0, q.writing),
    speaking: day.items.speaking.slice(0, q.speaking),
    application: day.items.application.slice(0, q.application),
    production: productionPrompts(focusIds(day, S), q.production),
    vocab: day.vocab.slice(0, q.vocab),
    targets: { production: q.production, review: q.review }
  };
}

/** A long course: the items whose tier is due; the quotas bound the practice around them. */
function tieredPlan(day, q, S) {
  const due = (m) => itemsOf(day, m).filter((x) => x.tier <= q.tier);
  const focus = focusIds(day, S) || [];
  return {
    ...Object.fromEntries(MODULES.map((m) => [m, m === 'grammar' ? grammarIds(day, S).slice(0, day.remedial ? q.remedial : q.grammar) : due(m)])),
    production: focus.length ? productionPrompts(focus, q.production, day.promptsFrom) : [],
    vocab: day.vocab.slice(0, q.vocab),
    targets: { production: focus.length ? q.production : 0, review: q.review }
  };
}

/** Output practice: each focus node's prompts (padded like a teacher would), two sentences each. */
function productionPrompts(ids, target, from = 0) {
  const need = Math.ceil(target / 2);
  return ids.map((id) => {
    const n = node(id), prompts = n.prompts.slice(from, from + need);
    while (prompts.length < need) prompts.push(t('production.extraPrompt', { name: n.name }));
    return { node: n, prompts };
  });
}

// ── Spaced review: earlier days' grammar and chunks, at growing intervals ──
const GAPS = [1, 3, 7, 14, 21, 30, 45];

/**
 * The day's review sequence (the plan is a prefix): from the nearest earlier
 * days first, alternating a grammar question and a chunk, so each day
 * resurfaces at 1, 3, 7, 14, 21, 30 and 45 days (a long course sets
 * wider gaps: course.gaps). Day 1 reviews itself.
 */
export async function reviewItems(d, S) {
  const total = course.quotas.high.review;
  const sources = (course.gaps || GAPS).map((g) => d - g).filter((s) => s >= 1);
  if (!sources.length) sources.push(d);
  const srcDays = await Promise.all(sources.map(loadDay));
  const out = [], seen = new Set();
  const add = (x) => { if (out.length < total && !seen.has(x.key)) { seen.add(x.key); out.push(x); } };
  for (let r = 0; out.length < total && r < total; r++) {
    for (const src of srcDays) {
      const g = src.remedial ? (S.remedial[String(src.day)] ? remedialIds(S, src.day) : []) : src.grammar;
      if (g.length) { const id = g[(d + r) % g.length]; add({ key: `g:${src.day}:${id}`, kind: 'g', src: src.day, id }); }
      const v = src.vocab;
      if (v.length) { const c = v[(d + 3 * r) % v.length]; add({ key: `v:${src.day}:${c.id}`, kind: 'v', src: src.day, id: c.id, chunk: c }); }
    }
  }
  const qs = await loadQuestions(out.filter((x) => x.kind === 'g').map((x) => x.id));
  for (const x of out) if (x.kind === 'g') x.question = qs.get(x.id);
  return out.filter((x) => x.kind === 'v' || x.question);
}
