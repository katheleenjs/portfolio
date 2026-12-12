import { tx, th, ta, t, esc } from '../scripts/i18n.js';
import { projects } from '../data/projects.js';
import { links } from '../data/links.js';
import { renderProjectWindow } from './project-window.js';
import { heroStickers } from './stickers.js';
import wallpaper from '../assets/images/desktop-wallpaper.png';

const PROJECT_MARKS = {
  fakefraud: '<span class="glyph-mark glyph-mark--ff">FF</span>',
  ecoviva: '<span class="glyph-mark glyph-mark--eco">eco</span>',
  sonois: '<span class="glyph-mark glyph-mark--sn">SN</span>',
  realeza: '<span class="glyph-mark glyph-mark--realeza">RI</span>',
};

function desktopApp(project) {
  const label = `${t('desktop.openProject')} ${project.name}`;
  return `
    <button class="desktop-app desktop-app--${project.id}" type="button" data-project-app="${project.id}" aria-label="${esc(label)}">
      <span class="desktop-app__icon" aria-hidden="true">${PROJECT_MARKS[project.id] || `<span class="glyph-mark">${esc(project.name.slice(0, 2))}</span>`}</span>
      <span class="desktop-app__label">${esc(project.name)}</span>
      <span class="desktop-app__category">${tx(`proj.${project.id}.cat`, 'span')}</span>
    </button>`;
}

const CURRICULUM_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3.75h8l4 4v12.5H6z"/><path d="M14 3.75v4h4M9 12h6M9 15.5h6"/></svg>';

export function hero() {
  return `
  <section class="desktop-hero" id="home" aria-labelledby="desktop-title" data-sticker-stage>
    <img class="desktop-wallpaper" src="${wallpaper}" alt="" fetchpriority="high" decoding="async">
    <div class="desktop-shade" aria-hidden="true"></div>
    <div class="desktop-workspace">
      <div class="desktop-welcome" data-reveal>
        ${tx('desktop.kicker', 'p', 'class="desktop-kicker"')}
        <h1 id="desktop-title"><span data-i18n="desktop.greeting">${esc(t('desktop.greeting'))}</span> <em data-i18n="desktop.name">${esc(t('desktop.name'))}</em></h1>
        ${tx('desktop.role', 'p', 'class="desktop-role"')}
        ${tx('desktop.intro', 'p', 'class="desktop-intro"')}
        ${tx('desktop.prompt', 'p', 'class="desktop-prompt"')}
      </div>

      <form class="desktop-search" role="search" data-reveal>
        <label class="sr-only" for="desktop-app-search" data-i18n="desktop.searchLabel">${esc(t('desktop.searchLabel'))}</label>
        <span class="desktop-search__symbol" aria-hidden="true">⌕</span>
        <input id="desktop-app-search" type="search" data-app-search ${ta('placeholder', 'desktop.searchPlaceholder')} autocomplete="off">
        <kbd aria-hidden="true">/</kbd>
      </form>

      <div class="desktop-app-area" data-reveal>
        <div class="desktop-app-area__heading">
          ${tx('desktop.appsLabel', 'span', 'class="desktop-section-label"')}
          <span class="desktop-app-count">${String(projects.length).padStart(2, '0')} <i>/ ${String(projects.length).padStart(2, '0')}</i></span>
        </div>
        <div class="desktop-app-grid" id="desktop-app-grid">
          ${projects.map(desktopApp).join('')}
          <p class="desktop-empty" data-i18n="desktop.empty" aria-live="polite" hidden>${esc(t('desktop.empty'))}</p>
        </div>
      </div>

      <div class="desktop-widgets" data-reveal>
        <aside class="now-widget" aria-labelledby="now-title">
          <span class="now-widget__label tag" data-i18n="now.label">${esc(t('now.label'))}</span>
          <strong id="now-title" data-i18n="now.title">${esc(t('now.title'))}</strong>
          <p data-now-message></p>
          <small data-i18n="now.edit">${esc(t('now.edit'))}</small>
        </aside>
        <section class="lofi-player" data-i18n-attr="aria-label:player.title">
          <div class="lofi-player__record" aria-hidden="true"><span></span></div>
          <div class="lofi-player__info">
            <span class="lofi-player__eyebrow"><span data-i18n="player.eyebrow">${esc(t('player.eyebrow'))}</span> <span aria-hidden="true">•</span> <span data-player-position aria-hidden="true">01 / 01</span></span>
            <strong data-i18n="player.title">${esc(t('player.title'))}</strong>
            <span class="lofi-player__subtitle" data-i18n="player.subtitle">${esc(t('player.subtitle'))}</span>
            <span class="lofi-player__track" data-player-track></span>
            <small data-player-status role="status" aria-live="polite"></small>
          </div>
          <div class="lofi-player__controls">
            <button type="button" data-player-prev data-i18n-attr="aria-label:player.prev;title:player.prev" aria-label="${esc(t('player.prev'))}" title="${esc(t('player.prev'))}">←</button>
            <button type="button" data-player-toggle data-i18n-attr="aria-label:player.play;title:player.play" aria-label="${esc(t('player.play'))}" title="${esc(t('player.play'))}"><span data-player-play-icon aria-hidden="true">▶</span></button>
            <button type="button" data-player-next data-i18n-attr="aria-label:player.next;title:player.next" aria-label="${esc(t('player.next'))}" title="${esc(t('player.next'))}">→</button>
          </div>
          <label class="lofi-player__volume">
            <span class="sr-only" data-i18n="player.volume">${esc(t('player.volume'))}</span>
            <input type="range" min="0" max="1" step="0.05" value="0.35" data-player-volume>
          </label>
          <label class="lofi-player__progress">
            <span class="sr-only" data-i18n="player.progress">${esc(t('player.progress'))}</span>
            <input type="range" min="0" max="100" step="1" value="0" data-player-progress disabled>
          </label>
          <audio data-lofi-audio preload="none" aria-hidden="true"></audio>
        </section>
      </div>

      <nav class="desktop-dock" data-i18n-attr="aria-label:desktop.dockLabel">
        <a href="#sobre"><span class="dock-icon dock-icon--about" aria-hidden="true">K</span><span data-i18n="desktop.about">${esc(t('desktop.about'))}</span></a>
        <a href="${esc(links.cv)}" target="_blank" rel="noopener" hreflang="pt-BR"><span class="dock-icon dock-icon--resume">${CURRICULUM_ICON}</span><span data-i18n="desktop.resume">${esc(t('desktop.resume'))}</span></a>
        <a href="#contato"><span class="dock-icon dock-icon--contact" aria-hidden="true">@</span><span data-i18n="desktop.contact">${esc(t('desktop.contact'))}</span></a>
      </nav>
      ${tx('desktop.footnote', 'p', 'class="desktop-footnote"')}
    </div>
    ${heroStickers()}

    <dialog class="project-window" id="project-window" aria-labelledby="project-window-title">
      <div class="project-window__topbar">
        <div class="window-controls" aria-hidden="true"><i></i><i></i><i></i></div>
        <span class="project-window__filename" data-i18n="desktop.fileLabel">${esc(t('desktop.fileLabel'))}</span>
        <button class="project-window__close" type="button" data-project-close data-i18n-attr="aria-label:desktop.close" aria-label="${esc(t('desktop.close'))}">×</button>
      </div>
      <div class="project-window__content" id="project-window-content"></div>
    </dialog>
  </section>`;
}

