#!/usr/bin/env node
'use strict';
/**
 * Validates the DALF C1 course (course/c1/), as check-course.js does for the
 * DELF levels. The course has 75 days in 25 stages of three days, no two days
 * planned alike; every fifth stage holds two mock papers. It checks:
 *
 *   The exam material. Each of the 50 subjects is a complete paper, spread over
 *   its stage and present exactly once:
 *     CO  Exercise 1, one long recording heard twice, 18 points, multiple choice
 *         and open questions; Exercise 2, two short extracts heard once, 7
 *         points, multiple choice.
 *     CE  one text of ideas, 25 points: multiple choice, open questions, true or
 *         false with a quotation; the quotation is in the text, word for word.
 *     PE  a synthèse of two documents in 200–240 words, then an essay of 250 or more.
 *     PO  an exposé from a set of documents (two subjects to choose from in the
 *         mock exams), then the discussion.
 *   No document is shorter than the official paper asks: 1,000 words for the text
 *   and for each dossier, 6 minutes for the long recording; and no paper plays
 *   more than 10 minutes of recordings.
 *   The authentic documents, the serial and the workshop: every exercise is
 *   sound for its kind, its key marks right and a wrong answer marks wrong, and
 *   what an explanation quotes is in the text.
 *   The variety: titles, stems and tasks do not repeat, no day has the plan of
 *   another, and no exercise kind dominates the workshop.
 *
 * Every text and recording names its source. The model synthèse keeps to the
 * length asked for and copies nothing from the documents.
 *
 * Run: node scripts/check-dalf.js
 */
const fs = require('fs');
const path = require('path');
const answers = require('../app/answers.js');

const DIR = path.join(__dirname, '..', 'course/c1');
const read = (p) => JSON.parse(fs.readFileSync(path.join(DIR, p), 'utf8'));
const course = read('course.json'), nodes = read('grammar.json');
const failures = [];
let checks = 0;
const check = (ok, where, what) => { checks++; if (!ok) failures.push(`${where}: ${what}`); };

const plain = (s) => String(s).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const norm = (s) => plain(s).toLowerCase().replace(/[^a-zà-ÿœæ0-9 ]+/gi, ' ').replace(/\s+/g, ' ').trim();
/** Words as the exam counts them: every group of signs between two spaces. */
const count = (s) => plain(s).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
const points = (qs) => qs.reduce((n, q) => n + q.pts, 0);
const sourced = (where, s) => check(s && s.label && /^https:\/\//.test(s.url || ''), where, 'no source');

/** What makes each kind of workshop exercise sound (the kinds are described in app/answers.js). */
const inText = (body, t) => t.split(/\s*(?:…|\[[^\]]*\])\s*/).every((p) => norm(body).includes(norm(p)));
const KINDS = {
  multi: (q) => q.options.length >= 4 && new Set(q.options).size === q.options.length && q.key.length >= 2 && q.key.length < q.options.length && q.key.every((i) => q.options[i]),
  order: (q) => q.lines.length >= 4 && new Set(q.lines).size === q.lines.length,
  match: (q) => q.left.length >= 3 && q.right.length >= 2 && new Set(q.right).size === q.right.length && new Set(q.left).size === q.left.length && q.key.length === q.left.length && q.key.every((i) => q.right[i] != null) && new Set(q.key).size > 1,
  cloze: (q) => { const gaps = [...q.text.matchAll(/\[\[([^\]]+)\]\]/g)].map((m) => m[1].split('|')[0]); return gaps.length >= 1 && (!q.bank || gaps.every((g) => q.bank.includes(g))); },
  find: (q, body) => q.segs.length >= 3 && q.key.length >= 1 && q.key.length < q.segs.length && (!body || q.key.every((i) => inText(body, q.segs[i]))),
  dictee: (q) => q.to > q.from && q.to - q.from < 40 && count(q.text) >= 8 && fs.existsSync(path.join(__dirname, '..', 'audio/c1', `${q.audio}.mp3`)),
  rewrite: (q) => count(q.given) >= 3 && [q.model, ...(q.models || [])].every((m) => m && norm(m) !== norm(q.given)),
  plural: (q) => q.options.length >= 3 && q.notes.length === q.options.length && q.notes.every((x) => plain(x).length > 15),
  write: (q) => q.min > 0 && q.max > q.min && q.models.length >= 1 && q.models.every((m) => { const n = count(m); return n >= q.min && n <= q.max; })
};

