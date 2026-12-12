// Scroll reveal progressivo com fallback seguro: nenhum conteúdo depende do JavaScript para ficar visível.
export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const REVEAL_SELECTORS = [
  '[data-reveal]',
  '.projects__head',
  '.project',
  '.journey__grid > div',
  '.edu__row',
  '.skills > div',
  '.beyond__head',
  '.scrap__item',
  '.sticker-layer',
  '.sandbox__head',
  '.sandbox__sample',
  '.contact__row',
];

function showAll(items) {
  items.forEach((item) => {
    item.classList.remove('reveal-ready');
    item.classList.add('is-revealed');
    item.style.removeProperty('--reveal-delay');
  });
}

export function initReveals() {
  const items = [...new Set(REVEAL_SELECTORS.flatMap((selector) => [...document.querySelectorAll(selector)]))];
  if (!items.length) return;

  // Sem movimento reduzido, sem suporte a IO ou sem JS funcional: conteúdo imediatamente visível.
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    showAll(items);
    return;
  }

  try {
    const siblingCounts = new Map();
    items.forEach((item) => {
      const parent = item.parentElement;
      const index = siblingCounts.get(parent) || 0;
      siblingCounts.set(parent, index + 1);
      item.style.setProperty('--reveal-delay', `${Math.min(index * 70, 280)}ms`);
      item.classList.add('reveal-ready');
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-revealed', entry.isIntersecting);
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    });

    items.forEach((item) => observer.observe(item));
  } catch (error) {
    // Se a inicialização do observer falhar, não deixa nenhum item oculto.
    showAll(items);
  }
}
