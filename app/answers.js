/**
 * Comprehension answers, as the official papers ask them (pure functions, no storage).
 *
 *   choice — {options, answer}: the index of the option chosen.
 *   cite   — {options: [Vrai, Faux], answer, cite}: true or false, justified by quoting the text;
 *            stored as {c: the option chosen, j: the quotation}. As in the exam, the point needs both:
 *            the right option and a quotation of the passage that proves it. cites lists other
 *            passages that prove it as well.
 *   open   — {open: true, accept, need?, model}: a short answer written out; stored as the text.
 *            accept lists the elements the answer must contain (each one a list of accepted
 *            wordings); need is how many of them it must contain (all by default). No list foresees every
 *            right wording: an answer refused can be claimed by the learner, who has compared it with the
 *            model (as an examiner would accept any equivalent answer); it is then stored as {t: text, ok: true}.
 *
 * The workshop kinds (views/exercise.js), named by q.kind, one stored answer each:
 *
 *   multi   — {options, key: [i…]}: several right options; stored as the indexes ticked.
 *   order   — {lines}: listed in the right order, shown shuffled; stored as the learner's order.
 *   match   — {left, right, key: [right index of each left]}: pairs, or a sorting into categories.
 *   cloze   — {text} with the gaps marked [[word|variant]]; stored as the words typed. With `free`, the
 *             author's own choice of word: another one is not a mistake.
 *   find    — {segs, key: [i…]}: the passages of a text that answer the question.
 *   dictee  — {audio, from, to, text}: a passage of a recording written down; right from 90 % of its words.
 *   plural  — {options, notes}: several defensible readings, each with its comment; stored as {c, j},
 *             the reading chosen and its justification. There is no wrong answer.
 *   rewrite — {given, start?, model, models?}: a sentence to write differently, compared with models. No wrong answer.
 *   write   — {min, max, models}: a few lines written under a constraint, compared with models. No wrong answer.
 *
 * Wordings are compared without case, accents or punctuation, word by word; the elements of an
 * open answer also without their endings (plural, feminine, common verb forms).
 */
export const fold = (s) => String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/[^a-z0-9]+/g, ' ').trim();
const words = (s) => fold(s).split(' ').filter(Boolean);

export const kindOf = (q) => q.kind || (q.open ? 'open' : q.cite ? 'cite' : 'choice');

/** The quotation is the expected passage: five words of it in a row, or most of its content words. */
export function quotes(text, cite) {
  const a = words(text), b = words(String(cite).replace(/…|\[…\]/g, ' '));
  if (a.length < 3 || !b.length) return false;
  const run = Math.min(5, b.length), hay = ` ${a.join(' ')} `;
  for (let i = 0; i + run <= b.length; i++) if (hay.includes(` ${b.slice(i, i + run).join(' ')} `)) return true;
  const content = b.filter((w) => w.length > 3), have = new Set(a);
  return content.length > 0 && content.filter((w) => have.has(w)).length / content.length >= 0.6;
}

/**
 * A word without its inflection, so that a learner who writes « exclusifs » or « répètent » is not
 * marked wrong because the key says « exclusive » or « répéter ». Short words are left alone.
 */
export function stem(w) {
  if (w.length < 5) return w.replace(/s$/, '');
  const s = w.replace(/[sx]$/, '').replace(/(?:er|ent|ait|aient|ant|ez|ee|e)$/, '').replace(/v$/, 'f');
  return s.length >= 3 ? s : w;
}

/** How many of the expected elements a written answer contains. */
export function elementsFound(text, accept) {
  const line = (s) => ` ${words(s).map(stem).join(' ')} `;
  const hay = line(text);
  return accept.filter((alts) => alts.some((alt) => { const w = line(alt); return w.trim() && hay.includes(w); })).length;
}

export const needed = (q) => (Number.isInteger(q.need) ? q.need : q.accept.length);

/** The text of an open answer, and whether the learner claimed it as equivalent to the model. */
export const written = (v) => (typeof v === 'string' ? v : v && typeof v.t === 'string' ? v.t : '');
export const claimed = (v) => Boolean(v && typeof v === 'object' && v.ok === true && written(v).trim());

export const answered = (v) => v !== undefined && v !== null;

/** Kinds without a wrong answer: they count as done, never as right or wrong. */
export const graded = (q) => !(['plural', 'write', 'rewrite'].includes(q.kind) || (q.kind === 'cloze' && q.free));