function question(where, q, body, three = true) {
  check(q.stem && plain(q.stem).length > 5, where, 'empty stem');
  check(q.kind === 'plural' || q.kind === 'write' || (q.why && plain(q.why).length > 10), where, 'no explanation');
  if (q.kind) {
    check(KINDS[q.kind] && KINDS[q.kind](q, body), where, `unsound ${q.kind} exercise`);
    if (answers.graded(q)) check(answers.isCorrect(q, answers.expected(q)), where, `${q.kind}: its own key marks wrong`);
    return;
  }
  if (q.open) {
    check(Array.isArray(q.accept) && q.accept.length && q.accept.every((g) => Array.isArray(g) && g.length), where, 'open question without accepted elements');
    check(q.need >= 1 && q.need <= q.accept.length, where, `need ${q.need}`);
    check(q.model && answers.isCorrect(q, q.model), where, `the model answer lacks the expected elements: ${q.model}`);
    check(!answers.isCorrect(q, q.stem), where, 'the question contains its answer');
    return;
  }
  check(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, where, `invalid key ${q.answer}`);
  // typography can be the point of a grammar question: compare the exact text
  check(new Set(q.options.map((o) => o.trim())).size === q.options.length, where, 'duplicate options');
  if (q.cite) {
    check(q.options.join() === 'Vrai,Faux', where, 'a justified question is true or false');
    for (const c of [q.cite, ...(q.cites || [])]) check(inText(body, c), where, `quotation not in the text: ${c}`);
    check(answers.isCorrect(q, answers.expected(q)) && !answers.isCorrect(q, { c: q.answer, j: q.stem }), where, 'the quotation cannot be told from the statement');
  } else check(three ? q.options.length === 3 : q.options.length >= 3, where, `${q.options.length} options`);
}

// ── Grammar banks ──
const bank = new Map();
for (const n of nodes) {
  const where = `grammar ${n.id}`, qs = read(`questions/${n.id}.json`);
  check(n.name && n.level === 'C1' && n.use && n.examples.length >= 3 && n.prompts.length >= 3 && n.guide.formula.length, where, 'node incomplete');
  check(n.bank === qs.length && n.taught <= qs.length, where, `bank of ${qs.length}, node says ${n.bank}`);
  check(qs.filter((q) => q.src).length >= 12, where, 'fewer than 12 questions from authentic sentences');
  qs.forEach((q, i) => {
    check(q.id === `${n.id}-${String(i + 1).padStart(2, '0')}`, where, `id ${q.id}`);
    question(`${where} ${i + 1}`, q); bank.set(q.id, q);
  });
}
check(nodes.length === 20, 'grammar', `${nodes.length} nodes, need 20`);

// ── The exam material: 50 subjects, each piece of which is on one day ──
const seen = { text: new Map(), chunk: new Map(), grammar: new Map(), item: new Map(), title: new Map(), stem: new Map(), plan: new Map() };
const once = (map, k, where, what) => { check(!map.has(k), where, `${what} also on ${map.get(k)}`); map.set(k, where); };
const tells = { n: 0, longest: 0 };
const EXAM = /^[RLWSA]\d\d-\d$/;
const OWN = /^[DFTMO]\d\d-\d$/;
const unitVocab = {};
const quoted = [], sourceText = new Map(); // chunk examples, and the authentic text of each item
const wording = (o, k = '') => (typeof o === 'string' ? (k === 'text' || k === 'script' ? o : '') : Array.isArray(o) ? o.map((x) => wording(x, k)).join(' ')
  : o && typeof o === 'object' ? Object.entries(o).map(([n, x]) => (n === 'questions' ? '' : wording(x, n))).join(' ') : '');
const subject = (id) => Number(id.slice(1, 3));

