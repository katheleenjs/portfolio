import { tx, th, ta, t, esc } from '../scripts/i18n.js';
import { projects, otherProjects } from '../data/projects.js';

export function projectsSection() {
  const item = (p, { secondary = false } = {}) => {
    const fig = p.image
      ? `<img src="${p.image.src}" width="${p.image.w}" height="${p.image.h}" loading="lazy" decoding="async" ${ta('alt', 'proj.' + p.id + '.alt')}>`
      : `<div class="placeholder"><span class="tag" data-i18n="ph.label">${esc(t('ph.label'))}</span><strong data-i18n="${p.placeholder}">${esc(t(p.placeholder))}</strong><span class="tag" data-i18n="${p.placeholderNote || 'ph.piece.note'}">${esc(t(p.placeholderNote || 'ph.piece.note'))}</span></div>`;
    const tools = p.toolsKey ? tx(p.toolsKey, 'dd') : `<dd>${esc(p.tools)}</dd>`;
    const toolsLabel = p.toolsLabelKey || 'projects.tools';
    const title = p.nameKey ? tx(p.nameKey, 'span') : esc(p.name);
    const cta = `<a class="project__cta" href="${p.href}"><span data-i18n="projects.cta">${esc(t('projects.cta'))}</span><span aria-hidden="true">→</span></a>`;
    return `
    <article class="project project--${p.layout}${secondary ? ' project--secondary' : ''}" data-project-group="${p.group}" data-reveal aria-labelledby="p-${p.id}">
      <div class="project__meta tag">
        <span>${p.n} / ${tx('proj.' + p.id + '.cat', 'span')}</span>
        <span class="project__status"><span class="sr-only">${tx('projects.status', 'span')}: </span>${tx('proj.' + p.id + '.status', 'span')}</span>
      </div>
      <div class="project__body">
        <h3 class="project__title" id="p-${p.id}">${title}</h3>
        ${tx('proj.' + p.id + '.desc', 'p', 'class="project__desc"')}
        <dl class="project__facts">
          <div><dt class="tag" data-i18n="projects.role">${esc(t('projects.role'))}</dt>${tx('proj.' + p.id + '.role', 'dd')}</div>
          <div><dt class="tag" data-i18n="${toolsLabel}">${esc(t(toolsLabel))}</dt>${tools}</div>
        </dl>
        ${tx('proj.' + p.id + '.note', 'p', 'class="project__note"')}
        ${cta}
      </div>
      <div class="project__figure">${fig}</div>
    </article>`;
  };
  return `
  <section class="section" id="projetos" aria-labelledby="projects-title">
    <div class="wrap">
      <div class="projects__head" data-reveal>
        ${tx('projects.eyebrow', 'p', 'class="tag eyebrow"')}
        ${th('projects.title', 'h2', 'class="projects__title" id="projects-title"')}
        ${tx('projects.lede', 'p', 'class="projects__lede"')}
        <div class="projects__filters" role="group" ${ta('aria-label', 'projects.filters.label')}>
          <button type="button" data-project-filter="all" aria-pressed="true" data-i18n="projects.filter.all">${esc(t('projects.filter.all'))}</button>
          <button type="button" data-project-filter="design" aria-pressed="false" data-i18n="projects.filter.design">${esc(t('projects.filter.design'))}</button>
          <button type="button" data-project-filter="initiatives" aria-pressed="false" data-i18n="projects.filter.initiatives">${esc(t('projects.filter.initiatives'))}</button>
        </div>
      </div>
      <div class="projects__list">${projects.map(item).join('')}</div>
      <section class="projects__secondary" aria-labelledby="other-projects-title">
        <div class="projects__secondary-head">
          ${th('projects.otherTitle', 'h3', 'id="other-projects-title"')}
          ${tx('projects.otherLede', 'p')}
        </div>
        <div class="projects__list">${otherProjects.map((p) => item(p, { secondary: true })).join('')}</div>
      </section>
    </div>
  </section>`;
}
