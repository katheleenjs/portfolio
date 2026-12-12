import { tx, t, esc } from '../scripts/i18n.js';
import petLar from '../assets/images/pet-lar-redesign.png';
import ecommerceHome from '../assets/images/ecommerce-home.gif';
import ecoPost1 from '../assets/images/ecoviva-posts/1.png';
import ecoPost2 from '../assets/images/ecoviva-posts/2.png';
import ecoPost3 from '../assets/images/ecoviva-posts/3.png';
import ecoPost4 from '../assets/images/ecoviva-posts/4.png';

const projects = [
  { number: '01', title: 'sandbox.project.pet.title', note: 'sandbox.project.pet.note', image: petLar, alt: 'sandbox.project.pet.alt' },
  { number: '02', title: 'sandbox.project.shop.title', note: 'sandbox.project.shop.note', image: ecommerceHome, alt: 'sandbox.project.shop.alt' },
  { number: '03', title: 'sandbox.project.eco.title', note: 'sandbox.project.eco.note', carousel: true },
];

const ecoPosts = [
  { image: ecoPost1, alt: 'sandbox.carousel.eco.1' },
  { image: ecoPost2, alt: 'sandbox.carousel.eco.2' },
  { image: ecoPost3, alt: 'sandbox.carousel.eco.3' },
  { image: ecoPost4, alt: 'sandbox.carousel.eco.4' },
];

function ecoCarousel() {
  const firstPost = ecoPosts[0];
  return `
    <div class="sandbox__project-visual sandbox__project-visual--carousel" data-eco-carousel role="group" aria-label="${esc(t('sandbox.carousel.label'))}">
      <img src="${firstPost.image}" alt="${esc(t(firstPost.alt))}" loading="lazy" decoding="async" data-eco-slide>
      <div class="sandbox__carousel-controls">
        <button type="button" data-eco-prev aria-label="${esc(t('sandbox.carousel.prev'))}" title="${esc(t('sandbox.carousel.prev'))}"><span aria-hidden="true">←</span></button>
        <span class="sandbox__carousel-position" data-eco-position aria-live="polite">01 / ${String(ecoPosts.length).padStart(2, '0')}</span>
        <button type="button" data-eco-next aria-label="${esc(t('sandbox.carousel.next'))}" title="${esc(t('sandbox.carousel.next'))}"><span aria-hidden="true">→</span></button>
      </div>
    </div>`;
}

function projectTile(project) {
  const media = project.carousel
    ? ecoCarousel()
    : `<div class="sandbox__project-visual"><img src="${project.image}" alt="${esc(t(project.alt))}" loading="lazy" decoding="async"></div>`;
  return `
    <article class="sandbox__sample sandbox__project" data-reveal>
      <div class="sandbox__project-heading">
        <span class="tag">${project.number} / ${esc(t('sandbox.project.label'))}</span>
        <h3 data-i18n="${project.title}">${esc(t(project.title))}</h3>
      </div>
      ${media}
      <p data-i18n="${project.note}">${esc(t(project.note))}</p>
    </article>`;
}

export function sandboxSection() {
  return `
  <section class="section sandbox" id="sandbox" aria-labelledby="sandbox-title">
    <div class="wrap">
      <div class="sandbox__head" data-reveal>
        ${tx('sandbox.eyebrow', 'p', 'class="tag eyebrow"')}
        <h2 id="sandbox-title" data-i18n="sandbox.title">${esc(t('sandbox.title'))}</h2>
        <p data-i18n="sandbox.lede">${esc(t('sandbox.lede'))}</p>
      </div>
      <div class="sandbox__board">${projects.map(projectTile).join('')}</div>
    </div>
  </section>`;
}

export function initSandboxCarousel() {
  document.querySelectorAll('[data-eco-carousel]').forEach((carousel) => {
    const image = carousel.querySelector('[data-eco-slide]');
    const position = carousel.querySelector('[data-eco-position]');
    if (!image || !position) return;

    let index = 0;
    const showPost = (nextIndex) => {
      index = (nextIndex + ecoPosts.length) % ecoPosts.length;
      image.src = ecoPosts[index].image;
      image.alt = t(ecoPosts[index].alt);
      position.textContent = `${String(index + 1).padStart(2, '0')} / ${String(ecoPosts.length).padStart(2, '0')}`;
    };

    carousel.querySelector('[data-eco-prev]')?.addEventListener('click', () => showPost(index - 1));
    carousel.querySelector('[data-eco-next]')?.addEventListener('click', () => showPost(index + 1));
  });
}
