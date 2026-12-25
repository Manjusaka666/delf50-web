/**
 * The questions of a text, a recording or a workshop: how each kind (app/answers.js)
 * is asked, answered and corrected. exercises() serves one item; what the learner is
 * preparing (ticks, order, typed words) lives in `work` until it is submitted, so a
 * repaint of the page never loses it.
 */
import { store, commit, refresh } from '../store.js';
import { questionState } from '../progress.js';
import { answerChoice, claimAnswer, recordId, countWords } from '../state.js';
import { kindOf, chosen, gaps, gapRight, shuffled, dictation, parts, graded, written, claimed } from '../answers.js';
import { html, icon, frText, LETTERS } from '../ui.js';
import { currentLevel } from '../course.js';
import { t } from '../i18n.js';

/** Points in French notation: « 1,5 point », « 18,5 / 25 points ». */
export const points = (n, total) => { const f = (x) => String(Math.round(x * 10) / 10).replace('.', ','); return `${f(n)}${total ? ` / ${f(total)}` : ''} point${(total || n) >= 2 ? 's' : ''}`; };

const letter = (k) => LETTERS[k] || String.fromCharCode(65 + k);

export function exercises(d, module, item) {
  const work = new Map(); // question → what is being prepared
  let excerpt = null;     // the passage of a dictation, playing
  const state = (i) => questionState(store.S, module, d, item, i);
  const draft = (i, blank) => { if (!work.has(i)) work.set(i, blank()); return work.get(i); };
  const give = (i, v) => { work.delete(i); commit((S) => answerChoice(S, module === 'atelier' ? 'reading' : module, d, recordId(item), i, v)); };
  const submit = (i, label = t('ex.check')) => html`<button class="btn small" data-act="ex-submit" data-q="${i}">${label}</button>`;
  const need = (i, text) => html`<p class="notice bad small" data-need="${i}" hidden>${text}</p>`;
  const box = (i, rows, label) => html`<label class="write-label" for="w-${item.id}-${i}">${label}</label>
    <textarea class="write-box" id="w-${item.id}-${i}" data-w="${i}" data-q="${i}" data-input="ex-text" rows="${rows}" lang="fr" spellcheck="false">${(draft(i, () => ({})).text) || ''}</textarea>`;
  const given = (label, text, cls = '') => html`<div class="given ${cls}" lang="fr"><p class="given-label">${label}</p><p>${text}</p></div>`;

  // ── one body per kind: (question, index, answer given or null) ──
  const options = (q, i, s) => {
    const pick = s ? chosen(q, s.selected) : null;
    return html`<div class="opts ${q.options.length === 2 ? 'binary' : ''}" role="group">
      ${q.options.map((o, k) => {
        const cls = s ? (k === q.answer ? 'right' : k === pick ? 'wrong' : 'dim') : '';
        return html`<button class="opt ${cls}" data-act="answer" data-q="${i}" data-i="${k}" ${s ? 'disabled' : ''} lang="fr">
          <span class="opt-key">${letter(k)}</span><span class="opt-text">${frText(o)}</span>
          ${s && k === q.answer ? icon('check', 'opt-mark') : s && k === pick ? icon('cross', 'opt-mark') : ''}</button>`;
      })}
    </div>`;
  };

  const BODY = {
    choice: options,

    // True or false, justified: the learner quotes the text, then chooses.
    cite: (q, i, s) => (s
      ? html`${options(q, i, s)}${given(t('text.yourQuote'), frText(s.selected.j))}
        ${s.selected.c === q.answer && !s.correct ? html`<p class="notice bad small">${t('text.quoteMissing')}</p>` : ''}
        ${given(t('text.expectedQuote'), frText([q.cite, ...(q.cites || [])].map((c) => `« ${c} »`).join(' / ')), 'expect')}`
      : html`${box(i, 2, t('text.quotePrompt'))}${need(i, t('text.quoteFirst'))}${options(q, i, s)}`),

    open: (q, i, s) => (s ? html`${given(t('text.yourAnswer'), frText(written(s.selected)))}${given(t('text.expectedAnswer'), frText(q.model), 'expect')}
        ${!s.correct || claimed(s.selected) ? html`<p class="claim"><span class="hint">${t(s.correct ? 'text.claimed' : 'text.claimHint')}</span><button type="button" class="btn ghost small" data-act="ex-claim" data-q="${i}">${t(s.correct ? 'text.unclaim' : 'text.claim')}</button></p>` : ''}`
      : html`${box(i, 3, t('text.answerPrompt'))}${need(i, t('text.answerFirst'))}${submit(i, t('text.submitAnswer'))}`),

    // A sentence written differently: never marked, compared with ways to do it.
    rewrite: (q, i, s) => html`<blockquote class="ex-given" lang="fr">${frText(q.given)}</blockquote>${q.start ? html`<p class="ex-start" lang="fr">${frText(q.start)}…</p>` : ''}
      ${s ? html`${given(t('text.yourAnswer'), frText(s.selected))}${[q.model, ...(q.models || [])].map((m) => given(t('ex.oneWay'), frText(m), 'expect'))}`
        : html`<p class="hint">${t('ex.unmarked')}</p>${box(i, 3, t('ex.rewrite'))}${need(i, t('text.answerFirst'))}${submit(i, t('ex.compare'))}`}`,

    multi: (q, i, s) => {
      const on = s ? s.selected : draft(i, () => []);
      return html`${s ? '' : html`<p class="hint">${t('ex.multi')}</p>`}<div class="opts" role="group">${q.options.map((o, k) => {
        const mine = on.includes(k), right = q.key.includes(k), cls = s ? (right ? 'right' : mine ? 'wrong' : 'dim') : mine ? 'on' : '';
        return html`<button class="opt ${cls}" data-act="ex-tick" data-q="${i}" data-i="${k}" role="checkbox" aria-checked="${mine}" ${s ? 'disabled' : ''} lang="fr">
          <span class="opt-key box-key">${mine ? icon('check') : ''}</span><span class="opt-text">${frText(o)}</span>${s && mine !== right ? html`<span class="tag soft">${t(right ? 'ex.missed' : 'ex.extra')}</span>` : ''}</button>`;
      })}</div>${s ? '' : html`${need(i, t('ex.pickFirst'))}${submit(i)}`}`;
    },

    find: (q, i, s) => {
      const on = s ? s.selected : draft(i, () => []);
      return html`${s ? '' : html`<p class="hint">${t('ex.find')}</p>`}<div class="ex-text prose ${q.verse ? 'verse' : ''}" lang="fr">${q.segs.map((x, k) => {
        const mine = on.includes(k), right = q.key.includes(k), cls = s ? (right ? 'right' : mine ? 'wrong' : '') : mine ? 'on' : '';
        return s ? html`<span class="seg-t ${cls}">${frText(x)}</span> ` : html`<button type="button" class="seg-t ${cls}" data-act="ex-tick" data-q="${i}" data-i="${k}" aria-pressed="${mine}">${frText(x)}</button> `;
      })}</div>${s ? '' : html`${need(i, t('ex.pickFirst'))}${submit(i)}`}`;
    },

    order: (q, i, s) => {
      const seq = s ? s.selected : draft(i, () => shuffled(q));
      return html`${s ? '' : html`<p class="hint">${t('ex.order')}</p>`}<ol class="ex-order">${seq.map((k, p) => html`<li class="${s ? (k === p ? 'right' : 'wrong') : ''}" lang="fr">
        <span class="opt-key">${s ? k + 1 : p + 1}</span><span class="opt-text">${frText(q.lines[k])}</span>
        ${s ? '' : html`<span class="ex-move"><button type="button" class="icon-btn" data-act="ex-move" data-q="${i}" data-p="${p}" data-by="-1" aria-label="${t('ex.up')}" ${p ? '' : 'disabled'}>${icon('up')}</button>
          <button type="button" class="icon-btn" data-act="ex-move" data-q="${i}" data-p="${p}" data-by="1" aria-label="${t('ex.down')}" ${p < seq.length - 1 ? '' : 'disabled'}>${icon('down')}</button></span>`}</li>`)}</ol>
        ${s ? (s.correct ? '' : html`<div class="given expect" lang="fr"><p class="given-label">${t('ex.rightOrder')}</p><ol class="ex-solution">${q.lines.map((l) => html`<li>${frText(l)}</li>`)}</ol></div>`) : submit(i)}`;
    },

    match: (q, i, s) => {
      const on = s ? s.selected : draft(i, () => q.left.map(() => null)), short = q.right.every((r) => r.length <= 26) && q.right.length <= 5;
      return html`${short ? '' : html`<ul class="ex-rights" lang="fr">${q.right.map((r, k) => html`<li><b>${letter(k)}</b><span>${frText(r)}</span></li>`)}</ul>`}
        <ul class="ex-match">${q.left.map((l, r) => html`<li><p lang="fr">${frText(l)}</p><div class="ex-picks" role="radiogroup">${q.right.map((x, k) => {
          const mine = on[r] === k, cls = s ? (k === q.key[r] ? 'right' : mine ? 'wrong' : 'dim') : mine ? 'on' : '';
          return html`<button type="button" class="ex-pick ${cls}" data-act="ex-pair" data-q="${i}" data-r="${r}" data-k="${k}" role="radio" aria-checked="${mine}" aria-label="${x}" ${s ? 'disabled' : ''} lang="fr">${short ? frText(x) : letter(k)}</button>`;
        })}</div></li>`)}</ul>${s ? '' : html`${need(i, t('ex.pairAll'))}${submit(i)}`}`;
    },

    cloze: (q, i, s) => {
      const g = gaps(q.text), on = s ? s.selected : draft(i, () => g.map(() => ''));
      let k = -1;
      const line = (text) => text.split(/(\[\[.+?\]\])/).map((x) => {
        if (!x.startsWith('[[')) return frText(x);
        k++;
        if (!s) return html`<input class="gap-in" data-input="ex-gap" data-q="${i}" data-k="${k}" value="${on[k]}" style="--w:${Math.min(22, Math.max(7, g[k][0].length + 3))}ch" lang="fr" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${t('ex.gap', { n: k + 1 })}">`;
        const ok = gapRight(g[k], on[k]);
        return html`${ok || !on[k] ? '' : html`<s class="gap-out ${q.free ? 'free' : ''}">${on[k]}</s> `}<mark class="gap-sol ${ok ? 'ok' : q.free ? 'free' : 'bad'}">${frText(g[k][0])}</mark>`;
      });
      return html`${q.bank && !s ? html`<p class="ex-bank" lang="fr">${q.bank.map((b) => html`<span class="tag">${frText(b)}</span>`)}</p>` : ''}
        ${s ? '' : html`<p class="hint">${t(q.free ? 'ex.clozeFree' : 'ex.cloze')}</p>`}
        <div class="ex-text prose ${q.verse ? 'verse' : ''}" lang="fr">${q.text.split('\n').map((p) => html`<p>${line(p)}</p>`)}</div>
        ${s ? '' : html`${need(i, t('ex.fillAll'))}${submit(i, q.free ? t('ex.compare') : t('ex.check'))}`}`;
    },

    dictee: (q, i, s) => {
      const r = s ? dictation(q.text, s.selected) : null, slow = work.slow;
      return html`<p class="ex-audio"><button type="button" class="btn small" data-act="ex-play" data-q="${i}">${icon('play')} ${t('ex.listen')}</button>
          <button type="button" class="chip ${slow ? 'on' : ''}" data-act="ex-slow" aria-pressed="${Boolean(slow)}">0,8×</button></p>
        <p class="notice bad small" data-audio-error hidden>${t('player.audioFailed')}</p>
        ${s ? html`${given(t('text.yourAnswer'), s.selected)}<div class="given expect" lang="fr"><p class="given-label">${t('ex.heard', { n: Math.round(r.share * 100) })}</p><p class="ex-dictee">${r.words.map((w) => html`<span class="${w.ok ? '' : 'miss'}">${w.w}</span> `)}</p></div>`
          : html`${box(i, 4, t('ex.dictee'))}${need(i, t('text.answerFirst'))}${submit(i)}`}`;
    },

    plural: (q, i, s) => {
      const w = s ? { c: s.selected.c } : draft(i, () => ({}));
      return html`${s ? '' : html`<p class="hint">${t('ex.plural')}</p>`}<div class="opts" role="group">${q.options.map((o, k) => html`<button class="opt ${w.c === k ? 'on' : s ? 'dim' : ''}" data-act="ex-side" data-q="${i}" data-i="${k}" aria-pressed="${w.c === k}" ${s ? 'disabled' : ''} lang="fr">
          <span class="opt-key">${letter(k)}</span><span class="opt-text">${frText(o)}</span></button>`)}</div>
        ${s ? html`${given(t('ex.yourCase'), frText(s.selected.j))}<dl class="ex-notes" lang="fr">${q.notes.map((c, k) => html`<div class="${w.c === k ? 'mine' : ''}"><dt>${letter(k)}</dt><dd>${frText(c)}</dd></div>`)}</dl>`
          : html`${box(i, 3, t('ex.defend'))}${need(i, t('ex.defendFirst'))}${submit(i, t('ex.compare'))}`}`;
    },

    write: (q, i, s) => (s
      ? html`<div class="given" lang="fr"><p class="given-label">${t('ex.yourText')} · ${t('common.words', { n: countWords(s.selected) })}</p>${s.selected.split(/\n+/).map((p) => html`<p>${p}</p>`)}</div>
        ${q.models.map((m) => html`<div class="given expect" lang="fr"><p class="given-label">${t('ex.oneWay')} · ${t('common.words', { n: countWords(m) })}</p>${m.split('\n').map((p) => html`<p>${frText(p)}</p>`)}</div>`)}`
      : html`${box(i, 5, t('ex.write', { min: q.min, max: q.max }))}<p class="hint" data-count="${i}">${t('common.words', { n: countWords(draft(i, () => ({})).text || '') })}</p>${need(i, t('ex.length', { min: q.min, max: q.max }))}${submit(i, t('ex.compare'))}`)
  };

  function question(q, i) {
    const s = state(i), mark = graded(q), p = s && mark && ['multi', 'match', 'cloze', 'find'].includes(q.kind) ? parts(q, s.selected) : null;
    const cls = !s ? '' : !mark ? 'is-done' : s.correct ? 'is-ok' : 'is-bad';
    return html`<li class="q q-${kindOf(q)} ${cls}" data-key="q${i}" data-state="${!s ? '' : s.correct ? 'ok' : 'bad'}">
      <p class="q-stem" lang="fr"><span class="q-num">${i + 1}</span><span class="q-text">${frText(q.stem)}${q.pts ? html` <span class="q-pts">${points(q.pts)}</span>` : ''}${p && !s.correct ? html` <span class="q-pts">${p.right} / ${p.total}</span>` : ''}</span></p>
      ${BODY[kindOf(q)](q, i, s)}
      ${s && q.why ? html`<p class="why" lang="fr">${frText(q.why)}</p>` : ''}
    </li>`;
  }

  const ask = (i) => {
    const el = document.querySelector(`[data-need="${i}"]`), w = document.querySelector(`[data-w="${i}"]`);
    if (el) el.hidden = false;
    if (w) w.focus();
  };

  function check(i) {
    const q = item.questions[i], w = work.get(i), text = ((w && w.text) || '').trim();
    switch (kindOf(q)) {
      case 'open': case 'rewrite': return countWords(text) >= 1 ? give(i, text) : ask(i);
      case 'dictee': return countWords(text) >= 1 ? give(i, text) : ask(i);
      case 'multi': case 'find': return w && w.length ? give(i, [...w].sort((a, b) => a - b)) : ask(i);
      case 'order': return give(i, w ? w.slice() : shuffled(q));
      case 'match': return w && w.every((x) => x !== null) ? give(i, w.slice()) : ask(i);
      case 'cloze': return w && w.every((x) => x.trim()) ? give(i, w.map((x) => x.trim())) : ask(i);
      case 'plural': return w && Number.isInteger(w.c) && countWords(text) >= 8 ? give(i, { c: w.c, j: text }) : ask(i);
      case 'write': { const n = countWords(text); return n >= q.min && n <= q.max ? give(i, text) : ask(i); }
      default: return undefined;
    }
  }

  // A dictation's passage: one element, started inside the tap, stopped at the passage's end.
  function play(q) {
    if (excerpt) excerpt.pause();
    const a = excerpt = new Audio(`audio/${currentLevel().level.toLowerCase()}/${q.audio}.mp3#t=${q.from},${q.to}`);
    a.playbackRate = work.slow ? 0.8 : 1;
    a.addEventListener('loadedmetadata', () => { if (a.currentTime < q.from) a.currentTime = q.from; a.playbackRate = work.slow ? 0.8 : 1; });
    a.addEventListener('timeupdate', () => { if (a.currentTime >= q.to) a.pause(); });
    const fail = () => { const n = document.querySelector('[data-audio-error]'); if (n && excerpt === a) n.hidden = false; };
    a.addEventListener('error', fail);
    const p = a.play();
    if (p && p.catch) p.catch((e) => { if (e.name !== 'AbortError') fail(); });
  }

  return {
    question,
    stop: () => { if (excerpt) excerpt.pause(); excerpt = null; },
    inputs: {
      'ex-text': (el) => {
        const i = Number(el.dataset.q), n = document.querySelector(`[data-count="${i}"]`);
        draft(i, () => ({})).text = el.value;
        if (n) n.textContent = t('common.words', { n: countWords(el.value) });
      },
      'ex-gap': (el) => { const i = Number(el.dataset.q); draft(i, () => gaps(item.questions[i].text).map(() => ''))[Number(el.dataset.k)] = el.value; }
    },
    actions: {
      answer: (el) => {
        const i = Number(el.dataset.q), k = Number(el.dataset.i);
        if (!item.questions[i].cite) return give(i, k);
        const text = ((work.get(i) || {}).text || '').trim();
        return countWords(text) >= 3 ? give(i, { c: k, j: text }) : ask(i);
      },
      'ex-submit': (el) => check(Number(el.dataset.q)),
      'ex-claim': (el) => { const i = Number(el.dataset.q); commit((S) => claimAnswer(S, module === 'atelier' ? 'reading' : module, d, recordId(item), i, !state(i).correct)); },
      'ex-tick': (el) => {
        const w = draft(Number(el.dataset.q), () => []), k = Number(el.dataset.i), at = w.indexOf(k);
        if (at < 0) w.push(k); else w.splice(at, 1);
        refresh();
      },
      'ex-move': (el) => {
        const i = Number(el.dataset.q), p = Number(el.dataset.p), to = p + Number(el.dataset.by), w = draft(i, () => shuffled(item.questions[i]));
        [w[p], w[to]] = [w[to], w[p]];
        refresh();
        const b = document.querySelector(`[data-act="ex-move"][data-q="${i}"][data-p="${to}"][data-by="${el.dataset.by}"]:not(:disabled)`) || document.querySelector(`[data-act="ex-move"][data-q="${i}"][data-p="${to}"]:not(:disabled)`);
        if (b) b.focus({ preventScroll: true });
      },
      'ex-pair': (el) => { const i = Number(el.dataset.q); draft(i, () => item.questions[i].left.map(() => null))[Number(el.dataset.r)] = Number(el.dataset.k); refresh(); },
      'ex-side': (el) => { draft(Number(el.dataset.q), () => ({})).c = Number(el.dataset.i); refresh(); },
      'ex-play': (el) => play(item.questions[Number(el.dataset.q)]),
      'ex-slow': () => { work.slow = !work.slow; if (excerpt) excerpt.playbackRate = work.slow ? 0.8 : 1; refresh(); }
    }
  };
}
