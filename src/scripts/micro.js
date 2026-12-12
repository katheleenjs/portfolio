// Anime.js: microinterações pontuais do ícone de tema e do aviso de cópia.
import anime from 'animejs/lib/anime.es.js';
import { prefersReducedMotion } from './motion.js';

export function spinThemeIcon() {
  if (prefersReducedMotion()) return;
  anime({ targets: '.theme-toggle svg', rotate: [-32, 0], duration: 260, easing: 'easeOutCubic' });
}
export function popStatus(el) {
  if (!el || prefersReducedMotion()) return;
  anime({ targets: el, opacity: [0, 1], translateY: [6, 0], duration: 320, easing: 'easeOutQuad' });
}
