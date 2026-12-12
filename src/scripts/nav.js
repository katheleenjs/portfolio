// Menu mobile, estado do cabeçalho e seção ativa.
export function initNav() {
  const header = document.querySelector('.site-header');
  const nav = document.getElementById('site-nav');
  const btn = document.querySelector('[data-menu-toggle]');
  if (!header || !nav || !btn) return;

  const setOpen = (open) => {
    nav.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    document.documentElement.style.overflow = open ? 'hidden' : '';
  };
  btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { setOpen(false); btn.focus(); } });
  matchMedia('(min-width: 961px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });

  let lastY = window.scrollY;
  let scrollFrame = 0;
  window.addEventListener('scroll', () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      const currentY = window.scrollY;
      if (currentY < 80 || currentY < lastY - 2) header.classList.remove('is-compact');
      else if (currentY > lastY + 2) header.classList.add('is-compact');
      lastY = currentY;
      scrollFrame = 0;
    });
  }, { passive: true });

  // sombra/linha do cabeçalho ao rolar
  const sentinel = document.createElement('div');
  sentinel.style.cssText = 'position:absolute;top:0;height:8px;width:1px;pointer-events:none';
  document.body.prepend(sentinel);
  new IntersectionObserver(([e]) => header.classList.toggle('is-scrolled', !e.isIntersecting)).observe(sentinel);

  // seção ativa
  const links = [...nav.querySelectorAll('a[href*="#"]')];
  const map = links.map((a) => [a, document.getElementById(a.getAttribute('href').split('#')[1])]).filter(([, s]) => s);
  if (!map.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      map.forEach(([a, s]) => (s === en.target ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current')));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  map.forEach(([, s]) => io.observe(s));
}
