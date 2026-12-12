import { prefersReducedMotion } from './motion.js';

/** Pequenos pontos luminosos caem lentamente pelo fundo, sem bloquear interações. */
export function initAmbientLights() {
  if (prefersReducedMotion() || document.querySelector('.ambient-lights')) return;
  const layer = document.createElement('div');
  layer.className = 'ambient-lights';
  layer.setAttribute('aria-hidden', 'true');
  const count = window.matchMedia('(max-width: 600px)').matches ? 10 : 18;

  for (let i = 0; i < count; i += 1) {
    const particle = document.createElement('span');
    particle.className = 'ambient-lights__dot';
    particle.style.setProperty('--x', `${Math.random() * 100}%`);
    particle.style.setProperty('--size', `${Math.random() * 1.5 + 1}px`);
    particle.style.setProperty('--duration', `${Math.random() * 13 + 15}s`);
    particle.style.setProperty('--delay', `${Math.random() * -24}s`);
    particle.style.setProperty('--drift', `${Math.random() * 70 - 35}px`);
    particle.style.setProperty('--glow', `${Math.random() * 0.22 + 0.18}`);
    layer.appendChild(particle);
  }
  document.body.appendChild(layer);
}

/** Exibe o botão ao sair do início e mantém o foco fora dele enquanto está oculto. */
export function initBackToTop() {
  const button = document.querySelector('[data-back-to-top]');
  if (!button) return;

  const update = () => {
    const visible = window.scrollY > Math.max(420, window.innerHeight * 0.55);
    button.classList.toggle('is-visible', visible);
    button.setAttribute('aria-hidden', String(!visible));
    button.tabIndex = visible ? 0 : -1;
  };

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  button.addEventListener('click', () => {
    button.classList.remove('is-bouncing');
    void button.offsetWidth;
    button.classList.add('is-bouncing');
    window.clearTimeout(button._bounceTimer);
    button._bounceTimer = window.setTimeout(() => button.classList.remove('is-bouncing'), 500);
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  });
  update();
}

/** Tracks a soft radial light only on fine pointers; animation work is coalesced per frame. */
export function initFooterGlow() {
  const footer = document.querySelector('.site-footer');
  const glow = footer?.querySelector('.footer__glow');
  if (!footer || !glow || prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  let frame = 0;
  let x = 0;
  let y = 0;
  footer.addEventListener('pointermove', (event) => {
    x = event.clientX - footer.getBoundingClientRect().left;
    y = event.clientY - footer.getBoundingClientRect().top;
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      glow.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      glow.classList.add('is-visible');
      frame = 0;
    });
  }, { passive: true });
  footer.addEventListener('pointerleave', () => glow.classList.remove('is-visible'), { passive: true });
}
