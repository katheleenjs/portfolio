/* =========================================================
   SHARED.JS: tema, idioma, menu, footer
   Carregado em todas as páginas, depois de i18n.js
========================================================= */
(function () {
    "use strict";

    var root = document.documentElement;
    var LANGS = ["pt", "en", "es"];
    var HTML_LANG = { pt: "pt-BR", en: "en", es: "es" };

    function read(key) {
        try { return localStorage.getItem(key); } catch (e) { return null; }
    }
    function write(key, value) {
        try { localStorage.setItem(key, value); } catch (e) { /* ignora */ }
    }

    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    /* ---------------------------------------------------------
       IDIOMA
       Dois mecanismos convivem durante a migração:

       1) CHAVES SEMÂNTICAS (preferencial): data-i18n="common.footer.top",
          data-i18n-attr="aria-label:common.footer.top;title:..."
          Dicionário: window.SITE_I18N_KEYS = { pt:{}, en:{}, es:{} }.
          Os três idiomas têm o mesmo peso (PT não é "texto-base").

       2) TEXTO-CHAVE (legado): o texto em português do HTML é a chave em
          window.SITE_I18N.{en,es}. Será migrado para (1) página a página.

       Nenhum dos dois cai em silêncio: toda tradução ausente é registrada
       em window.siteI18n.missing e avisada no console.
    --------------------------------------------------------- */
    var dict = window.SITE_I18N || { en: {}, es: {} };
    var keys = window.SITE_I18N_KEYS || { pt: {}, en: {}, es: {} };
    var lang = "pt";
    var missing = [];
    var missingSeen = {};

    var textOriginals = new WeakMap();
    var attrOriginals = new WeakMap();
    var ATTRS = ["alt", "aria-label", "title", "placeholder"];

    function norm(s) { return s.replace(/\s+/g, " ").trim(); }

    function isLinguistic(v) {
        return /[A-Za-zÀ-ÖØ-öø-ÿ]/.test(v) && !/^#[0-9a-f]{3,8}$/i.test(v);
    }

    function report(kind, value) {
        if (!isLinguistic(value)) return;
        var id = lang + "|" + kind + "|" + value;
        if (missingSeen[id]) return;
        missingSeen[id] = true;
        missing.push({ lang: lang, kind: kind, value: value });
        if (window.console && console.warn) {
            console.warn("[i18n] tradução ausente (" + lang + ", " + kind + "): " + value);
        }
    }

    /* texto-chave (legado) */
    function t(pt) {
        if (lang === "pt" || !pt) return pt;
        var found = dict[lang] && dict[lang][norm(pt)];
        if (found === undefined) { report("texto", norm(pt)); return pt; }
        return found;
    }

    /* chave semântica */
    function key(k) {
        var v = keys[lang] && keys[lang][k];
        if (v === undefined) { report("chave", k); return null; }
        return v;
    }

    function applyKeys(container) {
        container = container || document;
        var els = [];
        if (container.nodeType === Node.ELEMENT_NODE && container.hasAttribute("data-i18n")) els.push(container);
        if (container.querySelectorAll) {
            els = els.concat(Array.prototype.slice.call(container.querySelectorAll("[data-i18n]")));
        }
        els.forEach(function (el) {
            var v = key(el.getAttribute("data-i18n"));
            if (v !== null && el.textContent !== v) el.textContent = v;
        });

        var withAttr = [];
        if (container.nodeType === Node.ELEMENT_NODE && container.hasAttribute("data-i18n-attr")) withAttr.push(container);
        if (container.querySelectorAll) {
            withAttr = withAttr.concat(Array.prototype.slice.call(container.querySelectorAll("[data-i18n-attr]")));
        }
        withAttr.forEach(function (el) {
            el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
                var i = pair.indexOf(":");
                if (i < 1) return;
                var attr = pair.slice(0, i).trim();
                var v = key(pair.slice(i + 1).trim());
                if (v !== null && el.getAttribute(attr) !== v) el.setAttribute(attr, v);
            });
        });
    }

    function skipped(node) {
        var el = node.parentElement;
        if (!el) return true;
        var tag = el.tagName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT") return true;
        return !!el.closest("[data-i18n-skip], [data-i18n]");
    }

    function translateTextNode(node) {
        if (skipped(node)) return;
        var original = textOriginals.get(node);

        if (original === undefined) {
            if (!node.nodeValue.trim()) return;
            original = node.nodeValue;
            textOriginals.set(node, original);
        }

        if (lang === "pt") {
            node.nodeValue = original;
            return;
        }

        var translated = dict[lang] && dict[lang][norm(original)];
        if (translated) {
            var lead = original.match(/^\s*/)[0];
            var trail = original.match(/\s*$/)[0];
            node.nodeValue = lead + translated + trail;
        } else {
            node.nodeValue = original;
            if (isLinguistic(original)) {
                report("texto", norm(original));
                if (node.parentElement) node.parentElement.setAttribute("data-i18n-missing", "");
            }
        }
    }

    function translateTextNodes(container) {
        container = container || document.body;
        if (container.nodeType === Node.TEXT_NODE) {
            translateTextNode(container);
            return;
        }

        var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
        var node;

        while ((node = walker.nextNode())) {
            translateTextNode(node);
        }
    }

    function translateAttributes(container) {
        container = container || document.body;
        var selector = ATTRS.map(function (a) { return "[" + a + "]"; }).join(",");
        var elements = [];
        if (container.nodeType === Node.ELEMENT_NODE && container.matches(selector)) {
            elements.push(container);
        }
        if (container.querySelectorAll) {
            elements = elements.concat(Array.prototype.slice.call(container.querySelectorAll(selector)));
        }

        elements.forEach(function (el) {
            if (el.closest("[data-i18n-skip]") || el.hasAttribute("data-i18n-attr")) return;

            var saved = attrOriginals.get(el);
            if (!saved) { saved = {}; attrOriginals.set(el, saved); }

            ATTRS.forEach(function (attr) {
                if (!el.hasAttribute(attr)) return;
                if (saved[attr] === undefined) saved[attr] = el.getAttribute(attr);
                el.setAttribute(attr, lang === "pt" ? saved[attr] : t(saved[attr]));
            });
        });
    }

    var metaOriginals = {};

    function translateHead() {
        if (metaOriginals.title === undefined) metaOriginals.title = document.title;
        document.title = t(metaOriginals.title);

        document.querySelectorAll(
            'meta[name="description"], meta[property="og:title"], meta[property="og:description"]'
        ).forEach(function (meta, i) {
            var key = "meta" + i;
            if (metaOriginals[key] === undefined) metaOriginals[key] = meta.getAttribute("content");
            meta.setAttribute("content", t(metaOriginals[key]));
        });
    }

    function updateLangButtons() {
        document.querySelectorAll("[data-lang]").forEach(function (btn) {
            btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === lang));
        });
    }

    function updateCurrentYear() {
        var year = new Date().getFullYear();
        document.querySelectorAll("[data-current-year]").forEach(function (el) {
            el.textContent = String(year);
            el.setAttribute("datetime", String(year));
        });
    }

    function setLang(next, persist) {
        if (LANGS.indexOf(next) === -1) next = "pt";
        lang = next;

        root.lang = HTML_LANG[lang];
        if (persist) write("lang", lang);

        applyKeys();
        translateTextNodes();
        translateAttributes();
        translateHead();
        updateLangButtons();
        updateThemeLabel();
        updateMenuLabel();

        document.dispatchEvent(new CustomEvent("sitelangchange", { detail: { lang: lang } }));
    }

    function detectLang() {
        var saved = read("lang");
        if (saved && LANGS.indexOf(saved) !== -1) return saved;

        var browser = (navigator.language || "pt").toLowerCase();
        if (browser.indexOf("en") === 0) return "en";
        if (browser.indexOf("es") === 0) return "es";
        return "pt";
    }

    /* ---------------------------------------------------------
       TEMA
    --------------------------------------------------------- */
    var themeBtn = document.querySelector("[data-sh-theme]");
    var systemQuery = window.matchMedia("(prefers-color-scheme: light)");

    function currentTheme() {
        return root.getAttribute("data-theme") === "light" ? "light" : "dark";
    }

    function updateThemeLabel() {
        if (!themeBtn) return;
        var isLight = currentTheme() === "light";
        var label = key(isLight ? "common.theme.toDark" : "common.theme.toLight");
        if (label !== null) themeBtn.setAttribute("aria-label", label);
        themeBtn.setAttribute("aria-pressed", String(isLight));
    }

    function setTheme(theme, persist) {
        root.setAttribute("data-theme", theme);
        if (document.body) document.body.classList.toggle("light", theme === "light");
        if (persist) write("theme", theme);

        /* cor da barra do navegador = fundo real da página no tema atual */
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta && document.body) {
            var bg = window.getComputedStyle(document.body).backgroundColor;
            if (bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent") meta.setAttribute("content", bg);
        }

        updateThemeLabel();
        document.dispatchEvent(new CustomEvent("sitethemechange", { detail: { theme: theme } }));
    }

    /* ---------------------------------------------------------
       MENU MOBILE, NAVBAR E LINK ATIVO
    --------------------------------------------------------- */
    var menu = document.getElementById("sh-menu") || document.getElementById("nav-menu");
    var menuBtn = document.querySelector("[data-sh-menu-toggle]");
    var nav = document.querySelector(".sh-nav");
    var menuContainer = menuBtn && (menuBtn.closest(".sh-nav") || menuBtn.closest(".header")) ||
        (menu && (menu.closest(".sh-nav") || menu.closest(".header")));

    function updateMenuLabel() {
        if (!menuBtn || !menu) return;
        var open = menu.classList.contains("open");
        var label = key(open ? "common.menu.close" : "common.menu.open");
        if (label !== null) menuBtn.setAttribute("aria-label", label);
    }

    function setMenu(open) {
        if (!menu || !menuBtn) return;
        menu.classList.toggle("open", open);
        menuBtn.setAttribute("aria-expanded", String(open));
        updateMenuLabel();
    }

    function initMenu() {
        if (!menu || !menuBtn) return;

        menuBtn.addEventListener("click", function () {
            setMenu(!menu.classList.contains("open"));
        });

        menu.querySelectorAll("a").forEach(function (a) {
            a.addEventListener("click", function () { setMenu(false); });
        });

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && menu.classList.contains("open")) {
                setMenu(false);
                menuBtn.focus();
            }
        });

        document.addEventListener("click", function (e) {
            if (menu.classList.contains("open") && menuContainer &&
                !menuContainer.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
        });
    }

    function initNavbarScroll() {
        if (!nav) return;
        function update() { nav.classList.toggle("scrolled", window.scrollY > 40); }
        window.addEventListener("scroll", update, { passive: true });
        update();
    }

    function initActiveLink() {
        var links = menu ? Array.prototype.slice.call(menu.querySelectorAll("a")) : [];
        if (!links.length) return;

        var isHome = document.body.hasAttribute("data-sh-home");
        var sections = links
            .map(function (a) {
                var href = a.getAttribute("href") || "";
                if (href.charAt(0) !== "#") return null;
                var id = href.slice(1);
                return id ? document.getElementById(id) : null;
            })
            .filter(Boolean);

        if (!isHome && !sections.length) {
            links.forEach(function (a) {
                if ((a.getAttribute("href") || "").indexOf("#projetos") !== -1) {
                    a.classList.add("active");
                    a.setAttribute("aria-current", "true");
                }
            });
            return;
        }

        function update() {
            var current = "";
            sections.forEach(function (s) {
                if (window.scrollY >= s.offsetTop - 220) current = s.id;
            });
            links.forEach(function (a) {
                var on = (a.getAttribute("href") || "") === "#" + current;
                a.classList.toggle("active", on);
                if (on) a.setAttribute("aria-current", "true");
                else a.removeAttribute("aria-current");
            });
        }

        window.addEventListener("scroll", update, { passive: true });
        update();
    }

    function initBackToTop() {
        document.querySelectorAll("[data-sh-top]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
                var logo = document.querySelector(".sh-header .sh-logo, .header .logo, .sh-logo");
                if (logo) logo.focus({ preventScroll: true });
            });
        });
    }

    /* ---------------------------------------------------------
       INÍCIO
    --------------------------------------------------------- */
    window.siteI18n = {
        t: t,
        key: key,
        missing: missing,
        get lang() { return lang; }
    };

    function init() {
        var savedTheme = read("theme");
        setTheme(
            savedTheme === "light" || savedTheme === "dark"
                ? savedTheme
                : (systemQuery.matches ? "light" : "dark"),
            false
        );

        if (themeBtn) {
            themeBtn.addEventListener("click", function () {
                setTheme(currentTheme() === "light" ? "dark" : "light", true);
            });
        }

        systemQuery.addEventListener("change", function (e) {
            if (!read("theme")) setTheme(e.matches ? "light" : "dark", false);
        });

        document.querySelectorAll("[data-lang]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                setLang(btn.getAttribute("data-lang"), true);
            });
        });

        initMenu();
        initNavbarScroll();
        initActiveLink();
        initBackToTop();

        setLang(detectLang(), false);
        updateCurrentYear();

        if ("MutationObserver" in window) {
            var contentObserver = new MutationObserver(function (mutations) {
                mutations.forEach(function (mutation) {
                    Array.prototype.forEach.call(mutation.addedNodes, function (node) {
                        if (node.nodeType !== Node.ELEMENT_NODE && node.nodeType !== Node.TEXT_NODE) return;
                        if (node.nodeType === Node.ELEMENT_NODE) applyKeys(node);
                        translateTextNodes(node);
                        translateAttributes(node);
                    });
                });
            });
            contentObserver.observe(document.body, { childList: true, subtree: true });
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
