/**
 * The learner's state: settings plus learning records. Nothing derived is stored —
 * progress, completion and statistics are computed from the records (progress.js).
 *
 *   day, intensity, startedAt, onboarded             settings (study_state document)
 *   reading / listening   "<day>:<item>:<q>" = option index, or the answer in the shape answers.js gives
 *                         for its kind; the workshop's answers (items T…) are kept with the reading ones
 *   grammar               "<day>:<question>" = {day, contentId, nodeId, question, selectedIndex, correctIndex, correct, answeredAt}
 *   production            "<day>:<node>:<prompt>" = true   (done: written below or said aloud)
 *   writing / application [{day, contentId, title, text, words?, at}]
 *   speaking              [{clip, day, contentId, title, sec, at, notes?}]   clip = recording in R2, null when practised offline;
 *                         notes = the typed outline or script at the time of the round
 *   errors                [{skill, original, correct, why, at}]
 *   drafts                {writing: {"<day>:<item>": text}, application: {…}, speaking: {…},
 *                          production: {"<day>:<node>:<prompt>": sentences}}   typed text, saved as it is typed
 *   lexicon               "<day>:<chunk>" = 'known' | 'again'   (typed right / wrong; earlier: self-assessed)
 *   review                "<day>:<g|v>:<source day>:<item>" = {day, kind, src, contentId, selectedIndex?, correct, at}
 *   remedial              "<day>" = [grammar point ids]   remediation days: the weakest points, fixed when the day is opened
 *
 * Records are the same in every interface language: content is recorded as
 * the course wrote it (canonical), never as it was translated on screen.
 */

import { canonical } from './content.js';
import { written, claimed } from './answers.js';

/** A stored day is bounded by the longest course there may be; the course opened has its own length (course.days). */
export const MAX_DAYS = 400;
const DRAFT_KINDS = ['writing', 'application', 'speaking', 'production'];
export const INTENSITIES = ['light', 'standard', 'high'];

export function blank() {
  return {
    day: 1, intensity: 'standard', startedAt: null, onboarded: false,
    reading: {}, listening: {}, grammar: {}, production: {},
    writing: [], application: [], speaking: [], errors: [],
    drafts: { writing: {}, application: {}, speaking: {}, production: {} }, lexicon: {}, review: {}, remedial: {}
  };
}

const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const list = (v) => (Array.isArray(v) ? v : []);

/** A state from the server, reduced to the known shape (anything else is dropped). */
export function normalize(raw) {
  const r = obj(raw), s = blank();
  if (Number.isInteger(r.day) && r.day >= 1 && r.day <= MAX_DAYS) s.day = r.day;
  if (INTENSITIES.includes(r.intensity)) s.intensity = r.intensity;
  if (typeof r.startedAt === 'string') s.startedAt = r.startedAt;
  s.onboarded = r.onboarded === true;
  for (const k of ['reading', 'listening', 'grammar', 'production', 'lexicon', 'review']) s[k] = obj(r[k]);
  for (const [d, ids] of Object.entries(obj(r.remedial))) if (Array.isArray(ids) && ids.every((x) => typeof x === 'string')) s.remedial[d] = ids;
  for (const k of ['writing', 'application', 'speaking', 'errors']) s[k] = list(r[k]);
  s.drafts = {};
  for (const k of DRAFT_KINDS) s.drafts[k] = obj(obj(r.drafts)[k]);
  return s;
}

/**
 * The id a learner's records of an item are kept under. A text, recording or task that was replaced by a
 * new one carries a revision: records of the earlier version stay in the account, under the plain id, and
 * do not answer the new one.
 */
export const recordId = (item) => (item.rev ? `${item.id}.${item.rev}` : item.id);
export const answerKey = (day, itemId, q) => `${day}:${itemId}:${q}`;
export const grammarKey = (day, qid) => `${day}:${qid}`;
export const productionKey = (day, node, i) => `${day}:${node}:${i}`;
export const draftKey = (day, itemId) => `${day}:${itemId}`;
export const countWords = (text) => (String(text || '').match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu) || []).length;

const now = () => new Date().toISOString();
function started(S) { if (!S.startedAt) S.startedAt = now(); }

/** Reading or listening: an answer is final once given (an open one can still be claimed, below). */
export function answerChoice(S, module, day, itemId, q, option) {
  const k = answerKey(day, itemId, q);
  if (S[module][k] !== undefined) return false;
  S[module][k] = option;
  started(S);
  return true;
}

