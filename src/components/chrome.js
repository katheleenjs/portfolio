// Cabeçalho e rodapé (todas as páginas)
import { tx, ta, t, esc } from '../scripts/i18n.js';
import { links } from '../data/links.js';

const SUN = '<svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const MOON = '<svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"/></svg>';
const MENU = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M4 8h16M4 16h16"/></svg>';
const BRAND_LOGOS = '<img class="brand__logo brand__logo--light" src="./casos/assets/images/LogoBlack.png" alt="" width="120" height="48"><img class="brand__logo brand__logo--dark" src="./casos/assets/images/LogoWhite.png" alt="" width="120" height="48">';

export function header(page) {
  const h = page === 'home' ? '' : './index.html';
  const items = [['projects', '#projetos'], ['about', '#sobre'], ['beyond', '#alem-das-telas'], ['sandbox', '#sandbox'], ['contact', '#contato']];
  return `
  <div class="reading-progress" aria-hidden="true"><span data-reading-progress></span></div>
  <a class="skip-link" href="#main" data-i18n="a11y.skip">${esc(t('a11y.skip'))}</a>
  <header class="site-header">
    <div class="wrap site-header__inner">
      <a class="brand" href="${h || '#'}${page === 'home' ? 'home' : '#home'}" ${ta('aria-label', 'a11y.home')}>
        ${BRAND_LOGOS}
        <span class="brand__name sr-only">Katheleen Jesus</span>
      </a>
      <nav class="nav" id="site-nav" ${ta('aria-label', 'a11y.nav')}>
        ${items.map(([k, hash]) => `<a href="${h}${hash}" data-i18n="nav.${k}">${esc(t('nav.' + k))}</a>`).join('')}
      </nav>
      <div class="controls">
        <div class="lang" role="group" ${ta('aria-label', 'a11y.lang')}>
          <span class="lang__thumb" aria-hidden="true"></span>
          <button type="button" data-lang="pt" lang="pt" aria-pressed="true" ${ta('aria-label', 'a11y.lang.pt')}>PT</button>
          <button type="button" data-lang="en" lang="en" aria-pressed="false" ${ta('aria-label', 'a11y.lang.en')}>EN</button>
          <button type="button" data-lang="es" lang="es" aria-pressed="false" ${ta('aria-label', 'a11y.lang.es')}>ES</button>
        </div>
        <button type="button" class="icon-btn theme-toggle" data-theme-toggle aria-label="${esc(t('a11y.themeToDark'))}">${SUN}${MOON}</button>
        <button type="button" class="icon-btn menu-toggle" data-menu-toggle aria-expanded="false" aria-controls="site-nav" ${ta('aria-label', 'a11y.menuOpen')}>${MENU}</button>
      </div>
    </div>
  </header>`;
}

export function footer(page) {
  const h = page === 'home' ? '' : './index.html';
  const ext = (href, label, ariaKey) => `<a href="${href}" target="_blank" rel="noopener" ${ta('aria-label', ariaKey)}>${label}<span class="sr-only"> ${esc(t('a11y.newTab'))}</span></a>`;
  return `
  <footer class="site-footer">
    <div class="footer__glow" aria-hidden="true"></div>
    <div class="wrap">
      <div class="footer__closing" data-reveal>
        <p class="footer__signoff">
          <span data-i18n="footer.signoff">até a próxima!</span>
          <span class="footer__signoff-name" data-i18n="footer.signature">- kath.</span>
        </p>
        <div class="footer__palette" role="img" ${ta('aria-label', 'footer.palette.aria')}>
          <span class="footer__palette-label" data-i18n="footer.palette.label">${esc(t('footer.palette.label'))}</span>
          <div class="footer__palette-swatches" aria-hidden="true">
            <span class="footer__palette-item"><i class="footer__palette-swatch footer__palette-swatch--cobalt"></i><small>#2949CE</small></span>
            <span class="footer__palette-item"><i class="footer__palette-swatch footer__palette-swatch--pink"></i><small>#E9A6B5</small></span>
            <span class="footer__palette-item"><i class="footer__palette-swatch footer__palette-swatch--paper"></i><small>#F5F0E7</small></span>
            <span class="footer__palette-item"><i class="footer__palette-swatch footer__palette-swatch--sand"></i><small>#D9CBB5</small></span>
            <span class="footer__palette-item"><i class="footer__palette-swatch footer__palette-swatch--ink"></i><small>#202020</small></span>
          </div>
        </div>
      </div>
      <div class="footer__bottom">
        <p>© <time data-year></time> Katheleen Jesus · ${ext(links.linkedin, 'LinkedIn', 'a11y.linkedin')} · ${ext(links.github, 'GitHub', 'a11y.github')}</p>
        <p class="tag" data-i18n="footer.built">${esc(t('footer.built'))}</p>
      </div>
    </div>
  </footer>
  <button class="back-to-top" type="button" data-back-to-top aria-hidden="true" tabindex="-1" ${ta('aria-label', 'a11y.backToTop')}>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>
    <span class="sr-only" data-i18n="a11y.backToTop">${esc(t('a11y.backToTop'))}</span>
  </button>`;
}
