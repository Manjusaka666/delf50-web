#!/usr/bin/env node
'use strict';
/**
 * The DALF C1 course in a real browser: every page of every one of its days, on
 * a phone and in both themes. The app is served from this checkout with the API
 * mocked (no account, no database).
 *
 *   Every day, the route and the guide open without an error, and no page is
 *     wider than the screen.
 *   Every question of the documents, the serial and the workshop is answered as
 *     a learner would (ticking, ordering, pairing, typing) with its own key: the
 *     page marks it right, shows the explanation and, where there is no wrong
 *     answer, the readings to compare with.
 *   A wrong answer is marked wrong, once for each kind.
 *   A chunk interrupted by other words is typed in several gaps from the keyboard.
 *
 * Needs Playwright (from NODE_PATH). Run: node scripts/check-exercises.js [first day] [last day]
 */
const fs = require('fs');
const path = require('path');
const http = require('http');
const { pathToFileURL } = require('url');

const ROOT = path.join(__dirname, '..'), WORKERS = 4;
const dbPath = path.join(ROOT, 'api/_lib/db.js'); // the API's record spec, without its database driver
require.cache[dbPath] = { id: dbPath, filename: dbPath, loaded: true, exports: {} };
const records = require(path.join(ROOT, 'api/_lib/records.js'));
const TYPES = { '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.html': 'text/html', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg' };
const read = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));

const serve = () => new Promise((done) => {
  const server = http.createServer((req, res) => {
    const p = decodeURIComponent(req.url.split('?')[0]), f = path.join(ROOT, p === '/' ? 'index.html' : p);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(res);
  });
  server.listen(0, '127.0.0.1', () => done(server));
});

