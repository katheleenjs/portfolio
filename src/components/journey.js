import { tx, th, ta, t, esc } from '../scripts/i18n.js';
import { skills, education } from '../data/skills.js';

const PEOPLE = '<svg viewBox="0 0 120 110" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="40" cy="32" r="14"/><path d="M14 92c0-18 12-30 26-30s26 12 26 30"/><circle cx="86" cy="44" r="11"/><path d="M64 98c0-14 9-24 22-24s22 10 22 24"/></svg>';
const ARROW = '<svg viewBox="0 0 120 60" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 52C28 8 74 4 112 28"/><path d="M95 16l17 12-20 7"/></svg>';

function collage() {
  return `
  <div class="collage" aria-hidden="true">
    <div class="c-note">${tx('collage.note.tag', 'span', 'class="tag"')}${tx('collage.note.text', 'p')}</div>
    <div class="c-people">${PEOPLE}</div>
    <div class="c-arrow">${ARROW}</div>
    <div class="c-wire">
      <div class="c-wire__bar"><i></i><i></i><i></i></div>
      <div class="c-wire__row"></div><div class="c-wire__row"></div><div class="c-wire__row"></div>
      <div class="c-wire__hero"><div class="c-wire__btn"></div></div>
      ${tx('collage.wire.tag', 'span', 'class="tag"')}
    </div>
    <div class="c-flow"><ol>
      <li><span>1</span>${tx('collage.flow.1')}</li><li><span>2</span>${tx('collage.flow.2')}</li><li><span>3</span>${tx('collage.flow.3')}</li>
    </ol></div>
    <div class="c-frag">
      <b>${tx('collage.frag.a', 'span')}</b>
      ${tx('collage.frag.and', 'span', 'class="c-frag__and"')}
      <b>${tx('collage.frag.b', 'em')}</b>
    </div>
  </div>`;
}

export function journeySection() {
  const approach = `
    <div class="journey__approach" data-reveal>
      ${tx('fw.tag', 'p', 'class="tag"')}
      ${tx('fw.note', 'p', 'class="journey__approach-note"')}
      <ol class="journey__steps">
        ${[1, 2, 3, 4, 5, 6].map((n) => `<li><span class="journey__step-number">${String(n).padStart(2, '0')}</span><strong data-i18n="fw.${n}">${esc(t('fw.' + n))}</strong><span data-i18n="fw.${n}.detail">${esc(t('fw.' + n + '.detail'))}</span></li>`).join('')}
      </ol>
    </div>`;
  const group = (g) => `
    <div ${g.id === 'codigo' ? 'id="codigo"' : ''}>
      ${tx(g.titleKey, 'h3')}
      <ul>${g.items.map((i) => (i.key ? `<li data-i18n="${i.key}">${esc(t(i.key))}</li>` : `<li>${esc(i.name)}</li>`)).join('')}</ul>
    </div>`;
  const row = (e, index) => `
    <div class="edu__row">
      <span class="edu__number" aria-hidden="true">${String(index + 1).padStart(2, '0')}.</span>
      ${tx(e.whatKey, 'p', 'class="edu__what"')}
      ${e.whereKey ? tx(e.whereKey, 'p', 'class="edu__where"') : `<p class="edu__where">${esc(e.where)}</p>`}
      ${tx(e.whenKey, 'p', 'class="edu__when tag"')}
    </div>`;
  return `
  <section class="section" id="sobre" aria-labelledby="about-title">
    <div class="wrap">
      <div class="journey__grid">
        <div data-reveal>
          ${tx('journey.eyebrow', 'p', 'class="tag eyebrow"')}
          ${th('journey.title', 'h2', 'class="journey__title" id="about-title"')}
          <div class="prose">${tx('journey.p1', 'p')}${tx('journey.p2', 'p')}${tx('journey.p3', 'p')}</div>
        </div>
        <div data-reveal>${collage()}</div>
      </div>
      ${approach}
      <div class="edu" data-reveal>
        ${tx('edu.title', 'h3', 'class="tag" style="padding-block:var(--sp-4)"')}
        ${education.map(row).join('')}
      </div>
      <div class="skills" data-reveal>
        ${group(skills.ux)}${group(skills.ui)}${group(skills.dev)}
      </div>
    </div>
  </section>`;
}
