/**
 * The route of the current level. A 50-day course shows its phases and every
 * day; a long one shows its stages (étapes), each opening on its days.
 */
import { store, refresh } from '../store.js';
import { getCourse, weekOf } from '../course.js';
import { studyDays } from '../progress.js';
import { html, icon, pad2, frText } from '../ui.js';
import { t } from '../i18n.js';
import { studiedProgress } from './common.js';

export async function routeView(open = null) {
  const course = getCourse();
  let data = await studiedProgress([store.S.day]);
  const fraction = (d) => { const p = data.progress.get(d); return p ? p.fraction : 0; };

  const tile = (m) => {
    const pr = data.progress.get(m.day);
    return html`<li><a href="#/day/${m.day}" class="tile ${m.day === store.S.day ? 'now' : ''} ${pr && pr.complete ? 'done' : ''}" style="--f:${fraction(m.day)}">
      <span class="tile-num">${pad2(m.day)}</span>
      <span class="tile-title">${frText(m.title)}</span>
      <span class="tile-fr" lang="fr">${frText(m.grammarFocus)}</span>
      <span class="tile-foot"><span>${m.topic}</span><span>${m.level}</span></span>
      <span class="mod-bar"><i></i></span>
      ${pr && pr.complete ? html`<span class="mod-done">${icon('check')}</span>` : ''}
    </a></li>`;
  };

  const phase = (p, i) => html`<section class="phase">
    <header class="phase-head"><span class="phase-num">${pad2(i + 1)}</span><div><h2>${p.name}</h2><p class="muted">Jour ${p.from} – ${p.to}</p></div></header>
    <ol class="tiles">${course.map.slice(p.from - 1, p.to).map(tile)}</ol>
  </section>`;

  const current = weekOf(store.S.day), shown = course.weeks && (course.weeks.find((w) => w.n === open) || current);
  const week = (w) => html`<li><details class="week ${w === current ? 'now' : ''} ${w.review ? 'review' : ''}" id="etape-${w.n}" ${w === shown ? 'open' : ''}>
    <summary><span class="week-n">${pad2(w.n)}</span>
      <span class="week-body"><b lang="fr">${frText(w.title)}</b><small>${w.about}</small></span>
      <span class="week-days" aria-hidden="true">${course.map.slice(w.from - 1, w.to).map((m) => html`<i style="--f:${fraction(m.day)}"></i>`)}</span></summary>
    <ol class="week-list">${course.map.slice(w.from - 1, w.to).map((m) => {
      const pr = data.progress.get(m.day);
      return html`<li><a href="#/day/${m.day}" class="${m.day === store.S.day ? 'now' : ''} ${pr && pr.complete ? 'done' : ''}"><span class="week-day">${m.day}</span><span><b lang="fr">${frText(m.title)}</b><small lang="fr">${m.kinds}</small></span><span class="week-time">${t('common.minutes', { n: m.minutes })}</span></a></li>`;
    })}</ol></details></li>`;
  const weeks = (p, i) => html`<section class="phase">
    <header class="phase-head"><span class="phase-num">${pad2(i + 1)}</span><div><h2>${p.name}</h2><p class="muted">${p.about}</p></div></header>
    <ol class="weeks">${course.weeks.filter((w) => w.from >= p.from && w.to <= p.to).map(week)}</ol>
  </section>`;

  const render = () => {
    if (studyDays(store.S).some((x) => !data.progress.has(x.day))) studiedProgress([store.S.day]).then((x) => { data = x; refresh(); }, () => {});
    return html`<article class="page route">
      <header class="page-head">
        <p class="eyebrow">Itinéraire · ${course.weeks ? `${course.weeks.length} étapes · ` : ''}${course.days} jours</p>
        <h1 class="display-s">${t('route.title', { title: course.title })}</h1>
        <p class="muted">${course.intro || ''} ${course.weeks ? '' : t('route.fixed')}</p>
      </header>
      ${course.phases.map(course.weeks ? weeks : phase)}
    </article>`;
  };

  return {
    title: t('route.title', { title: course.title }),
    render,
    mount: () => { if (open) { const el = document.getElementById(`etape-${open}`); open = null; if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' })); } }
  };
}
