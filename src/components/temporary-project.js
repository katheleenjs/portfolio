import { esc, t, tx } from '../scripts/i18n.js';

function isMaterialLink(value) {
  return typeof value === 'string'
    && (/^https:\/\//i.test(value) || /^\.{1,2}\//.test(value) || /^\/(?!\/)/.test(value));
}

export function temporaryProjectPage({ materialHref } = {}) {
  const materialLink = isMaterialLink(materialHref)
    ? `<a class="btn btn--solid project-pending__material" href="${esc(materialHref)}" target="_blank" rel="noopener">${esc(t('project.pending.material'))}<span aria-hidden="true">↗</span></a>`
    : '';

  return `
  <section class="project-pending wrap" aria-labelledby="project-pending-title">
    <div class="project-pending__panel">
      ${tx('project.pending.title', 'h1', 'class="case__title" id="project-pending-title"')}
      ${tx('project.pending.description', 'p', 'class="case__lede"')}
      <div class="project-pending__actions">
        ${materialLink}
        <a class="btn btn--outline project-pending__back" href="./index.html">${esc(t('project.pending.back'))}</a>
      </div>
    </div>
  </section>`;
}
