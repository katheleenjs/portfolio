import { tx, th, ta, t, esc } from '../scripts/i18n.js';
import avatar from '../assets/images/avatar.webp';
import comic from '../assets/images/comic.jpg';
import myCat from '../assets/images/my-cat.jpg';
import transformese from '../assets/images/transformese.jpg';

export function beyondSection() {
  return `
  <section class="section beyond" id="alem-das-telas" aria-labelledby="beyond-title">
    <div class="wrap">
      <div class="beyond__head" data-reveal>
        ${tx('beyond.eyebrow', 'p', 'class="tag eyebrow"')}
        ${th('beyond.title', 'h2', 'class="beyond__title" id="beyond-title"')}
        ${tx('beyond.lede', 'p', 'class="beyond__lede"')}
      </div>
      <div class="scrap">
        <figure class="scrap__item scrap__photo polaroid tilt-l" data-reveal>
          <img src="${avatar}" width="863" height="1024" loading="lazy" decoding="async" ${ta('alt', 'scrap.photo.alt')}>
          ${tx('scrap.photo.cap', 'figcaption')}
        </figure>

        <figure class="scrap__item scrap__comic" data-reveal>
          <img src="${comic}" width="931" height="574" loading="lazy" decoding="async" ${ta('alt', 'scrap.comic.alt')}>
          ${tx('scrap.comic.cap', 'figcaption')}
        </figure>

        <figure class="scrap__item scrap__cat" data-reveal>
          <img src="${myCat}" width="559" height="805" loading="lazy" decoding="async" ${ta('alt', 'scrap.cat.alt')}>
          ${tx('scrap.cat.cap', 'figcaption')}
        </figure>

        <figure class="scrap__item scrap__milestone" data-reveal>
          ${tx('scrap.milestone.title', 'h3', 'class="scrap__milestone-title tag"')}
          <img src="${transformese}" width="987" height="743" loading="lazy" decoding="async" ${ta('alt', 'scrap.milestone.alt')}>
          ${tx('scrap.milestone.caption', 'figcaption')}
        </figure>

        <div class="scrap__item postit postit--lav tilt-r" data-reveal>
          ${tx('scrap.learn.tag', 'span', 'class="tag"')}${tx('scrap.learn.text', 'p')}${tx('scrap.learn.small', 'small')}
        </div>

        <figure class="scrap__item code" data-reveal>
          <div class="code__bar"><span>theme.js</span><span>JavaScript</span></div>
<pre><code><span class="c">// alternar entre os temas do site</span>
<span class="k">export const</span> toggleTheme = () =&gt; setTheme(
  getTheme() === <span class="v">'dark'</span> ? <span class="v">'light'</span> : <span class="v">'dark'</span>
);</code></pre>
          ${tx('scrap.code.cap', 'figcaption', 'class="code__cap"')}
        </figure>

        <div class="scrap__item postit postit--sage tilt-l" data-reveal>
          ${tx('scrap.now.tag', 'span', 'class="tag"')}${tx('scrap.now.text', 'p')}${tx('scrap.now.small', 'small')}
        </div>

        <div class="scrap__item postit postit--peach tilt-r" data-reveal>
          ${tx('scrap.note.tag', 'span', 'class="tag"')}${tx('scrap.note.text', 'p')}${tx('scrap.note.small', 'small')}
        </div>
      </div>
    </div>
  </section>`;
}