/** An open answer the marker refused: the learner, having compared it with the model, counts it as right, or takes that back. */
export function claimAnswer(S, module, day, itemId, q, ok) {
  const k = answerKey(day, itemId, q), v = S[module][k], text = written(v);
  if (!text || claimed(v) === ok) return false;
  S[module][k] = ok ? { t: text, ok: true } : text;
  return true;
}

/** Grammar: the answer as given, with the question it answered; a wrong one goes to the error book. */
export function answerGrammar(S, day, q, node, selected) {
  const k = grammarKey(day, q.id);
  if (S.grammar[k]) return false;
  const correct = selected === q.answer, at = now();
  S.grammar[k] = { day, contentId: q.id, nodeId: q.node, question: canonical(q, 'stem'), selectedIndex: selected, correctIndex: q.answer, correct, answeredAt: at };
  if (!correct) S.errors.push({ skill: node ? node.name : q.node, original: q.options[selected], correct: q.options[q.answer], why: canonical(q, 'why') || '', at });
  started(S);
  return true;
}

export function setProduction(S, day, node, i, done) {
  const k = productionKey(day, node, i);
  if (done) S.production[k] = true; else delete S.production[k];
  if (done) started(S);
}

export function saveDraft(S, module, day, itemId, text) {
  const k = draftKey(day, itemId);
  if (String(text || '').trim()) S.drafts[module][k] = text; else delete S.drafts[module][k];
}

/** Output practice typed out: the sentences are kept as typed, and writing them marks the prompt done. */
export function saveProduction(S, day, node, i, text) {
  const k = productionKey(day, node, i);
  if (String(text || '').trim()) { S.drafts.production[k] = text; setProduction(S, day, node, i, true); }
  else delete S.drafts.production[k];
}

export function submitText(S, module, day, item, text) {
  const rec = { day, contentId: recordId(item), title: item.title, text: String(text).trim(), at: now() };
  if (module === 'writing') rec.words = countWords(text);
  S[module].push(rec);
  delete S.drafts[module][draftKey(day, recordId(item))];
  started(S);
  return rec;
}

export function addSpeaking(S, day, item, clip, sec) {
  const rec = { clip: clip || null, day, contentId: recordId(item), title: item.title, sec: Math.max(0, Math.round(sec || 0)), at: now() };
  const notes = String(S.drafts.speaking[draftKey(day, recordId(item))] || '').trim();
  if (notes) rec.notes = notes;
  S.speaking.push(rec);
  started(S);
}

export function resolveError(S, index) { S.errors.splice(index, 1); }

/**
 * Spelling as the chunk check compares it: letters, accents, apostrophes and hyphens count;
 * case, spaces and punctuation do not (’ = ', œ = oe, æ = ae: keyboard variants).
 */
export const spelling = (s) => String(s || '').normalize('NFC').toLocaleLowerCase('fr')
  .replace(/[’‘ʼ`´]/g, "'").replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/[\s.,;:!?…«»"()]/g, '');
export const spelledRight = (typed, expected) => spelling(typed) !== '' && spelling(typed) === spelling(expected);

/** A chunk typed right (known) or wrong (to see again); the latest attempt counts. */
export function markChunk(S, day, id, mark) {
  S.lexicon[`${day}:${id}`] = mark === 'known' ? 'known' : 'again';
  started(S);
}

/** A spaced-review item done on `day`: a grammar question (final once answered) or a chunk recalled or not. */
export function answerReview(S, day, item, result, node) {
  const k = `${day}:${item.key}`;
  if (S.review[k]) return false;
  const at = now(), rec = { day, kind: item.kind, src: item.src, contentId: item.id, correct: false, at };
  if (item.kind === 'g') {
    const q = item.question;
    rec.selectedIndex = result; rec.correct = result === q.answer;
    if (!rec.correct) S.errors.push({ skill: node ? node.name : q.node, original: q.options[result], correct: q.options[q.answer], why: canonical(q, 'why') || '', at });
  } else rec.correct = result === true;
  S.review[k] = rec;
  started(S);
  return true;
}

/** Fixes a remediation day's grammar points the first time the day is opened. */
export function setRemedial(S, day, ids) { if (!S.remedial[String(day)]) S.remedial[String(day)] = ids.slice(); }

export function setDay(S, day) { if (Number.isInteger(day) && day >= 1 && day <= MAX_DAYS) S.day = day; }
export function setIntensity(S, v) { if (INTENSITIES.includes(v)) S.intensity = v; }
