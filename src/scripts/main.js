import '../styles/main.css';
import { initLang, applyI18n, syncHead, setLang, getLang, t } from './i18n.js';
import { initTheme, toggleTheme, getTheme } from './theme.js';
import { initReveals } from './motion.js';
import { initAmbientLights, initBackToTop, initFooterGlow } from './ambient.js';
import { initStickers } from './stickers.js';
import { initNav } from './nav.js';
import { spinThemeIcon, popStatus } from './micro.js';
import { header, footer } from '../components/chrome.js';
import { hero, strip, initDesktopApps } from '../components/hero.js';
import { projectsSection } from '../components/projects.js';
import { journeySection } from '../components/journey.js';
import { beyondSection } from '../components/beyond.js';
import { contactSection } from '../components/contact.js';
import { doacaoPage } from '../components/doacao.js';
import { sandboxSection, initSandboxCarousel } from '../components/sandbox.js';
import { realezaPage } from '../components/realeza.js';
import { temporaryProjectPage } from '../components/temporary-project.js';
import { projects, otherProjects } from '../data/projects.js';
import { initLofiPlayer, initNowStatus, initReadingProgress } from './player.js';

const page = document.body.dataset.page || 'home';
const projectId = document.body.dataset.project;
const pendingProject = [...projects, ...otherProjects].find((project) => project.id === projectId);
if (page === 'project-pending' && !pendingProject) {
  throw new Error(`Projeto temporário não encontrado: ${projectId || '(sem identificador)'}`);
}
initLang();

const pageRenderers = new Map([
  ['home', () => [hero(), strip(), projectsSection(), journeySection(), beyondSection(), sandboxSection(), contactSection()].join('')],
  ['realeza', realezaPage],
  ['doacao', doacaoPage],
  ['project-pending', () => temporaryProjectPage({ materialHref: pendingProject.materialHref })],
]);
const renderPage = pageRenderers.get(page);
if (!renderPage) throw new Error(`Página desconhecida: ${page}`);
const main = renderPage();

document.getElementById('app').innerHTML =
  `${header(page)}<main id="main" tabindex="-1">${main}</main>${footer(page)}`;

// As duas seções e seus stickers já estão no DOM; agora os eventos de arraste podem ser ligados.
initStickers();
initSandboxCarousel();

// ---- filtros dos projetos: grupos por tipo de trabalho, sem esconder conteúdo por padrão ----
const projectFilters = document.querySelector('.projects__filters');
if (projectFilters) {
  const filterButtons = [...projectFilters.querySelectorAll('[data-project-filter]')];
  const projectItems = [...document.querySelectorAll('[data-project-group]')];
  projectFilters.addEventListener('click', (event) => {
    const button = event.target.closest('[data-project-filter]');
    if (!button) return;
    const selected = button.dataset.projectFilter;
    filterButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    projectItems.forEach((item) => {
      item.hidden = selected !== 'all' && item.dataset.projectGroup !== selected;
    });
    const secondary = document.querySelector('.projects__secondary');
    if (secondary) secondary.hidden = ![...secondary.querySelectorAll('[data-project-group]')].some((item) => !item.hidden);
  });
}

// ---- idioma ----
const langButtons = [...document.querySelectorAll('[data-lang]')];
const langGroup = document.querySelector('.lang');
const paintLang = () => {
  langGroup?.setAttribute('data-active-lang', getLang());
  langButtons.forEach((b) => {
    const active = b.dataset.lang === getLang();
    b.setAttribute('aria-pressed', String(active));
    b.setAttribute('tabindex', active ? '0' : '-1');
  });
};
langButtons.forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
langGroup?.addEventListener('keydown', (event) => {
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
  event.preventDefault();
  const current = Math.max(0, langButtons.findIndex((b) => b.dataset.lang === getLang()));
  const next = event.key === 'Home' ? 0 : event.key === 'End' ? langButtons.length - 1
    : (current + (event.key === 'ArrowRight' ? 1 : -1) + langButtons.length) % langButtons.length;
  const button = langButtons[next];
  if (button) { setLang(button.dataset.lang); button.focus(); }
});

// ---- tema ----
const themeBtn = document.querySelector('[data-theme-toggle]');
const paintTheme = () => {
  if (!themeBtn) return;
  themeBtn.setAttribute('aria-label', t(getTheme() === 'dark' ? 'a11y.themeToLight' : 'a11y.themeToDark'));
  themeBtn.setAttribute('aria-pressed', String(getTheme() === 'dark'));
};
themeBtn?.addEventListener('click', () => { toggleTheme(); spinThemeIcon(); });

// ---- menu mobile (rótulo acompanha o estado) ----
const menuBtn = document.querySelector('[data-menu-toggle]');
const paintMenu = () => menuBtn.setAttribute('aria-label', t(menuBtn.getAttribute('aria-expanded') === 'true' ? 'a11y.menuClose' : 'a11y.menuOpen'));
new MutationObserver(paintMenu).observe(menuBtn, { attributes: true, attributeFilter: ['aria-expanded'] });

const repaint = () => { paintLang(); paintTheme(); paintMenu(); };
document.addEventListener('langchange', repaint);
document.addEventListener('themechange', repaint);

// ---- e-mail: copiar ----
const copyBtn = document.querySelector('[data-copy-email]');
if (copyBtn) {
  const status = document.querySelector('[data-copy-status]');
  let copyState = null;
  const paintCopyStatus = () => {
    if (!copyState || !status) return;
    status.dataset.i18n = copyState;
    status.textContent = t(copyState);
    status.style.color = copyState === 'contact.copyFail' ? 'var(--err)' : '';
  };
  document.addEventListener('langchange', paintCopyStatus);
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.email);
      copyState = 'copy.sticker';
    } catch (e) {
      copyState = 'contact.copyFail';
    }
    paintCopyStatus();
    status.classList.add('is-visible');
    popStatus(status);
    window.clearTimeout(status._hideTimer);
    status._hideTimer = window.setTimeout(() => {
      status.classList.remove('is-visible');
      copyState = null;
      status.textContent = '';
      delete status.dataset.i18n;
    }, 3200);
  });
}

// ---- ano automático ----
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); el.dateTime = String(new Date().getFullYear()); });

applyI18n(); syncHead(); initTheme(); repaint(); initAmbientLights(); initFooterGlow(); initBackToTop();
if (page === 'home') { initDesktopApps(); initLofiPlayer(); initNowStatus(); }
initReadingProgress();
initNav();
initReveals();