export function strip() {
  return `
  <section class="strip" aria-label="${esc(t('strip.tag'))}" data-i18n-attr="aria-label:strip.tag">
    <div class="wrap" data-reveal>
      ${tx('strip.tag', 'p', 'class="tag"')}
      ${th('strip.quote', 'p', 'class="strip__quote"')}
      ${tx('strip.lede', 'p', 'class="strip__lede"')}
    </div>
  </section>`;
}

export function initDesktopApps() {
  const grid = document.querySelector('#desktop-app-grid');
  const search = document.querySelector('[data-app-search]');
  const dialog = document.querySelector('#project-window');
  const content = document.querySelector('#project-window-content');
  const closeButton = document.querySelector('[data-project-close]');
  if (!grid || !search || !dialog || !content || !closeButton) return;

  let activeIndex = -1;
  let activeProject = null;
  let openTrigger = null;

  const renderActiveProject = () => {
    content.innerHTML = renderProjectWindow(activeProject, activeIndex, projects);
  };
  const openProject = (index, trigger) => {
    activeIndex = index;
    activeProject = projects[index];
    if (!dialog.open) openTrigger = trigger || document.activeElement;
    renderActiveProject();
    if (!dialog.open) dialog.showModal();
    closeButton.focus();
  };
  const filterProjects = () => {
    const query = search.value.trim().toLocaleLowerCase();
    let visibleCount = 0;
    grid.querySelectorAll('[data-project-app]').forEach((button) => {
      const project = projects.find((item) => item.id === button.dataset.projectApp);
      const searchable = `${project?.name || ''} ${t(`proj.${project?.id}.cat`)} ${t(`proj.${project?.id}.desc`)}`.toLocaleLowerCase();
      button.hidden = !searchable.includes(query);
      if (!button.hidden) visibleCount += 1;
    });
    const empty = grid.querySelector('.desktop-empty');
    if (empty) empty.hidden = visibleCount > 0;
  };

  grid.addEventListener('click', (event) => {
    const button = event.target.closest('[data-project-app]');
    if (!button) return;
    const index = projects.findIndex((project) => project.id === button.dataset.projectApp);
    if (index >= 0) openProject(index, button);
  });
  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    openTrigger?.focus();
    openTrigger = null;
  });
  content.addEventListener('click', (event) => {
    const button = event.target.closest('[data-project-nav]');
    if (!button) return;
    const nextIndex = activeIndex + Number(button.dataset.projectNav);
    if (nextIndex < 0 || nextIndex >= projects.length) return;
    openProject(nextIndex);
    content.scrollTop = 0;
  });
  search.addEventListener('input', filterProjects);
  search.closest('form')?.addEventListener('submit', (event) => event.preventDefault());
  document.addEventListener('langchange', () => {
    search.placeholder = t('desktop.searchPlaceholder');
    if (activeProject && dialog.open) {
      const scrollTop = content.scrollTop;
      renderActiveProject();
      content.scrollTop = scrollTop;
    }
    grid.querySelectorAll('[data-project-app]').forEach((button) => {
      const project = projects.find((item) => item.id === button.dataset.projectApp);
      if (project) button.setAttribute('aria-label', `${t('desktop.openProject')} ${project.name}`);
    });
    filterProjects();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && dialog.open) {
      event.preventDefault();
      dialog.close();
      return;
    }
    const activeTag = document.activeElement?.tagName;
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !['INPUT', 'TEXTAREA'].includes(activeTag)) {
      event.preventDefault();
      search.focus();
    }
  });
  filterProjects();
}