(async () => {
  const { chromium } = require('playwright');
  const X = await import(pathToFileURL(path.join(ROOT, 'app/answers.js')));
  const course = read('course/c1/course.json'), failures = [], server = await serve();
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch();
  const tally = { pages: 0, questions: 0, split: 0, kinds: new Set(), wrong: new Set() };

  async function open(theme) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, colorScheme: theme, reducedMotion: 'reduce' });
    await ctx.route('**/api/v1/**', (r) => {
      const p = new URL(r.request().url()).pathname.replace('/api/v1/', ''), json = (x) => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(x) });
      if (p === 'bootstrap') return json({ user: { id: 'u', email: 'learner@example.com', name: 'Learner' }, course: 'dalf-c1', collections: records.collections(), state: { day: 1, intensity: 'high', onboarded: true }, rev: 1, positions: {}, keys: {} });
      if (p === 'settings') return json({ available: true, prefs: { locale: 'zh-CN' } });
      return json(p === 'sync' ? { rev: 2 } : p === 'rev' ? { rev: 1 } : p === 'courses' ? { enrolled: [] } : {});
    });
    const page = await ctx.newPage();
    page.setDefaultTimeout(5000);
    page.at = 'start';
    page.on('pageerror', (e) => failures.push(`${page.at}: ${e.message}`));
    page.on('console', (m) => { if (m.type() === 'error') failures.push(`${page.at}: ${m.text()}`); });
    await page.goto(`${base}/#/c1/day/1`);
    return page;
  }
  async function visit(page, hash, selector) {
    page.at = hash; tally.pages++;
    await page.evaluate((h) => { const m = document.querySelector('article.page'); if (m) m.setAttribute('data-old', ''); location.hash = h; }, hash);
    await page.waitForSelector(`${selector}:not([data-old])`);
    const w = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
    if (w[0] > w[1]) failures.push(`${hash}: ${w[0]} px wide on a ${w[1]} px screen`);
  }

  /** Answers question i on the page with v, by the controls the learner has. */
  async function answer(page, q, i, v) {
    const li = page.locator(`[data-key="q${i}"]`), kind = X.kindOf(q), act = (a, more = '') => li.locator(`[data-act="${a}"]${more}`);
    if (kind === 'choice') return act('answer', `[data-i="${v}"]`).click();
    if (kind === 'cite') { await li.locator('textarea').fill(v.j); return act('answer', `[data-i="${v.c}"]`).click(); }
    if (kind === 'multi' || kind === 'find') for (const k of v) await act('ex-tick', `[data-i="${k}"]`).click();
    if (kind === 'match') for (let r = 0; r < v.length; r++) await act('ex-pair', `[data-r="${r}"][data-k="${v[r]}"]`).click();
    if (kind === 'cloze') for (let k = 0; k < v.length; k++) await li.locator(`[data-k="${k}"]`).fill(v[k]);
    if (kind === 'order') {
      const seq = X.shuffled(q);
      for (let p = 0; p < v.length; p++) for (let at = seq.indexOf(v[p]); at > p; at--) {
        await act('ex-move', `[data-p="${at}"][data-by="-1"]`).click();
        [seq[at - 1], seq[at]] = [seq[at], seq[at - 1]];
      }
    }
    if (kind === 'plural') { await act('ex-side', `[data-i="${v.c}"]`).click(); await li.locator('textarea').fill(v.j); }
    if (['open', 'dictee', 'write', 'rewrite'].includes(kind)) await li.locator('textarea').fill(v);
    return act('ex-submit').click();
  }
  const WRONG = { choice: (q) => (q.answer + 1) % q.options.length, cite: (q) => ({ c: q.answer, j: 'je ne sais pas du tout' }), open: () => 'Je ne sais pas.', multi: (q) => [q.key[0]], find: (q) => [q.segs.findIndex((_, k) => !q.key.includes(k))],
    order: (q) => X.shuffled(q), match: (q) => q.key.map((k) => (k + 1) % q.right.length), cloze: (q) => X.gaps(q.text).map(() => 'zut'), dictee: () => 'je ne sais pas' };

  async function day(page, d) {
    const D = read(`course/c1/days/${String(d).padStart(2, '0')}.json`);
    await visit(page, `#/c1/day/${d}`, 'article.day');
    if (await page.locator('.path .step').count() !== D.path.length) failures.push(`Day ${d}: the path does not show ${D.path.length} steps`);
    for (const [module, items] of Object.entries(D.items)) {
      for (let n = 1; n <= items.length; n++) {
        const item = items[n - 1], own = 'TDF'.includes(item.id[0]);
        await visit(page, `#/c1/day/${d}/${module}/${n}`, 'article.page');
        if (!(await page.locator('h1').first().textContent()).trim()) failures.push(`${page.at}: no title`);
        if (!own) continue;
        for (let i = 0; i < item.questions.length; i++) {
          const q = item.questions[i], kind = X.kindOf(q), miss = WRONG[kind] && !tally.wrong.has(kind) && !(q.kind === 'cloze' && q.free);
          if (miss) tally.wrong.add(kind);
          const v = miss ? WRONG[kind](q) : kind === 'plural' ? { c: 0, j: 'Je défends cette lecture parce que le texte la rend possible.' } : X.expected(q);
          page.at = `#/c1/day/${d} ${item.id} Q${i + 1} (${kind})`;
          try {
            await answer(page, q, i, v);
            const li = page.locator(`[data-key="q${i}"]`);
            await page.waitForSelector(`[data-key="q${i}"]:is(.is-ok,.is-bad,.is-done)`);
            const cls = await li.getAttribute('class'), want = miss ? 'is-bad' : X.graded(q) ? 'is-ok' : 'is-done';
            if (!cls.includes(want)) failures.push(`${page.at}: ${cls}, expected ${want}`);
            if (q.why && !(await li.locator('.why').count())) failures.push(`${page.at}: no explanation shown`);
            if (miss && kind === 'open') {
              await li.locator('[data-act="ex-claim"]').click();
              await page.waitForSelector(`[data-key="q${i}"].is-ok`);
              await li.locator('[data-act="ex-claim"]').click();
              await page.waitForSelector(`[data-key="q${i}"].is-bad`);
            }
            tally.questions++; tally.kinds.add(kind);
          } catch (e) { failures.push(`${page.at}: ${e.message.split('\n')[0]}`); }
        }
        const w = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
        if (w[0] > w[1]) failures.push(`${page.at}: ${w[0]} px wide once answered`);
      }
    }
    if (D.vocab.length) {
      await visit(page, `#/c1/day/${d}/vocab`, 'article.page');
      await chunks(page, D.vocab);
    }
    if (D.remedial || D.grammar.length) await visit(page, `#/c1/day/${d}/grammar`, 'article.page');
    await visit(page, `#/c1/day/${d}/review`, 'article.page');
  }

  /** Types the first chunk whose expression is interrupted by other words: one gap for each part, Enter from one to the next. */
  async function chunks(page, vocab) {
    const k = vocab.findIndex((c) => c.ex.split('[[').length > 2);
    if (k < 0) return;
    const c = vocab[k], parts = [...c.ex.matchAll(/\[\[(.+?)\]\]/g)].map((m) => m[1]), wrong = !tally.split;
    page.at = `${page.at} ${c.id}`; tally.split++;
    try {
      await page.locator('.chunk-row').nth(k).click();
      await page.waitForFunction((id) => document.querySelector('.chunk-row.on').dataset.id === id && document.querySelector('.gap-input'), c.id);
      if (await page.locator('.gap-input').count() !== parts.length) throw new Error(`not ${parts.length} gaps`);
      for (const [i, p] of parts.entries()) { await page.keyboard.type(wrong && i ? 'zut' : p); await page.keyboard.press('Enter'); }
      await page.waitForSelector(`.recall.${wrong ? 'is-bad' : 'is-ok'}`);
      if (await page.locator('.recall .chunk-hit').count() !== parts.length) throw new Error('the parts are not marked');
    } catch (e) { failures.push(`${page.at}: ${e.message.split('\n')[0]}`); }
  }

  const [first = 1, last = course.days] = process.argv.slice(2).map(Number);
  const queue = Array.from({ length: last - first + 1 }, (_, i) => first + i);
  await Promise.all(Array.from({ length: WORKERS }, async (_, k) => {
    const page = await open(k % 2 ? 'dark' : 'light');
    if (!k) for (const h of ['route', 'guide', 'progress']) await visit(page, `#/c1/${h}`, 'article.page');
    while (queue.length) { const d = queue.shift(); try { await day(page, d); } catch (e) { failures.push(`${page.at}: ${e.message.split('\n')[0]}`); } }
  }));
  await browser.close(); server.close();
  if (failures.length) { console.error(failures.slice(0, 60).join('\n') + `\n\n${failures.length} problem(s).`); process.exit(1); }
  console.log(`DALF C1 in the browser: days ${first}–${last}, ${tally.pages} pages, ${tally.questions} questions of ${tally.kinds.size} kinds answered and marked, ${tally.split} split chunks typed; nothing wider than a phone, no error.`);
})().catch((e) => { console.error(e); process.exit(1); });