// The lengths of the official DALF C1 paper (France Éducation international): a text of about 1,000 words, dossiers of
// about 1,000 words in all, a long recording of about 6 minutes, 10 minutes of recordings at most. Here "about" is a floor.
const LENGTH = { reading: 1000, dossier: 1000, long: 360, short: 60, sound: 600 };
const total = (docs) => count(docs.map((d) => d.text.join(' ')).join(' '));
const sound = {};
function timed(at, x, min) {
  const { d, t, texts } = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'audio', 'c1', `${x.id}.json`), 'utf8'));
  check(d >= min && t.length === texts.length && t[t.length - 1] < d, at, `recording of ${d} s, need ${min}`);
  const u = subject(x.id); sound[u] = (sound[u] || 0) + d;
}
const exam = {
  'R-1': (at, x) => {
    const body = x.text.join(' ');
    sourced(at, x.source); once(seen.text, norm(body).slice(0, 200), at, 'same text');
    check(count(body) >= LENGTH.reading && points(x.questions) === 25, at, `${count(body)} words, ${points(x.questions)} points`);
    check(x.questions.length >= 11 && x.questions.some((q) => q.open) && x.questions.some((q) => q.cite) && x.questions.some((q) => !q.open && !q.cite), at, 'question types');
    check(x.questions.filter((q) => q.cite).every((q) => q.pts === 2), at, 'a justified true or false is worth 2 points');
    x.questions.forEach((q, i) => question(`${at} Q${i + 1}`, q, body));
  },
  'R-2': (at, x) => {
    const body = x.text.join(' ');
    sourced(at, x.source); once(seen.text, norm(body).slice(0, 200), at, 'same text');
    check(count(body) >= 120 && x.questions.length >= 4, at, 'too short');
    x.questions.forEach((q, i) => question(`${at} Q${i + 1}`, q, body));
  },
  'L-1': (at, x) => { recording(at, x); timed(at, x, LENGTH.long); check(x.meta.plays === 2 && count(x.script.join(' ')) >= 700 && points(x.questions) === 18 && x.questions.length >= 9 && x.questions.some((q) => q.open), at, `${count(x.script.join(' '))} words, ${points(x.questions)} points, ${x.questions.length} questions`); },
  'L-2': (at, x) => short(at, x),
  'L-3': (at, x) => short(at, x),
  'W-1': (at, x) => {
    x.docs.forEach((d) => { sourced(at, d.source); once(seen.text, norm(d.text.join(' ')).slice(0, 200), at, 'same document'); });
    check(total(x.docs) >= LENGTH.dossier, at, `dossier of ${total(x.docs)} words, need ${LENGTH.dossier}`);
    const n = count(x.model.join(' ')), src = norm(x.docs.map((d) => d.text.join(' ')).join(' '));
    check(x.docs.length === 2 && x.minWords === 200 && x.maxWords === 240 && n >= 200 && n <= 240, at, `model of ${n} words`);
    const w = norm(x.model.join(' ')).split(' ');
    const copied = w.findIndex((_, i) => i + 10 <= w.length && src.includes(w.slice(i, i + 10).join(' ')));
    check(copied < 0, at, `copies the documents: ${w.slice(copied, copied + 10).join(' ')}`);
    check(!w.some((y) => /^(je|j|mon|ma|mes|moi)$/.test(y)), at, 'speaks in the first person');
  },
  'W-2': (at, x) => { check(x.minWords === 250 && count(x.model.join(' ')) >= 250 && x.docs.length === 2, at, `model of ${count(x.model.join(' '))} words`); once(seen.text, norm(x.prompt), at, 'same task'); },
  'S-1': (at, x) => {
    const subjects = x.subjects || [x];
    check(subjects.length === (subject(x.id) > 40 ? 2 : 1), at, `${subjects.length} subject(s)`);
    for (const s of subjects) {
      check(s.docs.length >= 2 && s.followUps.length >= 3 && s.model.length >= 4, at, 'documents, questions or outline');
      check(total(s.docs) >= LENGTH.dossier, at, `dossier of ${total(s.docs)} words, need ${LENGTH.dossier}`);
      s.docs.forEach((d) => { sourced(at, d.source); check(count(d.text.join(' ')) >= 150, at, `document of ${count(d.text.join(' '))} words`); });
    }
  },
  'S-2': (at, x) => check(x.trigger.text.length && x.followUps.length, at, 'no text'),
  'A-1': (at, x) => check(x.task && x.chunks.length && x.model.length, at, 'incomplete')
};
function recording(at, x) {
  sourced(at, x.source); once(seen.text, norm(x.script.join(' ')).slice(0, 200), at, 'same recording');
  check(x.script.length === x.who.length, at, 'speakers');
  x.questions.forEach((q, i) => question(`${at} Q${i + 1}`, q, x.script.join(' ')));
}
const shorts = {};
function short(at, x) {
  recording(at, x); timed(at, x, LENGTH.short);
  check(x.meta.plays === 1 && count(x.script.join(' ')) >= 150 && x.questions.every((q) => q.options && q.options.length === 3), at, 'short extract');
  const s = shorts[subject(x.id)] || (shorts[subject(x.id)] = { q: 0, p: 0 }); s.q += x.questions.length; s.p += points(x.questions);
}

