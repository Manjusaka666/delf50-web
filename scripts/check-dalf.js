#!/usr/bin/env node
'use strict';
/**
 * Validates the DALF C1 course (course/c1/) against the official paper, as
 * check-course.js does for the DELF levels. Every day is a full paper:
 *
 *   CO  Exercise 1, one long recording heard twice, 18 points, multiple choice
 *       and open questions; Exercise 2, two short extracts heard once, 7 points,
 *       multiple choice.
 *   CE  one text of ideas, 25 points: multiple choice, open questions, true or
 *       false with a quotation; the quotation is in the text, word for word.
 *   PE  a synthèse of two documents in 200–240 words, then an essay of 250 or more.
 *   PO  an exposé from a set of documents (two subjects to choose from in the
 *       mock exams), then the discussion.
 *
 * and a page of French literature. Every text and recording names its source.
 * The model synthèse keeps to the length asked for and copies nothing from the
 * documents.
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

function question(where, q, body) {
  check(q.stem && plain(q.stem).length > 5, where, 'empty stem');
  check(q.why && plain(q.why).length > 10, where, 'no explanation');
  if (q.open) {
    check(Array.isArray(q.accept) && q.accept.length && q.accept.every((g) => Array.isArray(g) && g.length), where, 'open question without accepted elements');
    check(q.need >= 1 && q.need <= q.accept.length, where, `need ${q.need}`);
    check(q.model && answers.isCorrect(q, answers.expected(q)), where, 'the model answer lacks the expected elements');
    check(!answers.isCorrect(q, q.stem), where, 'the question contains its answer');
    return;
  }
  check(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, where, `invalid key ${q.answer}`);
  // typography can be the point of a grammar question: compare the exact text
  check(new Set(q.options.map((o) => o.trim())).size === q.options.length, where, 'duplicate options');
  if (q.cite) {
    check(q.options.join() === 'Vrai,Faux', where, 'a justified question is true or false');
    check(q.cite.split(/\s*(?:…|\[…\])\s*/).every((p) => norm(body).includes(norm(p))), where, `quotation not in the text: ${q.cite}`);
    check(answers.isCorrect(q, answers.expected(q)) && !answers.isCorrect(q, { c: q.answer, j: q.stem }), where, 'the quotation cannot be told from the statement');
  } else check(q.options.length === 3, where, `${q.options.length} options`);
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

