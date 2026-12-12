import { esc, t } from '../scripts/i18n.js';
import { projectCases } from '../data/project-cases.js';

function renderBlock(block) {
  if (!block || typeof block.type !== 'string') {
    throw new TypeError('Bloco de case inválido: tipo ausente.');
  }

  switch (block.type) {
    case 'text':
      return `<p>${esc(t(block.key))}</p>`;
    case 'callout':
      return `<aside class="project-story__callout"><strong>${esc(t(block.title))}</strong><p>${esc(t(block.key))}</p></aside>`;
    case 'stats':
      return `<dl class="project-story__stats">${block.items.map((item) => `
        <div><dt>${esc(t(item.label))}</dt><dd>${esc(item.value)}</dd></div>`).join('')}
      </dl>`;
    case 'cards':
      return `<div class="project-story__cards">${block.items.map((item) => `
        <article><h4>${esc(t(item.title))}</h4><p>${esc(t(item.key))}</p></article>`).join('')}
      </div>`;
    case 'list':
      return `<ul class="project-story__list">${block.items.map((key) => `<li>${esc(t(key))}</li>`).join('')}</ul>`;
    case 'quote':
      return `<blockquote class="project-story__quote"><p>${esc(t(block.key))}</p><cite>${esc(t(block.caption))}</cite></blockquote>`;
    case 'gallery':
      return `<div class="project-story__gallery">${block.items.map((item) => `
        <figure>
          <a href="${esc(item.src)}" target="_blank" rel="noopener" aria-label="${esc(t('project.image.open'))}: ${esc(t(item.alt))}">
            <img src="${esc(item.src)}" alt="${esc(t(item.alt))}" loading="lazy" decoding="async">
          </a>
          <figcaption>${esc(t(item.caption))}</figcaption>
        </figure>`).join('')}
      </div>`;
    default:
      throw new Error(`Tipo de bloco de case desconhecido: ${block.type}`);
  }
}

function renderImage(project) {
  if (project.image) {
    return `<img class="project-window__image" src="${esc(project.image.src)}" width="${project.image.w}" height="${project.image.h}" alt="${esc(t('proj.' + project.id + '.alt'))}" decoding="async">`;
  }
  return `<div class="project-window__placeholder"><span aria-hidden="true">${esc(project.name.slice(0, 2))}</span><small>${esc(t(project.placeholder || 'ph.piece'))}</small></div>`;
}

export function renderProjectWindow(project, index, projects) {
  const content = projectCases[project.id];
  if (!content) throw new Error(`Conteúdo do case não encontrado: ${project.id}`);

  const tools = project.toolsKey ? t(project.toolsKey) : (project.tools || t('projects.notProvided'));
  const imageLabel = t('proj.' + project.id + '.alt');
  const imageSrc = project.image?.src;
  const image = imageSrc
    ? `<a class="project-window__hero-image" href="${esc(imageSrc)}" target="_blank" rel="noopener" aria-label="${esc(t('project.image.open'))}: ${esc(imageLabel)}">${renderImage(project)}</a>`
    : `<div class="project-window__hero-image">${renderImage(project)}</div>`;
  const sections = content.sections.map((section) => `
    <section class="project-story__section" aria-labelledby="project-section-${project.id}-${section.number}">
      <div class="project-story__section-heading">
        <span>${esc(section.number)} / ${esc(t('project.section'))}</span>
        <h3 id="project-section-${project.id}-${section.number}">${esc(t(section.title))}</h3>
      </div>
      <div class="project-story__section-content">${section.blocks.map(renderBlock).join('')}</div>
    </section>`).join('');
  const previous = projects[index - 1];
  const next = projects[index + 1];

  return `
    <div class="project-story">
      <section class="project-story__hero">
        <div class="project-story__hero-copy">
          <p class="project-window__eyebrow">${esc(project.n)} / ${esc(t('proj.' + project.id + '.cat'))}</p>
          <h2 id="project-window-title">${esc(project.name)}</h2>
          <p class="project-story__status"><span>${esc(t('project.summary.status'))}</span>${esc(t('proj.' + project.id + '.status'))}</p>
          <p class="project-window__description">${esc(t('proj.' + project.id + '.desc'))}</p>
        </div>
        <figure class="project-window__media">${image}</figure>
      </section>

      <section class="project-story__summary" aria-labelledby="project-summary-title">
        <h3 id="project-summary-title">${esc(t('tldr.title'))}</h3>
        <dl>
          <div><dt>${esc(t('project.summary.challenge'))}</dt><dd>${esc(t('proj.' + project.id + '.problem'))}</dd></div>
          <div><dt>${esc(t('project.summary.contribution'))}</dt><dd>${esc(t('proj.' + project.id + '.role'))}</dd></div>
          <div><dt>${esc(t(content.summary?.toolsLabel || 'project.summary.tools'))}</dt><dd>${esc(tools)}</dd></div>
          <div><dt>${esc(t('project.summary.status'))}</dt><dd>${esc(t('proj.' + project.id + '.status'))}</dd></div>
        </dl>
      </section>

      <div class="project-story__development">${sections}</div>

      <footer class="project-story__ending">
        <div class="project-story__closing-copy">
          <span>${esc(t('project.closing'))}</span>
          <h4>${esc(t('project.closing.limitations'))}</h4>
          <p>${esc(t(content.closing.limitation))}</p>
          <h4>${esc(t('project.closing.next'))}</h4>
          <p>${esc(t(content.closing.next))}</p>
        </div>
        <nav class="project-story__navigation" aria-label="${esc(t('project.navigation'))}">
          ${previous ? `<button type="button" data-project-nav="-1"><span aria-hidden="true">←</span> ${esc(t('project.previous'))}: ${esc(previous.name)}</button>` : '<span></span>'}
          ${next ? `<button type="button" data-project-nav="1">${esc(t('project.next'))}: ${esc(next.name)} <span aria-hidden="true">→</span></button>` : '<span></span>'}
        </nav>
      </footer>
    </div>`;
}