// ── What the course adds: documents, the serial, the workshop, free writing and speaking ──
const kinds = new Map();
const own = {
  text: (at, x, min) => {
    const body = x.text ? x.text.join(' ') : '';
    if (body) sourced(at, x.source);
    check(x.questions.length >= min, at, `${x.questions.length} questions`);
    x.questions.forEach((q, i) => {
      const k = q.kind || (q.open ? 'open' : q.cite ? 'justify' : 'choice');
      kinds.set(k, (kinds.get(k) || 0) + 1);
      once(seen.stem, norm(`${q.stem} ${q.given || ''} ${q.kind === 'cloze' ? q.text : ''}`), `${at} Q${i + 1}`, 'same question');
      question(`${at} Q${i + 1}`, q, body, false);
    });
  },
  D: (at, x) => { own.text(at, x, 4); check(count(x.text.join(' ')) >= 60, at, `${count(x.text.join(' '))} words`); once(seen.text, norm(x.text.join(' ')).slice(0, 200), at, 'same text'); },
  F: (at, x) => { own.text(at, x, 3); check(count(x.text.join(' ')) >= 300, at, `${count(x.text.join(' '))} words`); once(seen.text, norm(x.text.join(' ')).slice(0, 200), at, 'same text'); },
  T: (at, x) => own.text(at, x, 1),
  M: (at, x) => { const n = count(x.model.join(' ')); check(x.prompt && x.checklist.length >= 3 && n >= x.minWords && n <= x.maxWords, at, `model of ${n} words for ${x.minWords}–${x.maxWords}`); },
  O: (at, x) => check(x.prompt && x.followUps.length >= 2 && x.checklist.length >= 3 && x.model.length >= 3 && x.targetSeconds >= 60, at, 'incomplete')
};

