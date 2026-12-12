/* =========================================================
   EFFECTS.JS: interações e efeitos de rolagem
   Carregue com defer, depois de shared.js:
   <script src="./src/effects.js" defer></script>

   Tudo é aditivo e protegido:
   - não mexe no texto do site (não conflita com o i18n);
   - respeita prefers-reduced-motion e telas touch;
   - usa um único requestAnimationFrame, que só roda quando preciso.
========================================================= */
(function () {
    "use strict";

    var doc = document;
    var root = doc.documentElement;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    var page = (location.pathname.split("/").pop() || "index").replace(/\.html?$/i, "") || "index";
    root.setAttribute("data-fx-page", page);
    root.classList.add("fx");
    if (reduce) root.classList.add("fx-reduce");

    /* ---------- utilitários ---------- */
    function qsa(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }
    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
    function lerp(a, b, t) { return a + (b - a) * t; }
    function ease(t) { return 1 - Math.pow(1 - t, 3); }

    /* garante o CSS mesmo se o <link> não foi adicionado */
    (function ensureCss() {
        if (doc.querySelector('link[href*="effects.css"]')) return;
        var s = doc.currentScript;
        if (!s || !s.src) return;
        var link = doc.createElement("link");
        link.rel = "stylesheet";
        link.href = new URL("../css/effects.css", s.src).href;
        doc.head.appendChild(link);
    })();

    /* ---------------------------------------------------------
       TICKER: um único requestAnimationFrame para tudo
    --------------------------------------------------------- */
    var vw = window.innerWidth, vh = window.innerHeight;
    var scrollY = window.scrollY, lastY = scrollY, vel = 0, dir = 1;
    var scrollDirty = true;
    var raf = 0, lastT = 0;
    var onScroll = [];
    var onFrame = [];
    var mouse = { x: vw / 2, y: vh / 2, moved: false };

    function request() { if (!raf) raf = requestAnimationFrame(tick); }

    function tick(t) {
        raf = 0;
        var dt = Math.min(0.05, (t - (lastT || t)) / 1000);
        lastT = t;

        scrollY = window.scrollY;
        var dy = scrollY - lastY;
        if (dy !== 0) dir = dy > 0 ? 1 : -1;
        vel = lerp(vel, dy, 0.25);
        lastY = scrollY;

        if (scrollDirty) {
            scrollDirty = false;
            for (var i = 0; i < onScroll.length; i++) onScroll[i](scrollY, vh);
        }

        var keep = false;
        for (var j = 0; j < onFrame.length; j++) {
            if (onFrame[j](dt)) keep = true;
        }

        if (keep) request(); else lastT = 0;
    }

    window.addEventListener("scroll", function () { scrollDirty = true; request(); }, { passive: true });
    window.addEventListener("resize", function () {
        vw = window.innerWidth; vh = window.innerHeight;
        scrollDirty = true; request();
    });
    doc.addEventListener("pointermove", function (e) {
        if (e.pointerType && e.pointerType !== "mouse") return;
        mouse.x = e.clientX; mouse.y = e.clientY; mouse.moved = true;
        request();
    }, { passive: true });

    /* ---------------------------------------------------------
       1. BARRA DE PROGRESSO (se a página já não tiver uma)
    --------------------------------------------------------- */
    (function progress() {
        if (doc.querySelector(".reading-progress")) return;

        var bar = doc.createElement("div");
        bar.className = "fx-progress";
        bar.setAttribute("aria-hidden", "true");
        bar.innerHTML = "<span></span>";
        doc.body.appendChild(bar);

        var fill = bar.firstChild;

        onScroll.push(function (y) {
            var max = root.scrollHeight - vh;
            fill.style.transform = "scaleX(" + (max > 0 ? clamp(y / max, 0, 1) : 0) + ")";
        });
    })();

    /* ---------------------------------------------------------
       2. CONTADORES (números sobem até o valor final)
    --------------------------------------------------------- */
    (function counters() {
        if (reduce || !("IntersectionObserver" in window)) return;

        var els = qsa("[data-count], .research-card strong");
        if (!els.length) return;

        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                io.unobserve(entry.target);
                run(entry.target);
            });
        }, { threshold: 0.6 });

        els.forEach(function (el) {
            var text = el.textContent.trim();
            if (!/\d/.test(text) || text.length > 12) return;
            el.setAttribute("data-i18n-skip", "");   // números não precisam de tradução
            el.__fxText = text;
            el.textContent = text.replace(/\d+/g, "0");
            io.observe(el);
        });

        function run(el) {
            var parts = el.__fxText.split(/(\d+)/);
            var start = null, dur = 1400;

            function step(now) {
                if (start === null) start = now;
                var p = clamp((now - start) / dur, 0, 1), e = ease(p);

                el.textContent = parts.map(function (part, i) {
                    return i % 2 ? String(Math.round(parseInt(part, 10) * e)) : part;
                }).join("");

                if (p < 1) requestAnimationFrame(step);
                else el.textContent = el.__fxText;
            }
            requestAnimationFrame(step);
        }
    })();

    /* o restante são efeitos de movimento */
    if (reduce) return;

    /* ---------------------------------------------------------
       3. ENTRADA DO HERO: define a ordem dos elementos
    --------------------------------------------------------- */
    qsa(".hero-left, .hero-content, .hero:not(#home)").forEach(function (group) {
        Array.prototype.forEach.call(group.children, function (child, i) {
            child.style.setProperty("--fx-i", i);
        });
    });

    /* ---------------------------------------------------------
       4. REVELAR ITENS AO ROLAR (com escalonamento)
    --------------------------------------------------------- */
    (function reveal() {
        if (!("IntersectionObserver" in window)) return;
        if (doc.body.classList.contains("ecoviva-page")) return; // a EcoViva já anima os próprios itens
        if (doc.body.classList.contains("sn-page")) return; // SN revela seções inteiras

        var SEL = [
            ".project-card", ".skill-card", ".about-values li", ".about-image", ".other-work li",
            ".research-card", ".learning-card", ".insight", ".comparison-box", ".feature-list li",
            ".screen-card", ".flow-step", ".structure-row", ".journey-item", ".learning-item",
            ".next-column", ".context-column", ".data-item", ".limitation",
            ".sh-footer-brand", ".sh-footer-col"
        ].join(",");

        var items = qsa(SEL).filter(function (el) { return !el.classList.contains("reveal"); });
        var counts = new Map();

        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                var el = entry.target;
                io.unobserve(el);
                el.classList.add("fx-in");

                // depois da animação, devolve o elemento ao CSS original (hover, etc.)
                var wait = 900 + (parseInt(el.style.getPropertyValue("--fx-d"), 10) || 0);
                setTimeout(function () {
                    el.classList.remove("fx-item", "fx-in");
                    el.style.removeProperty("--fx-d");
                }, wait);
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

        items.forEach(function (el) {
            var parent = el.parentElement;
            var n = counts.get(parent) || 0;
            counts.set(parent, n + 1);
            el.style.setProperty("--fx-d", Math.min(n, 5) * 90 + "ms");
            el.classList.add("fx-item");
            io.observe(el);
        });
    })();

    /* ---------------------------------------------------------
       5. PARALLAX DE ROLAGEM NO TOPO DA PÁGINA
    --------------------------------------------------------- */
    (function heroScroll() {
        var groups = [];

        var homeLeft = doc.querySelector(".hero-left");
        var homeRight = doc.querySelector(".hero-right");
        if (homeLeft) groups.push({ el: homeLeft, f: 0.16, fade: true });
        if (homeRight) groups.push({ el: homeRight, f: 0.07, fade: false });

        var eco = doc.querySelector(".hero-content");
        if (eco) groups.push({ el: eco, f: 0.14, fade: true });

        var caseHero = doc.querySelector(".hero:not(#home)");
        if (caseHero) {
            Array.prototype.forEach.call(caseHero.children, function (child, i) {
                groups.push({ el: child, f: 0.05 + i * 0.035, fade: true });
            });
        }

        if (!groups.length) return;

        onScroll.push(function (y) {
            if (y > vh * 1.3) return;
            var fade = clamp(1 - y / (vh * 0.85), 0, 1);

            groups.forEach(function (g) {
                g.el.style.translate = "0 " + (y * g.f).toFixed(1) + "px";
                if (g.fade) g.el.style.opacity = fade.toFixed(3);
            });
        });
    })();

    /* ---------------------------------------------------------
       6. PARALLAX DE IMAGENS DENTRO DOS CARDS
    --------------------------------------------------------- */
    (function imageParallax() {
        var pairs = [];

        qsa(".project-image, .about-image").forEach(function (box) {
            var img = box.querySelector("img");
            if (!img) return;
            pairs.push({ box: box, img: img, scaled: false });
        });

        if (!pairs.length) return;

        onScroll.push(function () {
            pairs.forEach(function (p) {
                var r = p.box.getBoundingClientRect();
                if (r.bottom < -100 || r.top > vh + 100) return;

                var progress = clamp((r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2), -1, 1);
                var excess = p.img.offsetHeight - p.box.offsetHeight;
                var shift;

                if (excess > 8) {
                    shift = progress * (excess / 2) * 0.9;
                } else {
                    if (!p.scaled) { p.img.classList.add("fx-par-scale"); p.scaled = true; }
                    shift = progress * p.box.offsetHeight * 0.05;
                }

                p.img.style.translate = "0 " + (-shift).toFixed(1) + "px";
            });
        });
    })();

    /* ---------------------------------------------------------
       7. TEXTO QUE ACENDE CONFORME A ROLAGEM
    --------------------------------------------------------- */
    (function scrub() {
        var els = qsa("[data-fx-scrub], .about-content p:not(.about-meta), .overview-intro, .hero-description");
        if (!els.length || !("color" in doc.body.style)) return;
        if (!window.CSS || !CSS.supports("background-clip", "text")) return;

        els.forEach(function (el) { el.classList.add("fx-scrub"); });

        onScroll.push(function () {
            els.forEach(function (el) {
                var r = el.getBoundingClientRect();
                if (r.bottom < -200 || r.top > vh + 200) return;
                var p = clamp((vh * 0.88 - r.top) / (r.height + vh * 0.32), 0, 1);
                el.style.setProperty("--fx-p", p.toFixed(3));
            });
        });
    })();

    /* ---------------------------------------------------------
       9. TRANSIÇÃO ENTRE PÁGINAS
    --------------------------------------------------------- */
    (function transitions() {
        var curtain = doc.createElement("div");
        curtain.className = "fx-curtain";
        curtain.setAttribute("aria-hidden", "true");
        doc.body.appendChild(curtain);

        doc.addEventListener("click", function (e) {
            if (e.defaultPrevented || e.button !== 0) return;
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

            var a = e.target.closest && e.target.closest("a[href]");
            if (!a) return;
            if (a.target && a.target !== "_self") return;
            if (a.hasAttribute("download")) return;

            var href = a.getAttribute("href");
            if (!href || href.charAt(0) === "#" || /^(mailto:|tel:|javascript:)/i.test(href)) return;
            if (a.origin !== location.origin) return;
            if (a.pathname === location.pathname && a.search === location.search) return; // âncora na mesma página
            if (/\.(pdf|zip|png|jpe?g|webp|svg)$/i.test(a.pathname)) return;

            e.preventDefault();
            root.classList.add("fx-leaving");
            setTimeout(function () { location.href = a.href; }, 520);
        });

        window.addEventListener("pageshow", function (e) {
            if (e.persisted) root.classList.remove("fx-leaving");
        });
    })();

    /* ---------------------------------------------------------
       10. EFEITOS DE MOUSE (só dispositivos com mouse)
    --------------------------------------------------------- */
    scrollDirty = true;
    request();

    if (!fine) return;

    /* 10.1 brilho nos cards */
    (function cards() {
        var GLOW = ".project-card, .skill-card, .research-card, .learning-card, .insight, .comparison-box, .eco-card, .challenge-card, .eco30-card, .version-card";

        qsa(GLOW).forEach(function (card) {
            if (getComputedStyle(card).position === "static") card.style.position = "relative";

            var glow = doc.createElement("span");
            glow.className = "fx-glow";
            glow.setAttribute("aria-hidden", "true");
            card.appendChild(glow);
            card.classList.add("fx-has-glow");

            card.addEventListener("mousemove", function (e) {
                var r = card.getBoundingClientRect();
                card.style.setProperty("--mx", (e.clientX - r.left) + "px");
                card.style.setProperty("--my", (e.clientY - r.top) + "px");
            });
        });
    })();

    /* 10.2 botões magnéticos */
    (function magnetic() {
        var SEL = ".btn-primary, .btn-secondary, .contact-button, .sh-top, .project-link, .hero-social a, .closing-link, .eco30-link, .back-link, .back-projects";
        var mags = qsa(SEL).map(function (el) { return { el: el, x: 0, y: 0, tx: 0, ty: 0 }; });
        if (!mags.length) return;

        onFrame.push(function () {
            var busy = false;

            mags.forEach(function (m) {
                if (mouse.moved) {
                    var r = m.el.getBoundingClientRect();
                    var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
                    var dx = mouse.x - cx, dy = mouse.y - cy;
                    var reach = Math.max(r.width, r.height) / 2 + 55;
                    var near = Math.abs(dx) < r.width / 2 + 55 && Math.abs(dy) < r.height / 2 + 55 && Math.hypot(dx, dy) < reach + 20;

                    m.tx = near ? dx * 0.3 : 0;
                    m.ty = near ? dy * 0.4 : 0;
                }

                m.x = lerp(m.x, m.tx, 0.18);
                m.y = lerp(m.y, m.ty, 0.18);

                var moving = Math.abs(m.x - m.tx) > 0.05 || Math.abs(m.y - m.ty) > 0.05;
                if (moving) {
                    busy = true;
                    m.el.style.translate = m.x.toFixed(2) + "px " + m.y.toFixed(2) + "px";
                } else if (m.tx === 0 && m.ty === 0 && m.el.style.translate) {
                    m.el.style.translate = "";
                }
            });

            mouse.moved = false;
            return busy;
        });
    })();

    /* 10.3 profundidade no hero da home (mouse) */
    (function heroDepth() {
        var hero = doc.querySelector("section#home");
        if (!hero) return;

        var layers = [];
        function add(sel, depth) {
            qsa(sel, hero).forEach(function (el, i) {
                layers.push({ el: el, d: Array.isArray(depth) ? depth[i % depth.length] : depth, x: 0, y: 0 });
            });
        }

        add(".floating-card", [26, -20, 16, -30]);
        add(".center-circle", 12);
        add(".orbit-1", -8);
        add(".orbit-2", 14);
        add(".orbit-3", -20);
        add(".gradient-glow", [38, -34]);

        if (!layers.length) return;

        var inside = false;
        hero.addEventListener("mouseenter", function () { inside = true; request(); });
        hero.addEventListener("mouseleave", function () { inside = false; request(); });

        onFrame.push(function () {
            var r = hero.getBoundingClientRect();
            var nx = inside ? clamp((mouse.x - (r.left + r.width / 2)) / (r.width / 2), -1, 1) : 0;
            var ny = inside ? clamp((mouse.y - (r.top + r.height / 2)) / (r.height / 2), -1, 1) : 0;
            var busy = false;

            layers.forEach(function (l) {
                var tx = nx * l.d, ty = ny * l.d;
                l.x = lerp(l.x, tx, 0.08);
                l.y = lerp(l.y, ty, 0.08);

                if (Math.abs(l.x - tx) > 0.05 || Math.abs(l.y - ty) > 0.05) {
                    busy = true;
                    l.el.style.translate = l.x.toFixed(2) + "px " + l.y.toFixed(2) + "px";
                }
            });
            return busy;
        });
    })();

    scrollDirty = true;
    request();
})();