/** Writing and application: a task, a draft saved as it is typed, and the submitted versions. */
import { store, commit, refresh } from '../store.js';
import { itemState } from '../progress.js';
import { saveDraft, submitText, draftKey, countWords, recordId } from '../state.js';
import { html, icon, pad2, frText, fmtDateTime, moduleName, moduleFr } from '../ui.js';
import { t } from '../i18n.js';
import { dayContext, crumbs, pager, nextLink, triggerDoc, dossier, examNotes } from './common.js';

export async function writeView(d, module, n) {
  const ctx = await dayContext(d);
  const items = ctx.day.items[module], due = ctx.plan[module].length;
  n = Math.min(Math.max(1, n), items.length);
  const item = items[n - 1], writing = module === 'writing', key = draftKey(d, recordId(item));
  // Both C1 tasks work on one dossier: the essay names the synthèse whose documents it shares.
  const docs = item.docsOf ? items.find((x) => x.id === item.docsOf).docs : item.docs;
  let confirmShort = false; // 'short' | 'long' once warned
  const outside = (w) => (w < item.minWords ? 'short' : item.maxWords && w > item.maxWords ? 'long' : false);

  const draft = () => store.S.drafts[module][key] || '';
  const norm = (s) => s.toLowerCase().replace(/’/g, "'");
  const keyHits = (text) => (item.keys || []).map((k) => [k, norm(text).includes(norm(k))]);

  const meter = (text) => {
    const w = countWords(text);
    if (writing) return html`<span class="meter ${w < item.minWords ? '' : outside(w) ? 'over' : 'ok'}" style="--f:${Math.min(1, w / item.minWords)}"><i></i><b>${w}</b> / ${item.minWords}${item.maxWords ? `–${item.maxWords}` : ''} ${t('common.wordUnit', { n: item.minWords })}</span>`;
    return html`<span class="meter plain"><b>${w}</b> ${t('common.wordUnit', { n: w })}</span>`;
  };
  const keysLine = (text) => html`<span class="keys">${keyHits(text).map(([k, on]) => html`<span class="key ${on ? 'on' : ''}" lang="fr">${on ? icon('check') : ''}${k}</span>`)}</span>`;

  const render = () => {
    const st = itemState(store.S, module, d, item), text = draft();
    return html`<article class="page write ${module}">
      ${crumbs(d, moduleName(module), `${pad2(n)} / ${pad2(items.length)}`)}
      ${pager(d, module, items, n, due, (it) => ({ done: itemState(store.S, module, d, it).done, started: Boolean(store.S.drafts[module][draftKey(d, recordId(it))]) }))}
      <div class="task">
        <section class="brief">
          <p class="eyebrow">${moduleFr(module)}${item.genre ? ` · ${item.genre}` : ''}${item.minutes ? ` · ${t('common.minutes', { n: item.minutes })}` : ''}${n > due ? ` · ${t('common.optional')}` : ''}</p>
          <h1 class="passage-title" lang="fr">${frText(item.title)}</h1>
          <p class="consigne" lang="fr">${frText(writing ? item.prompt : item.task)}</p>
          ${triggerDoc(item.trigger)}
          ${dossier(docs)}
          ${item.chunks && item.chunks.length ? html`<div class="chunks"><p class="label">${t('write.chunks')}</p>${item.chunks.map((c) => html`<button class="chip fr" data-act="insert" data-t="${c}" lang="fr">${frText(c)}</button>`)}</div>` : ''}
          ${item.checklist && item.checklist.length ? html`<div class="checklist"><p class="label">${t('write.checklist')}</p><ul>${item.checklist.map((c) => html`<li lang="fr">${frText(c)}</li>`)}</ul></div>` : ''}
          ${writing ? examNotes('writing') : ''}
        </section>
        <section class="editor">
          <label class="label" for="ed">${st.done ? t('write.again') : t('write.answer')}</label>
          <textarea id="ed" class="ed" data-input="draft" lang="fr" spellcheck="true" placeholder="${writing ? 'Rédigez votre texte ici…' : 'Écrivez ce que vous diriez…'}">${text}</textarea>
          <div class="ed-foot">
            <span data-meter>${meter(text)}</span>
            ${item.keys && item.keys.length ? html`<span data-keys>${keysLine(text)}</span>` : ''}
            <span class="muted small">${t('write.draftSaved')}</span>
          </div>
          ${confirmShort ? html`<p class="notice" role="alert">${confirmShort === 'long' ? t('write.long', { max: item.maxWords }) : t('write.short', { min: item.minWords })}</p>` : ''}
          <div class="row gap end">
            <button class="btn" data-act="submit" ${text.trim() ? '' : 'disabled'}>${confirmShort ? t('write.submitAnyway') : t('write.submit')}</button>
          </div>
        </section>
      </div>
      ${st.records.length ? html`<section class="versions">
        <h2 class="section-title"><span>Versions</span>${t('write.submitted')} <small>${t('write.versions', { n: st.records.length })}</small></h2>
        ${st.records.slice().reverse().map((r, i) => html`<details class="version" ${i === 0 ? 'open' : ''}>
          <summary><span>${fmtDateTime(r.at)}</span>${r.words != null ? html`<span class="muted">${t('common.words', { n: r.words })}</span>` : ''}</summary>
          <div class="prose small" lang="fr">${r.text.split(/\n+/).map((p) => html`<p>${p}</p>`)}</div>
        </details>`)}
        ${item.ideas ? html`<details class="version model"><summary><span>${t('write.ideas')} · Idées clés attendues</span></summary>
          <ul class="prose small" lang="fr">${item.ideas.map((x) => html`<li>${frText(x)}</li>`)}</ul></details>` : ''}
        ${item.model ? html`<details class="version model"><summary><span>${t('write.model')} · Proposition de corrigé</span><span class="muted">${t('write.modelNote')}</span></summary>
          <div class="prose small" lang="fr">${item.model.map((p) => html`<p>${frText(p)}</p>`)}</div></details>` : ''}
        <div class="qnav end">${nextLink(d, module, n, items.length)}</div>
      </section>` : ''}
    </article>`;
  };

  const update = (text) => {
    const m = document.querySelector('[data-meter]'), k = document.querySelector('[data-keys]'), b = document.querySelector('[data-act="submit"]');
    if (m) m.innerHTML = String(meter(text));
    if (k) k.innerHTML = String(keysLine(text));
    if (b) b.disabled = !text.trim();
  };

  return {
    title: `${moduleName(module)} · Jour ${d}`,
    render,
    inputs: {
      draft: (el) => { confirmShort = false; commit((S) => saveDraft(S, module, d, recordId(item), el.value), { quiet: true }); update(el.value); }
    },
    actions: {
      insert: (el) => {
        const ta = document.getElementById('ed'), t = el.dataset.t, a = ta.selectionStart, b = ta.selectionEnd;
        const pre = ta.value.slice(0, a), sep = pre && !/\s$/.test(pre) ? ' ' : '';
        ta.setRangeText(sep + t, a, b, 'end');
        ta.focus();
        ta.dispatchEvent(new Event('input', { bubbles: true }));
      },
      submit: () => {
        const text = draft();
        if (!text.trim()) return;
        if (writing && !confirmShort && outside(countWords(text))) { confirmShort = outside(countWords(text)); refresh(); return; }
        confirmShort = false;
        commit((S) => submitText(S, module, d, item, text));
      }
    }
  };
}