// ── Days ──
const seen = { text: new Map(), chunk: new Map(), grammar: new Map() };
const once = (map, k, where, what) => { check(!map.has(k), where, `${what} also on ${map.get(k)}`); map.set(k, where); };
const tells = { n: 0, longest: 0 };
for (let day = 1; day <= course.days; day++) {
  const D = String(day).padStart(2, '0'), at = `Day ${day}`;
  let d;
  try { d = read(`days/${D}.json`); } catch (e) { check(false, at, e.code || e.message); continue; }
  const I = d.items, H = course.quotas.high;
  check(d.day === day && d.title && d.canDo && d.phase && d.level && d.topic, at, 'curriculum entry incomplete');
  check(d.sources.every((s) => course.sources.some((x) => x.id === s)), at, 'unknown source');
  for (const [m, l] of [['reading', 'R'], ['listening', 'L'], ['writing', 'W'], ['speaking', 'S'], ['application', 'A']]) {
    check(I[m].length === H[m] && [...I[m]].sort((a, b) => (a.id < b.id ? -1 : 1)).every((x, i) => x.id === `${l}${D}-${i + 1}` && x.title), at, `${m}: items or ids`);
  }

  const [ce, lit] = I.reading, ceText = ce.text.join(' ');
  sourced(`${at} CE`, ce.source); sourced(`${at} literature`, lit.source);
  once(seen.text, norm(ceText).slice(0, 200), `${at} CE`, 'same text'); once(seen.text, norm(lit.text.join(' ')).slice(0, 200), `${at} literature`, 'same text');
  check(count(ceText) >= 700, `${at} CE`, `${count(ceText)} words`);
  check(points(ce.questions) === 25, `${at} CE`, `${points(ce.questions)} points`);
  check(ce.questions.length >= 11 && ce.questions.some((q) => q.open) && ce.questions.some((q) => q.cite) && ce.questions.some((q) => !q.open && !q.cite), `${at} CE`, 'question types');
  check(ce.questions.filter((q) => q.cite).every((q) => q.pts === 2), `${at} CE`, 'a justified true or false is worth 2 points');
  ce.questions.forEach((q, i) => question(`${at} CE Q${i + 1}`, q, ceText));
  check(count(lit.text.join(' ')) >= 120 && lit.questions.length >= 4, `${at} literature`, 'too short');
  lit.questions.forEach((q, i) => question(`${at} literature Q${i + 1}`, q, lit.text.join(' ')));

  const [l1, l2, l3] = I.listening;
  for (const x of I.listening) {
    sourced(`${at} ${x.id}`, x.source); once(seen.text, norm(x.script.join(' ')).slice(0, 200), `${at} ${x.id}`, 'same recording');
    check(x.script.length === x.who.length, `${at} ${x.id}`, 'speakers');
    x.questions.forEach((q, i) => question(`${at} ${x.id} Q${i + 1}`, q, x.script.join(' ')));
  }
  check(l1.meta.plays === 2 && count(l1.script.join(' ')) >= 700 && points(l1.questions) === 18 && l1.questions.length >= 9 && l1.questions.some((q) => q.open), `${at} CO 1`, `${count(l1.script.join(' '))} words, ${points(l1.questions)} points, ${l1.questions.length} questions`);
  check([l2, l3].every((x) => x.meta.plays === 1 && count(x.script.join(' ')) >= 150 && x.questions.every((q) => q.options && q.options.length === 3)), `${at} CO 2`, 'short extracts');
  check(points([...l2.questions, ...l3.questions]) === 7 && l2.questions.length + l3.questions.length === 7, `${at} CO 2`, 'seven questions, seven points');

  const sy = I.writing.find((x) => x.maxWords), es = I.writing.find((x) => !x.maxWords);
  sy.docs.forEach((x) => { sourced(`${at} synthèse`, x.source); once(seen.text, norm(x.text.join(' ')).slice(0, 200), `${at} synthèse`, 'same document'); });
  const sn = count(sy.model.join(' ')), src = norm(sy.docs.map((x) => x.text.join(' ')).join(' '));
  check(sy.docs.length === 2 && sy.minWords === 200 && sy.maxWords === 240 && sn >= 200 && sn <= 240, `${at} synthèse`, `model of ${sn} words`);
  const w = norm(sy.model.join(' ')).split(' ');
  const copied = w.findIndex((_, i) => i + 10 <= w.length && src.includes(w.slice(i, i + 10).join(' ')));
  check(copied < 0, `${at} synthèse`, `copies the documents: ${w.slice(copied, copied + 10).join(' ')}`);
  check(!norm(sy.model.join(' ')).split(' ').some((x) => /^(je|j|mon|ma|mes|moi)$/.test(x)), `${at} synthèse`, 'speaks in the first person');
  check(es.minWords === 250 && count(es.model.join(' ')) >= 250 && es.docsOf === sy.id, `${at} essay`, `model of ${count(es.model.join(' '))} words`);
  once(seen.text, norm(es.prompt), `${at} essay`, 'same task');

  const [ex, li] = I.speaking, subjects = ex.subjects || [ex];
  check(subjects.length === (day > 40 ? 2 : 1), `${at} exposé`, `${subjects.length} subject(s)`);
  for (const s of subjects) {
    check(s.docs.length >= 2 && s.followUps.length >= 3 && s.model.length >= 4, `${at} exposé`, 'documents, questions or outline');
    s.docs.forEach((x) => { sourced(`${at} exposé`, x.source); check(count(x.text.join(' ')) >= 150, `${at} exposé`, `document of ${count(x.text.join(' '))} words`); });
  }
  check(li.trigger.text.length && li.followUps.length, `${at} lecture`, 'no text');
  check(I.application[0].task && I.application[0].chunks.length && I.application[0].model.length, `${at} médiation`, 'incomplete');

  if (day > 40) check(d.remedial === true && !d.grammar.length, at, 'a mock-exam day has no fixed grammar');
  else {
    check(d.grammar.length === H.grammar && d.grammar.every((id) => bank.has(id)), at, 'grammar questions');
    d.grammar.forEach((id) => once(seen.grammar, id, at, `question ${id}`));
  }
  check(d.vocab.length === H.vocab, at, `${d.vocab.length} chunks`);
  d.vocab.forEach((c, i) => {
    check(c.id === `V${D}-${String(i + 1).padStart(2, '0')}` && c.fr && c.zh && /^[^[]*\[\[[^\]]+\]\][^[]*$/.test(c.ex) && /^[RLWSA]\d{2}-\d$/.test(c.src), `${at} chunk ${i + 1}`, 'incomplete');
    once(seen.chunk, norm(c.fr), at, `"${c.fr}"`);
  });
  for (const q of [...I.reading, ...I.listening].flatMap((x) => x.questions)) {
    if (!q.options || q.options.length !== 3) continue;
    const len = q.options.map((o) => plain(o).length); tells.n++;
    if (len[q.answer] === Math.max(...len) && len.filter((x) => x === len[q.answer]).length === 1) tells.longest++;
  }
}
check(tells.longest / tells.n <= 0.42, 'options', `the key is the longest option in ${Math.round((100 * tells.longest) / tells.n)} % of the questions (chance: 33 %)`);

if (failures.length) {
  console.error(failures.slice(0, 60).join('\n') + `\n\n${failures.length} problem(s) in ${checks} checks.`);
  process.exit(1);
}
console.log(`course/c1/ (${course.id}) is valid: ${course.days} full DALF C1 papers, ${seen.text.size} texts and recordings, ${seen.chunk.size} chunks, ${bank.size} grammar questions — ${checks} checks.`);
