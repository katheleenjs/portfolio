// Runtime de idiomas. Sem fallback silencioso: chave ausente é registrada e avisada.
import { dictionaries, LANGS, HTML_LANG } from '../i18n/index.js';

let lang = 'pt';
export const missing = [];
if (typeof window !== 'undefined') window.__i18nMissing = missing;

export const getLang = () => lang;

export function t(key) {
  const v = dictionaries[lang] && dictionaries[lang][key];
  if (v === undefined) {
    if (!missing.some((m) => m.lang === lang && m.key === key)) {
      missing.push({ lang, key });
      console.error(`[i18n] chave ausente (${lang}): ${key}`);
    }
    return key;
  }
  return v;
}

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Texto simples com data-i18n. */
export const tx = (key, tag = 'span', attrs = '') =>
  `<${tag}${attrs ? ' ' + attrs : ''} data-i18n="${key}">${esc(t(key)).replace(/&amp;/g, '&')}</${tag}>`;
/** HTML controlado (apenas <em>) com data-i18n-html. */
export const th = (key, tag = 'span', attrs = '') =>
  `<${tag}${attrs ? ' ' + attrs : ''} data-i18n-html="${key}">${t(key)}</${tag}>`;
/** Atributo traduzido: alt="..." data-i18n-attr="alt:chave". */
export const ta = (attr, key) => `${attr}="${esc(t(key))}" data-i18n-attr="${attr}:${key}"`;

export function detectLang() {
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) { /* storage indisponível */ }
  if (LANGS.includes(saved)) return saved;
  const nav = (navigator.language || 'pt').slice(0, 2).toLowerCase();
  return LANGS.includes(nav) ? nav : 'pt';
}
export function initLang() { lang = detectLang(); document.documentElement.lang = HTML_LANG[lang]; }

export function applyI18n(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  root.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  root.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const i = pair.indexOf(':');
      if (i > 0) el.setAttribute(pair.slice(0, i).trim(), t(pair.slice(i + 1).trim()));
    });
  });
}

function updateHead() {
  const page = document.body.dataset.page || 'home';
  const title = t(`meta.title.${page}`);
  const desc = t(`meta.desc.${page}`);
  document.title = title;
  const set = (sel, v) => { const m = document.querySelector(sel); if (m) m.setAttribute('content', v); };
  set('meta[name="description"]', desc);
  set('meta[property="og:title"]', title);
  set('meta[property="og:description"]', desc);
}

export function setLang(next, { persist = true } = {}) {
  if (!LANGS.includes(next) || next === lang) return;
  lang = next;
  document.documentElement.lang = HTML_LANG[lang];
  if (persist) { try { localStorage.setItem('lang', lang); } catch (e) { /* ignora */ } }
  applyI18n();
  updateHead();
  document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
}
export function syncHead() { updateHead(); }
