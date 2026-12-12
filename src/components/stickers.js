import { t, esc } from '../scripts/i18n.js';

const principle = (number, rotation) => `
<div class="draggable-sticker sticker--principle sticker--principle-${number}" data-sticker="principle-${number}" data-rest-rotation="${rotation}" aria-hidden="true">
  <strong data-i18n="stickers.0${number}.title">${esc(t(`stickers.0${number}.title`))}</strong>
  <span data-i18n="stickers.0${number}.note">${esc(t(`stickers.0${number}.note`))}</span>
</div>`;

const resetButton = () => `
  <button class="sticker-reset" type="button" data-sticker-reset>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7v5h5M5.5 11a7 7 0 1 1 1.8 6.7"/></svg>
    <span data-i18n="stickers.reset">${esc(t('stickers.reset'))}</span>
  </button>`;

export function heroStickers() {
  return `<div class="sticker-layer sticker-layer--hero" data-reveal>${principle(1, '-3deg')}${principle(2, '2deg')}${principle(3, '-2deg')}</div>${resetButton()}`;
}
