document.addEventListener("DOMContentLoaded", () => {
    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );
    const animatedElements = document.querySelectorAll(
        ".case-section, .eco30-section, .case-closing"
    );

    if (!prefersReducedMotion.matches && "IntersectionObserver" in window) {
        document.documentElement.classList.add("eco-reveal-ready");

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.12 });

        animatedElements.forEach((element) => {
            element.classList.add("reveal");
            observer.observe(element);
        });
    }

    const heroVisual = document.querySelector(".hero-visual");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (heroVisual && !prefersReducedMotion.matches && finePointer.matches) {
        heroVisual.addEventListener(
            "mousemove",
            (event) => {
                const rect =
                    heroVisual.getBoundingClientRect();

                const x =
                    event.clientX -
                    rect.left;

                const y =
                    event.clientY -
                    rect.top;

                const moveX =
                    (x / rect.width - 0.5) * 12;

                const moveY =
                    (y / rect.height - 0.5) * 12;

                heroVisual.style.transform =
                    `translate(${moveX}px, ${moveY}px)`;
            }
        );

        heroVisual.addEventListener(
            "mouseleave",
            () => {
                heroVisual.style.transform =
                    "translate(0, 0)";
            }
        );
    }



    /* Vídeo de demonstração: toca só quando visível e permite pausar (WCAG 2.2.2) */
    var demo = document.querySelector("[data-eco-demo]");
    if (demo) {
        var tr = function (k) { var v = window.siteI18n && window.siteI18n.key(k); return v === null || v === undefined ? "" : v; };
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "eco-demo-toggle";
        btn.setAttribute("data-i18n-skip", ""); /* texto vem das chaves common.media.* */
        demo.parentNode.appendChild(btn);

        var label = function () {
            btn.textContent = demo.paused ? tr("common.media.play") : tr("common.media.pause");
        };
        var userPaused = prefersReducedMotion.matches;
        var play = function () { var p = demo.play(); if (p && p.catch) p.catch(function () { }); };

        btn.addEventListener("click", function () {
            if (demo.paused) { userPaused = false; play(); } else { userPaused = true; demo.pause(); }
        });
        ["play", "pause"].forEach(function (ev) { demo.addEventListener(ev, label); });
        document.addEventListener("sitelangchange", label);
        label();

        if ("IntersectionObserver" in window) {
            new IntersectionObserver(function (entries) {
                entries.forEach(function (e) {
                    if (e.isIntersecting && !userPaused) play(); else demo.pause();
                });
            }, { threshold: 0.35 }).observe(demo);
        }
    }
});
