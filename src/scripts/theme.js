// Tema claro/escuro: preferência salva, respeita o sistema; o <head> já aplicou data-theme antes da pintura.
export const getTheme = () => document.documentElement.getAttribute('data-theme') || 'light';
let transitionTimer = 0;

function paintBrowserBar() {
  const m = document.querySelector('meta[name="theme-color"]');
  if (m) m.setAttribute('content', getComputedStyle(document.body).backgroundColor);
}

export function setTheme(next, { persist = true } = {}) {
  if (!['light', 'dark'].includes(next)) return;
  const root = document.documentElement;
  const motionAllowed = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (next !== getTheme() && motionAllowed) {
    window.clearTimeout(transitionTimer);
    root.classList.add('theme-transitioning');
    transitionTimer = window.setTimeout(() => root.classList.remove('theme-transitioning'), 650);
  }
  root.setAttribute('data-theme', next);
  if (persist) { try { localStorage.setItem('theme', next); } catch (e) { /* ignora */ } }
  paintBrowserBar();
  document.dispatchEvent(new CustomEvent('themechange', { detail: { theme: next } }));
}
export const toggleTheme = () => setTheme(getTheme() === 'dark' ? 'light' : 'dark');
export function initTheme() {
  paintBrowserBar();
  // acompanha o sistema só enquanto a pessoa não escolheu um tema
  const mq = matchMedia('(prefers-color-scheme: dark)');
  const followSystem = (e) => {
    let saved = null; try { saved = localStorage.getItem('theme'); } catch (err) { /* ignora */ }
    if (!saved) setTheme(e.matches ? 'dark' : 'light', { persist: false });
  };
  if (mq.addEventListener) mq.addEventListener('change', followSystem);
  else mq.addListener?.(followSystem);
}
