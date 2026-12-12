import { tx, th, t, esc, ta } from '../scripts/i18n.js';
import { links } from '../data/links.js';

export function contactSection() {
  const ext = (href, name, ariaKey) => `<a href="${href}" target="_blank" rel="noopener" ${ta('aria-label', ariaKey)}>${name}<span class="sr-only"> ${esc(t('a11y.newTab'))}</span></a>`;
  const row = (label, body, extra = '') => `<li class="contact__row"><span class="tag">${label}</span><div>${body}</div>${extra}</li>`;
  const rows = [
    row(tx('contact.email', 'span'), `<a href="mailto:${links.email}">${links.email}</a>`,
      `<div class="contact__actions"><button type="button" class="btn" data-copy-email data-email="${links.email}" ${ta('aria-label', 'contact.copy')}><span data-i18n="contact.copy">${esc(t('contact.copy'))}</span></button></div>`),
    row('LinkedIn', ext(links.linkedin, 'linkedin.com/in/katheleenjesus', 'a11y.linkedin')),
    row('GitHub', ext(links.github, 'github.com/katheleenjs', 'a11y.github')),
  ];
  // Instagram só aparece quando houver um endereço real (links.instagram)
  if (links.instagram) rows.push(row('Instagram', ext(links.instagram, 'Instagram')));
  return `
  <section class="section contact" id="contato" aria-labelledby="contact-title">
    <div class="wrap">
      <div data-reveal>
        ${tx('contact.eyebrow', 'p', 'class="tag eyebrow"')}
        ${th('contact.title', 'h2', 'class="contact__title" id="contact-title"')}
        ${tx('contact.lede', 'p', 'class="contact__lede"')}
      </div>
      <ul class="contact__list" data-reveal>${rows.join('')}</ul>
      <p class="copy-status" role="status" aria-live="polite" data-copy-status></p>
    </div>
  </section>`;
}
