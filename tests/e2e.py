#!/usr/bin/env python3
"""E2E reduzido da nova identidade KJ. Requer Playwright + Chromium e dist-test/."""
import http.server, socketserver, threading, functools, os, re, sys
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'dist-test'))
PORT = 8802
BASE = f'http://127.0.0.1:{PORT}/'
EXT = re.compile(r'fonts\.googleapis|fonts\.gstatic')
LANG_ATTR = {'pt': 'pt-BR', 'en': 'en', 'es': 'es'}
H1_START = {'pt': 'OI, EU SOU A KATH.', 'en': 'HI, I’M KATH.', 'es': 'HOLA, SOY KATH.'}
passed, fails = 0, []

def check(ok, msg):
    global passed
    if ok: passed += 1
    else:
        fails.append(msg)
        print('  ✖', msg)

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args): pass

socketserver.TCPServer.allow_reuse_address = True
srv = socketserver.TCPServer(('127.0.0.1', PORT), functools.partial(QuietHandler, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()

JS_CONTRAST = r"""
() => {
  const cv=document.createElement('canvas');cv.width=cv.height=1;
  const cx=cv.getContext('2d',{willReadFrequently:true});
  const rgba=c=>{cx.clearRect(0,0,1,1);cx.fillStyle='#000';cx.fillStyle=c;cx.fillRect(0,0,1,1);const d=cx.getImageData(0,0,1,1).data;return [d[0],d[1],d[2],d[3]/255]};
  const over=(t,b)=>{const a=t[3]+b[3]*(1-t[3]);return a?[0,1,2].map(i=>(t[i]*t[3]+b[i]*b[3]*(1-t[3]))/a).concat([a]):[0,0,0,0]};
  const lum=([r,g,b])=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(r)+.7152*f(g)+.0722*f(b)};
  const ratio=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
  const visible=el=>{const r=el.getBoundingClientRect();if(r.width<1||r.height<1)return false;for(let e=el;e&&e!==document.documentElement;e=e.parentElement){const s=getComputedStyle(e);if(s.display==='none'||s.visibility==='hidden')return false}return true};
  let fails=[],checked=0;const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
  while(n=walker.nextNode()){
    const txt=n.nodeValue.replace(/\s+/g,' ').trim();if(!txt||!/[A-Za-zÀ-ÖØ-öø-ÿ0-9]/.test(txt))continue;
    const el=n.parentElement;if(!el||['SCRIPT','STYLE','NOSCRIPT'].includes(el.tagName)||!visible(el))continue;
    let layers=[],manual=false,opacity=1;
    for(let e=el;e;e=e.parentElement){const s=getComputedStyle(e);opacity*=parseFloat(s.opacity);if(s.backgroundImage&&s.backgroundImage!=='none')manual=true;const bg=rgba(s.backgroundColor);if(bg[3]>0)layers.push(bg);if(bg[3]>=1)break}
    if(manual)continue;
    let base=rgba(getComputedStyle(document.body).backgroundColor);if(base[3]<1)base=[255,255,255,1];
    let bg=layers.length&&layers[layers.length-1][3]>=1?layers.pop():base;while(layers.length)bg=over(layers.pop(),bg);
    const s=getComputedStyle(el),fg0=rgba(s.color);fg0[3]*=opacity;const fg=over(fg0,bg);
    const size=parseFloat(s.fontSize),large=size>=24||(size>=18.66&&parseInt(s.fontWeight)>=700),min=large?3:4.5,r=ratio(fg,bg);checked++;
    if(r<min)fails.push(`${el.tagName}.${String(el.className).split(' ')[0]} "${txt.slice(0,28)}" ${r.toFixed(2)}:1`);
  }
  return {checked,fails:[...new Set(fails)]};
}
"""

def open_page(browser, name, lang='pt', theme='light', width=1280, touch=False, reduced=False):
    ctx=browser.new_context(viewport={'width':width,'height':850},color_scheme=theme,has_touch=touch,is_mobile=touch,
        reduced_motion='reduce' if reduced else 'no-preference')
    ctx.add_init_script(f"try{{localStorage.setItem('lang','{lang}');localStorage.setItem('theme','{theme}')}}catch(e){{}}")
    pg=ctx.new_page();logs=[]
    pg.on('console',lambda m:logs.append(f'{m.type}: {m.text}') if (m.type=='error' and 'Failed to load resource' not in m.text) or (m.type=='warning' and '[i18n] tradução ausente' in m.text) else None)
    pg.on('pageerror',lambda e:logs.append(f'pageerror: {e}'))
    pg.on('response',lambda r:logs.append(f'HTTP {r.status} {r.url}') if r.status>=400 else None)
    pg.route(EXT,lambda r:r.abort())
    pg.goto(BASE+name);pg.wait_for_timeout(450)
    return ctx,pg,logs

def scroll_all(pg):
    height=pg.evaluate('document.body.scrollHeight')
    for y in range(0,height,600):
        pg.evaluate(f"scrollTo({{top:{y},behavior:'instant'}})")
        pg.wait_for_timeout(35)
    pg.wait_for_timeout(250)
    pg.evaluate("scrollTo({top:0,behavior:'instant'})")

with sync_playwright() as p:
    browser=p.chromium.launch()

    print('1) Home e Doação: idiomas, temas, conteúdo e imagens')
    pending_materials = {
        'projeto-fake-fraud.html': 'https://www.figma.com/board/mKpRSZ2xU5ftCl232eixBq/Fake-Fraud?node-id=0-1&t=ebQM2HGOQTgUalH5-0',
        'projeto-ecoviva.html': 'https://linktr.ee/contatoecoviva',
    }
    for page in ('index.html','doacao-de-alimentos.html','realeza-indiana.html',*pending_materials,'projeto-so-nois.html'):
        for lang in ('pt','en','es'):
            for theme in ('light','dark'):
                tag=f'{page} · {lang} · {theme}'
                ctx,pg,logs=open_page(browser,page,lang,theme)
                check(not logs,f'[{tag}] erros: {logs[:3]}')
                check(pg.evaluate('document.documentElement.lang')==LANG_ATTR[lang],f'[{tag}] lang')
                check(pg.evaluate('document.documentElement.dataset.theme')==theme,f'[{tag}] theme')
                check(pg.evaluate('window.__i18nMissing.length')==0,f'[{tag}] chaves ausentes: {pg.evaluate("window.__i18nMissing")}')
                check(pg.evaluate("document.querySelectorAll('h1').length")==1,f'[{tag}] quantidade de h1')
                if page=='index.html':
                    h1=pg.locator('h1').inner_text().replace('\n',' ')
                    check(h1.strip()==H1_START[lang],f'[{tag}] H1: {h1!r}')
                    check(pg.locator('.desktop-kicker').inner_text()=='KJ / PORTFOLIO' if lang=='en' else pg.locator('.desktop-kicker').inner_text()=='KJ / PORTAFOLIO' if lang=='es' else pg.locator('.desktop-kicker').inner_text()=='KJ / PORTFÓLIO',f'[{tag}] identificação da Hero')
                    check(pg.locator('.desktop-intro').count()==1,f'[{tag}] apresentação da Hero ausente')
                    check(pg.locator('#projetos > .wrap > .projects__list > .project').count()==4,f'[{tag}] esperado 4 projetos principais')
                    check(pg.locator('.projects__secondary .project').count()==1,f'[{tag}] Doação de alimentos deve estar em Outros projetos')
                    project_titles=pg.locator('#projetos > .wrap > .projects__list .project__title').all_inner_texts()
                    check(project_titles==['Fake Fraud','EcoViva','SN','Realeza Indiana'],f'[{tag}] ordem de projetos incorreta: {project_titles}')
                    check(pg.locator('#projetos .project__cta').count()==5,f'[{tag}] esperado um CTA por projeto')
                    project_hrefs=pg.locator('#projetos .project__cta').evaluate_all("els=>els.map(e=>e.getAttribute('href'))")
                    check(project_hrefs==['./projeto-fake-fraud.html','./projeto-ecoviva.html','./projeto-so-nois.html','./realeza-indiana.html','./doacao-de-alimentos.html'],f'[{tag}] cada projeto deve abrir sua própria página temporária: {project_hrefs}')
                    check(not re.search(r'ver projeto completo',pg.locator('#projetos').inner_text(),re.I),f'[{tag}] CTA duplicado de projeto completo ainda aparece')
                    check(pg.locator('#projetos .project__title a, #projetos .project__figure a').count()==0,f'[{tag}] título ou imagem do projeto não deve ser link')
                    check(all(p.locator('a').count()==1 for p in pg.locator('#projetos .project').all()),f'[{tag}] somente o CTA deve ser clicável em cada card')
                    check(pg.locator('.projects__secondary').get_by_text('OUTROS PROJETOS',exact=True).count()==1 if lang=='pt' else pg.locator('.projects__secondary').count()==1,f'[{tag}] seção de projetos secundários ausente')
                    check(pg.get_by_text('Pet Lar', exact=True).count()==0,f'[{tag}] Pet Lar não deve aparecer')
                    check(pg.locator('.desktop-app').count()==4,f'[{tag}] atalhos de projetos incompletos')
                    check(pg.locator('.now-widget').count()==1,f'[{tag}] widget Now ausente')
                    check(pg.locator('.lofi-player').count()==1,f'[{tag}] mini player ausente')
                    check(pg.locator('[data-lofi-audio]').evaluate('(a)=>a.paused'),f'[{tag}] player iniciou sem interação')
                    check(pg.locator('[data-player-progress]').count()==1,f'[{tag}] controle de progresso da faixa ausente')
                    check(pg.locator('[data-reading-progress]').count()==1,f'[{tag}] barra de leitura ausente')
                    check(pg.locator('.sandbox__board').count()==1,f'[{tag}] Sandbox ausente')
                    check(pg.locator('.colophon').count()==1,f'[{tag}] Colophon ausente')
                    other_title={'pt':'Doação de alimentos','en':'Food donation','es':'Donación de alimentos'}[lang]
                    check(pg.locator('.projects__secondary .project__title').inner_text().casefold()==other_title.casefold(),f'[{tag}] título do projeto secundário não acompanha idioma')
                    filters = pg.locator('[data-project-filter]')
                    check(filters.count()==3,f'[{tag}] filtros de projeto incompletos')
                    check(pg.locator('.draggable-sticker').count()==5,f'[{tag}] esperado 5 stickers arrastáveis')
                    check(pg.locator('.sticker--principle').count()==3,f'[{tag}] princípios dos stickers ausentes')
                    placements=pg.locator('.sticker-layer--hero .sticker--principle').evaluate_all("els=>els.map(e=>{const s=getComputedStyle(e);return [s.top,s.left,s.right].join('|')})")
                    check(len(set(placements))==3,f'[{tag}] stickers de princípio estão sobrepostos')
                    coffee=pg.locator('.footer__closing').inner_text().lower()
                    coffee_word={'pt':'café','en':'coffee','es':'café'}[lang]
                    check(coffee_word in coffee,f'[{tag}] frase de encerramento não acompanha idioma')
                    check('café' not in pg.locator('.desktop-hero').inner_text().lower() and 'coffee' not in pg.locator('.desktop-hero').inner_text().lower(),f'[{tag}] frase do café aparece antes do rodapé')
                    visible_logo='.brand__logo--dark' if theme=='dark' else '.brand__logo--light'
                    hidden_logo='.brand__logo--light' if theme=='dark' else '.brand__logo--dark'
                    check(pg.locator(visible_logo).is_visible(),f'[{tag}] logo correta para tema ausente')
                    check(not pg.locator(hidden_logo).is_visible(),f'[{tag}] logo do tema inativo visível')
                if page=='realeza-indiana.html':
                    title={'pt':'ESTA PÁGINA AINDA ESTÁ TOMANDO FORMA.','en':'THIS PAGE IS STILL TAKING SHAPE.','es':'ESTA PÁGINA AÚN ESTÁ TOMANDO FORMA.'}[lang]
                    check(pg.locator('.case__title').inner_text()==title,f'[{tag}] título temporário do Realeza não abriu')
                    check(pg.locator('.project-pending__material').count()==0,f'[{tag}] botão sem material disponível foi renderizado')
                    check(pg.locator('.project-pending__back').get_attribute('href')=='./index.html',f'[{tag}] botão de retorno ao portfólio incorreto')
                if page=='doacao-de-alimentos.html':
                    title={'pt':'ESTA PÁGINA AINDA ESTÁ TOMANDO FORMA.','en':'THIS PAGE IS STILL TAKING SHAPE.','es':'ESTA PÁGINA AÚN ESTÁ TOMANDO FORMA.'}[lang]
                    check(pg.locator('.case__title').inner_text()==title,f'[{tag}] título temporário da Doação não abriu')
                    check(pg.locator('.project-pending__material').count()==0,f'[{tag}] botão sem material disponível foi renderizado')
                    check(pg.locator('.project-pending__back').get_attribute('href')=='./index.html',f'[{tag}] botão de retorno ao portfólio incorreto')
                if page in pending_materials:
                    title={'pt':'ESTA PÁGINA AINDA ESTÁ TOMANDO FORMA.','en':'THIS PAGE IS STILL TAKING SHAPE.','es':'ESTA PÁGINA AÚN ESTÁ TOMANDO FORMA.'}[lang]
                    check(pg.locator('.case__title').inner_text()==title,f'[{tag}] título temporário não abriu')
                    check(pg.locator('.project-pending__material').get_attribute('href')==pending_materials[page],f'[{tag}] link de material incorreto')
                    check(pg.locator('.project-pending__back').get_attribute('href')=='./index.html',f'[{tag}] botão de retorno ao portfólio incorreto')
                if page=='projeto-so-nois.html':
                    title={'pt':'ESTA PÁGINA AINDA ESTÁ TOMANDO FORMA.','en':'THIS PAGE IS STILL TAKING SHAPE.','es':'ESTA PÁGINA AÚN ESTÁ TOMANDO FORMA.'}[lang]
                    check(pg.locator('.case__title').inner_text()==title,f'[{tag}] título temporário do SN não abriu')
                    check(pg.locator('.project-pending__material').count()==0,f'[{tag}] botão sem material disponível foi renderizado para SN')
                    check(pg.locator('.project-pending__back').get_attribute('href')=='./index.html',f'[{tag}] botão de retorno do SN incorreto')
                if page=='index.html':
                    signoff=pg.locator('.footer__signoff span').evaluate_all("els=>els.map(e=>e.getBoundingClientRect().x)")
                    check(len(signoff)==2 and abs(signoff[0]-signoff[1])<1,f'[{tag}] assinatura não está alinhada com a despedida: {signoff}')
                    check(float(pg.locator('.lang').evaluate("e=>getComputedStyle(e).borderRadius").replace('px',''))>=3,f'[{tag}] seletor de idioma sem cantos arredondados')
                    check(float(pg.locator('[data-theme-toggle]').evaluate("e=>getComputedStyle(e).borderRadius").replace('px',''))>=3,f'[{tag}] controle de tema sem cantos arredondados')
                    milestone=pg.locator('.scrap__milestone')
                    check(milestone.count()==1 and milestone.locator('img').get_attribute('src').endswith('transformese.jpg'),f'[{tag}] imagem do marco Transforme-se ausente')
                    check('ONDE TUDO COMEÇOU.' in milestone.inner_text() if lang=='pt' else milestone.count()==1,f'[{tag}] título editorial do registro ausente')
                    check('RABISCO' not in pg.locator('#alem-das-telas').inner_text().upper(),f'[{tag}] espaço reservado Rabisco ainda aparece')
                scroll_all(pg)
                dash=pg.evaluate(r"/[—–]/.test(document.body.innerText)")
                check(not dash,f'[{tag}] travessão ou meia-risca no texto visível')
                broken=pg.evaluate("[...document.images].filter(i=>!i.complete||i.naturalWidth===0).map(i=>i.getAttribute('src'))")
                check(not broken,f'[{tag}] imagens quebradas: {broken[:3]}')
                noalt=pg.evaluate("[...document.images].filter(i=>!i.hasAttribute('alt')).length")
                check(noalt==0,f'[{tag}] imagens sem alt: {noalt}')
                bad=pg.evaluate(r"/[✳✦★✶✨]/.test(document.body.innerText)")
                check(not bad,f'[{tag}] símbolo decorativo antigo no texto')
                contrast=pg.evaluate(JS_CONTRAST)
                check(not contrast['fails'],f'[{tag}] contraste: {contrast["fails"][:3]}')
                ctx.close()

    print('2) Layout responsivo')
    for width in (320,390,768,1280):
        ctx,pg,logs=open_page(browser,'index.html','pt','light',width)
        scroll_all(pg)
        overflow=pg.evaluate('document.documentElement.scrollWidth-document.documentElement.clientWidth')
        check(overflow<=1,f'overflow horizontal em {width}px: {overflow}px')
        ctx.close()

    print('3) Scroll reveal, retorno ao topo e efeito de rodapé')
    ctx,pg,logs=open_page(browser,'index.html','pt','light')
    first_project=pg.locator('#projetos > .wrap > .projects__list > .project').first
    first_project.scroll_into_view_if_needed()
    pg.wait_for_function("document.querySelector('#projetos > .wrap > .projects__list > .project').classList.contains('is-revealed')",timeout=2500)
    check('is-revealed' in first_project.get_attribute('class'),'reveal não foi acionado ao rolar')
    image=first_project.locator('.project__figure img')
    image_scale_before=image.evaluate("e=>new DOMMatrix(getComputedStyle(e).transform).a")
    image.hover()
    pg.wait_for_timeout(550)
    image_scale=image.evaluate("e=>new DOMMatrix(getComputedStyle(e).transform).a")
    check(image_scale>image_scale_before+0.001,'imagem do projeto não recebeu zoom sutil no hover')
    card_transform=first_project.evaluate("e=>getComputedStyle(e).transform")
    check(card_transform=='none' or card_transform=='matrix(1, 0, 0, 1, 0, 0)','hover movimentou todo o card')
    pg.evaluate("window.scrollTo({top:0,behavior:'instant'})")
    reset=pg.locator('[data-sticker-reset]').first
    sticker=pg.locator('.sticker-layer--hero .draggable-sticker').first
    box=sticker.bounding_box()
    pg.mouse.move(box['x']+box['width']/2,box['y']+box['height']/2)
    pg.mouse.down()
    pg.mouse.move(box['x']+box['width']/2+35,box['y']+box['height']/2+20,steps=5)
    pg.mouse.up()
    dragged=sticker.evaluate("e=>e.style.getPropertyValue('--drag-x')")
    check(dragged not in ('','0px'),'sticker não pode ser arrastado com mouse')
    reset.scroll_into_view_if_needed()
    reset.click()
    check(sticker.evaluate("e=>e.style.getPropertyValue('--drag-x')")=='0px','botão de organizar stickers não restaurou a posição')
    pg.evaluate("window.scrollTo({top:1800,behavior:'instant'})");pg.wait_for_timeout(150)
    top=pg.locator('[data-back-to-top]')
    check(top.is_visible(),'botão voltar ao topo não apareceu após rolar')
    top.click(force=True)
    pg.wait_for_function('window.scrollY<2',timeout=4000)
    check(pg.evaluate('window.scrollY<1500'),'retorno ao topo não começou suavemente')
    pg.locator('.site-footer').scroll_into_view_if_needed()
    footer=pg.locator('.site-footer').bounding_box()
    pg.mouse.move(footer['x']+footer['width']/2,footer['y']+footer['height']/2)
    pg.wait_for_timeout(250)
    check('is-visible' in pg.locator('.footer__glow').get_attribute('class'),'luz do rodapé não acompanhou o cursor')
    check(not logs,f'erros nas interações: {logs[:3]}')
    ctx.close()

    ctx,pg,logs=open_page(browser,'index.html','pt','light',reduced=True)
    pg.evaluate("window.scrollTo({top:1800,behavior:'instant'})");pg.wait_for_timeout(150)
    check(pg.locator('[data-back-to-top]').is_visible(),'movimento reduzido escondeu o botão voltar ao topo')
    check(pg.evaluate("document.querySelectorAll('.reveal-ready:not(.is-revealed)').length")==0,'conteúdo ficou oculto com movimento reduzido')
    ctx.close()

    print('4) Navegação mobile e foco')
    ctx,pg,logs=open_page(browser,'index.html','pt','light',390,touch=True)
    menu=pg.locator('[data-menu-toggle]')
    check(menu.count()==1,'botão de menu ausente no mobile')
    check(menu.get_attribute('aria-expanded')=='false','menu deve iniciar fechado')
    menu.tap();pg.wait_for_timeout(300)
    check(menu.get_attribute('aria-expanded')=='true','menu não abriu por toque')
    pg.keyboard.press('Escape');pg.wait_for_timeout(250)
    check(menu.get_attribute('aria-expanded')=='false','Esc não fechou o menu')
    check(pg.locator('.brand__logo--light').count()==1 and pg.locator('.brand__logo--dark').count()==1,'logo oficial ausente no cabeçalho')
    check(pg.locator('.draggable-sticker').first.evaluate("e=>getComputedStyle(e).touchAction")=='none','stickers não aceitam arraste touch')
    pg.locator('a[href="#projetos"]').first.focus()
    outline=pg.evaluate("parseFloat(getComputedStyle(document.activeElement).outlineWidth)")
    check(outline>=3,'foco não está visível')
    check(not logs,f'erros no mobile: {logs[:3]}')
    ctx.close()

    print('5) Player, Now, Sandbox, cópia e progresso')
    ctx,pg,logs=open_page(browser,'index.html','pt','light')
    ctx.grant_permissions(['clipboard-read','clipboard-write'], origin=BASE)
    track_before=pg.locator('[data-player-track]').inner_text()
    check(track_before=='LO-FI / FOCUS','perfil inicial do player não foi configurado')
    check(pg.locator('[data-player-position]').inner_text()=='01 / 03','faixa fornecida não está em 01 / 03')
    check('zephiramusic-lo-fi-581502.mp3' in pg.locator('[data-lofi-audio]').evaluate('e=>e.currentSrc'),'arquivo fornecido não está carregado')
    check(not pg.locator('[data-player-toggle]').is_disabled(),'a faixa fornecida deve estar disponível')
    check(pg.locator('[data-lofi-audio]').evaluate('e=>e.paused'),'o player não deve iniciar automaticamente')
    check(pg.locator('[data-player-progress]').is_disabled(),'progresso deve aguardar uma faixa real')
    check(not pg.locator('[data-player-volume]').is_disabled(),'volume deve ficar disponível para a faixa real')
    player_layout=pg.locator('.lofi-player').evaluate("""root=>{
        const box=root.getBoundingClientRect();
        const info=root.querySelector('.lofi-player__info').getBoundingClientRect();
        const controls=root.querySelector('.lofi-player__controls').getBoundingClientRect();
        const children=['.lofi-player__info','.lofi-player__controls','.lofi-player__volume','.lofi-player__progress'];
        const within=children.every(selector=>{
            const r=root.querySelector(selector).getBoundingClientRect();
            return r.left>=box.left-1&&r.right<=box.right+1&&r.top>=box.top-1&&r.bottom<=box.bottom+1;
        });
        const overlap=!(info.right<=controls.left||info.left>=controls.right||info.bottom<=controls.top||info.top>=controls.bottom);
        return within&&!overlap;
    }""")
    check(player_layout,'controles do player se sobrepõem ou saem do card')
    pg.locator('[data-player-next]').click();pg.wait_for_timeout(250)
    check(pg.locator('[data-player-track]').inner_text()=='Luz da janela · loop original','botão próxima faixa não trocou o perfil')
    check(not pg.locator('[data-player-toggle]').is_disabled(),'segunda faixa local deve ficar disponível')
    check(not pg.locator('[data-player-volume]').is_disabled(),'volume deve ficar disponível na segunda faixa')
    check(pg.locator('[data-player-position]').inner_text()=='02 / 03','indicador da faixa atual não avançou')
    pg.locator('[data-player-prev]').click()
    check(pg.locator('[data-player-track]').inner_text()==track_before,'botão faixa anterior não voltou ao perfil inicial')
    check(pg.locator('[data-player-position]').inner_text()=='01 / 03','indicador da faixa atual não retrocedeu')
    check(not pg.locator('[data-player-toggle]').is_disabled(),'faixa real não voltou a ficar disponível')
    check('pausado' in pg.locator('[data-player-status]').inner_text(),'status não foi atualizado ao voltar para a faixa disponível')
    pg.locator('[data-player-toggle]').click()
    pg.wait_for_function("document.querySelector('.lofi-player').classList.contains('is-playing')",timeout=5000)
    pg.locator('[data-player-toggle]').click()
    pg.wait_for_function("!document.querySelector('.lofi-player').classList.contains('is-playing')",timeout=3000)
    check('pausado' in pg.locator('[data-player-status]').inner_text(),'pausa não foi anunciada')
    pg.locator('[data-player-next]').click();pg.locator('[data-player-next]').click()
    check(pg.locator('[data-player-position]').inner_text()=='03 / 03','playlist não avançou até a terceira faixa')
    pg.locator('[data-player-next]').click()
    check(pg.locator('[data-player-position]').inner_text()=='01 / 03','playlist não voltou à primeira faixa')
    pg.click('[data-sandbox-toggle]')
    check(pg.locator('[data-sandbox-toggle]').get_attribute('aria-pressed')=='true','Sandbox não alternou estado')
    check('Estado ativado' in pg.locator('[data-sandbox-state]').inner_text(),'Sandbox não anunciou o novo estado')
    pg.click('[data-copy-email]')
    pg.wait_for_function("document.querySelector('[data-copy-status]').classList.contains('is-visible')",timeout=3000)
    check('Copiado' in pg.locator('[data-copy-status]').inner_text(),'feedback de cópia não apareceu')
    pg.evaluate("window.scrollTo({top:document.body.scrollHeight,behavior:'instant'})");pg.wait_for_timeout(200)
    progress=pg.locator('[data-reading-progress]').evaluate("e=>new DOMMatrix(getComputedStyle(e).transform).a")
    check(progress>.95,'progresso de leitura não chegou ao fim após scroll')
    pg.click('[data-lang="en"]')
    check(pg.locator('[data-player-track]').inner_text()=='LO-FI / FOCUS','perfil da faixa não acompanhou idioma EN')
    check('paused' in pg.locator('[data-player-status]').inner_text().lower(),'status de áudio não acompanhou idioma EN')
    check('Between UX studies' in pg.locator('[data-now-message]').inner_text(),'widget Now não acompanhou idioma EN')
    check(not logs,f'erros durante os widgets: {logs[:3]}')
    ctx.close()

    print('6) Filtros, idioma e tema')
    ctx,pg,logs=open_page(browser,'index.html','pt','light')
    pg.click('[data-project-filter="design"]')
    check(pg.locator('.project:visible').count()==3,'filtro UX e interface deve mostrar 3 projetos')
    pg.click('[data-project-filter="initiatives"]')
    check(pg.locator('.project:visible').count()==2,'filtro iniciativas deve mostrar 2 projetos')
    pg.click('[data-project-filter="all"]')
    check(pg.locator('.project:visible').count()==5,'filtro Tudo deve mostrar 5 projetos')
    pg.click('[data-lang="en"]')
    check(pg.evaluate('document.documentElement.lang')=='en','troca PT → EN não atualizou lang')
    check('Projects' in pg.locator('nav').inner_text(),'navegação não mudou para EN')
    pg.click('[data-lang="es"]')
    check(pg.evaluate('document.documentElement.lang')=='es','troca EN → ES não atualizou lang')
    pg.click('[data-theme-toggle]')
    check(pg.evaluate('document.documentElement.dataset.theme')=='dark','toggle do tema não ativou dark mode')
    check(pg.locator('[data-theme-toggle]').get_attribute('aria-pressed')=='true','estado acessível do tema não atualizou')
    ctx.close()

    print('7) Links e páginas de estudo')
    ctx,pg,logs=open_page(browser,'index.html')
    hrefs=pg.eval_on_selector_all('a[href]','els=>els.map(a=>a.getAttribute("href"))')
    for href in sorted(set(hrefs)):
        if not href: continue
        if href.startswith('#'):
            check(pg.evaluate("!!document.getElementById(arguments[0])",href[1:]),f'âncora sem destino: {href}')
        elif href.startswith(('http','mailto:')): continue
        else:
            url=BASE+href.replace('./','').lstrip('/')
            response=pg.request.get(url)
            check(response.status==200,f'link local quebrado ({response.status}): {href}')
    ctx.close()
    for page in ('casos/fake-fraud.html','casos/ecoviva.html','casos/sn.html'):
        ctx,pg,logs=open_page(browser,page)
        check(not logs,f'[{page}] erros: {logs[:3]}')
        check(pg.locator('.sh-logo-light').count()==1 and pg.locator('.sh-logo-dark').count()==1,f'[{page}] logo oficial ausente')
        check(pg.locator('.sh-logo-light').is_visible(),f'[{page}] logo para o tema claro ausente')
        check(pg.locator('.case-tldr').count()==1,f'[{page}] resumo TL;DR ausente')
        tldr=pg.locator('.case-tldr').inner_text()
        check('Meu papel' in tldr or 'My role' in tldr or 'Mi papel' in tldr,f'[{page}] TL;DR sem campo de papel')
        check(not re.search(r'7 fluxos|7 flows|7 flujos',tldr,re.I),f'[{page}] TL;DR repete número de fluxos não confirmado')
        check(not re.search(r'[—–]',pg.locator('body').inner_text()),f'[{page}] travessão ou meia-risca no texto visível')
        pg.locator('[data-lang="en"]').click()
        check(pg.evaluate('document.documentElement.lang')=='en',f'[{page}] idioma EN não foi aplicado')
        check(not re.search(r'[—–]',pg.locator('body').inner_text()),f'[{page}] texto EN contém travessão')
        pg.locator('[data-lang="es"]').click()
        check(pg.evaluate('document.documentElement.lang')=='es',f'[{page}] idioma ES não foi aplicado')
        check(not re.search(r'[—–]',pg.locator('body').inner_text()),f'[{page}] texto ES contém travessão')
        pg.locator('[data-sh-theme]').click()
        check(pg.locator('.sh-logo-dark').is_visible(),f'[{page}] logo não alternou para o tema escuro')
        check(not logs,f'[{page}] erros ou traduções ausentes: {logs[:3]}')
        ctx.close()

    browser.close()
srv.shutdown()
print(f'\\n{passed} verificações passaram, {len(fails)} falharam')
if fails:
    for f in fails: print(' -',f)
    sys.exit(1)
print('✔ Testes E2E concluídos.')