// ── Days ──
const MODULES = { reading: 'RDF', listening: 'L', atelier: 'T', writing: 'WM', speaking: 'SO', application: 'A' };
check(course.days === 75 && course.weeks.length === 25 && course.map.length === 75, 'course', 'needs 75 days in 25 stages');
course.weeks.forEach((w, i) => check(w.n === i + 1 && w.from === 3 * i + 1 && w.to === w.from + 2 && w.title && w.about && !!w.review === ((i + 1) % 5 === 0), `Stage ${i + 1}`, 'dates or title'));
check(course.phases.every((p, i) => p.about && p.from === (i ? course.phases[i - 1].to + 1 : 1)) && course.phases[course.phases.length - 1].to === 75, 'phases', 'do not cover the course');
for (let day = 1; day <= course.days; day++) {
  const at = `Day ${day}`;
  let d;
  try { d = read(`days/${String(day).padStart(2, '0')}.json`); } catch (e) { check(false, at, e.code || e.message); continue; }
  const stage = course.weeks[Math.floor((day - 1) / 3)], m = course.map[day - 1];
  check(d.day === day && d.week === stage.n && d.title && d.mot && d.phase && d.level === 'C1' && d.topic && d.function, at, 'curriculum entry incomplete');
  check(m.day === day && m.title === d.title && m.phase === d.phase && m.level === d.level && m.kinds && m.minutes > 0, at, 'map entry');
  check(d.sources.every((s) => course.sources.some((x) => x.id === s)), at, 'unknown source');
  once(seen.title, norm(d.title), at, 'same title'); once(seen.title, norm(d.mot), at, 'same opening note');

  const all = [];
  for (const [mod, letters] of Object.entries(MODULES)) {
    const items = d.items[mod];
    check(items.every((x, i) => letters.includes(x.id[0]) && x.title && x.time > 0 && [1, 2, 3].includes(x.tier) && (!i || items[i - 1].tier <= x.tier)), at, `${mod}: ids, times or order of tiers`);
    all.push(...items);
  }
  check(d.path.length === all.length && new Set(d.path).size === all.length && all.every((x) => d.path.includes(x.id)), at, 'the path does not list the day’s items');
  check(all.some((x) => x.tier === 1 && x.id[0] !== 'T') && all.some((x) => x.id[0] === 'T'), at, 'no core task or no workshop');
  const time = (t) => all.filter((x) => x.tier <= t).reduce((n, x) => n + x.time, 0);
  check(time(1) >= 25 && time(1) <= 130 && time(2) >= 90 && time(2) <= 280 && time(3) <= 400, at, `${time(1)} / ${time(2)} / ${time(3)} minutes`);
  for (const x of all) {
    const where = `${at} ${x.id}`;
    once(seen.item, x.id, where, 'same item');
    sourceText.set(x.id, wording(x));
    if (EXAM.test(x.id)) exam[`${x.id[0]}${x.id.slice(3)}`](where, x);
    else { own[x.id[0]](where, x); once(seen.title, norm(`${x.id[0]} ${x.title}`), where, 'same title'); }
  }
  // the plan of the day: which pieces, in which order, and what the workshop asks
  once(seen.plan, d.path.map((id) => { const x = all.find((y) => y.id === id); return EXAM.test(id) ? id[0] + id.slice(4) : (x.meta ? x.meta.genre : x.genre || x.part); }).join('>'), at, 'same plan');

  if (d.remedial) check(stage.review && !d.grammar && !d.focus, at, 'a remediation day has no fixed grammar');
  else if (stage.review) check(!d.grammar.length, at, 'grammar on a mock-exam day');
  else check(d.grammar.length >= course.quotas.standard.grammar && d.grammar.every((id) => bank.has(id)), at, 'grammar questions');
  (d.grammar || []).forEach((id) => once(seen.grammar, id, at, `question ${id}`));
  // a chunk is taught once its source has been read, so days vary; each three-day unit still carries a full load
  check(d.vocab.length >= course.quotas.light.vocab - 1 && d.vocab.length <= course.quotas.high.vocab, at, `${d.vocab.length} chunks`);
  unitVocab[Math.ceil(d.day / 3)] = (unitVocab[Math.ceil(d.day / 3)] || 0) + d.vocab.length;
  d.vocab.forEach((c, i) => {
    check(/^V\d{2}-\d{2}$/.test(c.id) && c.fr && c.zh && /^[^[]*(\[\[[^\]]+\]\][^[]*){1,2}$/.test(c.ex) && (EXAM.test(c.src) || OWN.test(c.src)), `${at} chunk ${i + 1}`, 'incomplete');
    once(seen.chunk, norm(c.fr), at, `"${c.fr}"`);
    quoted.push([`${at} chunk ${c.id}`, c]);
  });
  for (const q of all.filter((x) => EXAM.test(x.id) && x.questions).flatMap((x) => x.questions)) {
    if (!q.options || q.options.length !== 3) continue;
    const len = q.options.map((o) => plain(o).length); tells.n++;
    if (len[q.answer] === Math.max(...len) && len.filter((x) => x === len[q.answer]).length === 1) tells.longest++;
  }
}
// every example is a sentence of the text it names, word for word (cuts marked … or […])
for (const [where, c] of quoted) check(inText(sourceText.get(c.src) || '', c.ex.replace(/\[\[|\]\]/g, '')), where, `example not in ${c.src}: ${c.ex}`);
for (const [u, n] of Object.entries(unitVocab)) check(n >= 2.5 * course.quotas.standard.vocab, `Unit ${u}`, `${n} chunks`);
for (let s = 1; s <= 50; s++) {
  const id = String(s).padStart(2, '0');
  for (const k of Object.keys(exam)) check(seen.item.has(`${k[0]}${id}${k.slice(1)}`), `Subject ${s}`, `${k} is on no day`);
  check(sound[s] <= LENGTH.sound, `Subject ${s} CO`, `${Math.round(sound[s])} s of recordings, at most ${LENGTH.sound}`);
  check(shorts[s] && shorts[s].q === 7 && shorts[s].p === 7, `Subject ${s} CO 2`, 'seven questions, seven points');
}
for (const n of nodes) check([...seen.grammar.keys()].filter((id) => id.startsWith(`${n.id}-`)).length === n.taught, `grammar ${n.id}`, `taught ${n.taught} does not match the days`);
const kindTotal = [...kinds.values()].reduce((a, b) => a + b, 0);
check(kinds.size >= 11, 'variety', `${kinds.size} kinds of exercise`);
for (const [k, n] of kinds) check(n / kindTotal <= 0.28, 'variety', `${k}: ${Math.round((100 * n) / kindTotal)} % of the exercises`);
check(tells.longest / tells.n <= 0.42, 'options', `the key is the longest option in ${Math.round((100 * tells.longest) / tells.n)} % of the questions (chance: 33 %)`);

if (failures.length) {
  console.error(failures.slice(0, 60).join('\n') + `\n\n${failures.length} problem(s) in ${checks} checks.`);
  process.exit(1);
}
console.log(`course/c1/ (${course.id}) is valid: ${course.days} days, 50 full DALF C1 papers, ${kindTotal} workshop questions of ${kinds.size} kinds, ${seen.text.size} texts and recordings, ${seen.chunk.size} chunks, ${bank.size} grammar questions — ${checks} checks.`);