const same = (a, b) => Array.isArray(a) && a.length === b.length && [...a].sort((x, y) => x - y).every((x, i) => x === b[i]);
/** A word as typed in a gap or a dictation: accents count; case, spacing and punctuation do not. */
const strict = (s) => String(s == null ? '' : s).normalize('NFC').toLowerCase().replace(/[’‘ʼ`´]/g, "'").replace(/œ/g, 'oe').replace(/æ/g, 'ae')
  .replace(/[^\p{L}\p{N}'-]+/gu, ' ').trim();

/** The gaps of a cloze: the accepted words of each, the author's first. */
export const gaps = (text) => [...text.matchAll(/\[\[(.+?)\]\]/g)].map((m) => m[1].split('|'));
export const gapRight = (alts, typed) => strict(typed) !== '' && alts.some((a) => strict(a) === strict(typed));

/** Order questions: how the lines are first shown (the same for everyone, never in the right order). */
export function shuffled(q) {
  const n = q.lines.length, out = q.lines.map((_, i) => i);
  let h = 7;
  for (const c of q.stem) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = (h >>> 8) % (i + 1); [out[i], out[j]] = [out[j], out[i]]; }
  return out.every((x, i) => x === i) ? [...out.slice(1), out[0]] : out;
}

/**
 * A dictation against the text heard, word by word (longest common subsequence):
 * [{w, ok}] for the expected words, and the share of them written right.
 */
export function dictation(text, typed) {
  const show = String(text).split(/\s+/).filter(Boolean), a = show.map(strict), b = strict(typed).split(' ').filter(Boolean);
  const L = Array.from({ length: a.length + 1 }, () => new Uint16Array(b.length + 1));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const ok = a.map((x) => x === ''); // a lone punctuation mark is not a word
  for (let i = 0, j = 0; i < a.length && j < b.length;) {
    if (a[i] === b[j]) { ok[i] = true; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
  }
  const n = a.filter(Boolean).length;
  return { words: show.map((w, i) => ({ w, ok: ok[i] })), share: n ? a.filter((x, i) => x && ok[i]).length / n : 0 };
}

/** How many parts of a workshop answer are right: {right, total}. */
export function parts(q, v) {
  switch (q.kind) {
    case 'order': return { right: q.lines.filter((_, i) => v && v[i] === i).length, total: q.lines.length };
    case 'match': return { right: q.key.filter((k, i) => v && v[i] === k).length, total: q.key.length };
    case 'cloze': { const g = gaps(q.text); return { right: g.filter((alts, i) => v && gapRight(alts, v[i])).length, total: g.length }; }
    case 'multi': case 'find': return { right: q.key.filter((k) => (v || []).includes(k)).length, total: q.key.length };
    default: return { right: isCorrect(q, v) ? 1 : 0, total: 1 };
  }
}

export function isCorrect(q, v) {
  if (!answered(v)) return false;
  switch (kindOf(q)) {
    case 'open': return claimed(v) || elementsFound(written(v), q.accept) >= needed(q);
    case 'cite': return typeof v === 'object' && v.c === q.answer && [q.cite, ...(q.cites || [])].some((c) => quotes(v.j, c));
    case 'multi': case 'find': return same(v, q.key);
    case 'order': case 'match': { const p = parts(q, v); return p.right === p.total; }
    case 'cloze': { if (q.free) return true; const p = parts(q, v); return p.right === p.total; }
    case 'dictee': return dictation(q.text, v).share >= 0.9;
    case 'plural': case 'write': case 'rewrite': return true;
    default: return v === q.answer;
  }
}

/** A right answer, as a learner would give it. */
export function expected(q) {
  switch (kindOf(q)) {
    case 'open': case 'rewrite': return q.model;
    case 'cite': return { c: q.answer, j: q.cite };
    case 'multi': case 'find': case 'match': return q.key.slice();
    case 'order': return q.lines.map((_, i) => i);
    case 'cloze': return gaps(q.text).map((g) => g[0]);
    case 'dictee': return q.text;
    case 'plural': return { c: 0, j: q.notes[0] };
    case 'write': return q.models[0];
    default: return q.answer;
  }
}

/** The option chosen (choice, cite and plural), or null. */
export const chosen = (q, v) => (!answered(v) ? null : ['cite', 'plural'].includes(kindOf(q)) ? v.c : kindOf(q) === 'choice' ? v : null);

/** An answer in words, for the archive. */
export function inWords(q, v) {
  switch (kindOf(q)) {
    case 'choice': return q.options[v];
    case 'cite': case 'plural': return `${q.options[v.c]} — « ${v.j} »`;
    case 'multi': return v.map((i) => q.options[i]).join(' ; ');
    case 'find': return v.map((i) => q.segs[i]).join(' ; ');
    case 'order': return v.map((i) => i + 1).join(' → ');
    case 'match': return q.left.map((l, i) => `${l} → ${q.right[v[i]] || '…'}`).join(' ; ');
    case 'cloze': return v.join(' ; ');
    case 'open': return written(v);
    default: return String(v);
  }
}
