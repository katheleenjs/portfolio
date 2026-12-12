document.addEventListener("DOMContentLoaded", () => {

  /* =====================================================
     01. SCROLL SUAVE
     ===================================================== */

  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {

    link.addEventListener("click", (event) => {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    });

  });


  /* =====================================================
     02. REVEAL DAS SEÇÕES
     ===================================================== */

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            entry.target.classList.add("is-visible");

            observer.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12
      }
    );

    revealElements.forEach((element) => {

      revealObserver.observe(element);

    });

  } else {

    revealElements.forEach((element) => {

      element.classList.add("is-visible");

    });

  }


  /* =====================================================
     03. BARRA DE PROGRESSO
     ===================================================== */

  const progressBar = document.querySelector(
    ".reading-progress span"
  );

  function updateProgress() {

    if (!progressBar) return;

    const scrollTop = window.scrollY;

    const documentHeight =
      document.documentElement.scrollHeight -
      window.innerHeight;

    if (documentHeight <= 0) return;

    const progress =
      (scrollTop / documentHeight) * 100;

    progressBar.style.width = `${progress}%`;

  }

  window.addEventListener(
    "scroll",
    updateProgress,
    { passive: true }
  );

  updateProgress();


  /* =====================================================
     04. CURSOR GLOW
     ===================================================== */

  const cursorGlow =
    document.querySelector(".cursor-glow");

  const finePointer =
    window.matchMedia("(pointer: fine)");

  if (cursorGlow && finePointer.matches) {

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let currentX = mouseX;
    let currentY = mouseY;

    document.addEventListener("mousemove", (event) => {

      mouseX = event.clientX;
      mouseY = event.clientY;

    });

    function animateCursor() {

      currentX += (mouseX - currentX) * 0.08;
      currentY += (mouseY - currentY) * 0.08;

      cursorGlow.style.left = `${currentX}px`;
      cursorGlow.style.top = `${currentY}px`;

      requestAnimationFrame(animateCursor);

    }

    animateCursor();

  }


  /* =====================================================
     05. FLUXO INTERATIVO
     ===================================================== */

  const flowSteps =
    document.querySelectorAll(".flow-step");

  const flowNumber =
    document.querySelector(".flow-description-number");

  const flowTitle =
    document.querySelector(".flow-description h3");

  const flowText =
    document.querySelector(".flow-description p");


  const flowData = {

    1: {
      title: "Encontrar um conteúdo suspeito",
      text:
        "O usuário entra em contato com uma informação que deseja analisar."
    },

    2: {
      title: "Compartilhar com o Fake Fraud",
      text:
        "O conteúdo é enviado para ser analisado dentro da experiência."
    },

    3: {
      title: "Consultar o conteúdo",
      text:
        "O usuário acessa a informação dentro da plataforma."
    },

    4: {
      title: "Entender o nível de confiança",
      text:
        "O usuário consulta as informações disponíveis e o índice de confiança conceitual."
    },

    5: {
      title: "Consultar detalhes e comunidade",
      text:
        "Mais informações e percepções de outros usuários ajudam na avaliação."
    },

    6: {
      title: "Tomar uma decisão",
      text:
        "Com mais contexto, o usuário avalia a informação."
    },

    7: {
      title: "Denunciar",
      text:
        "Caso considere necessário, o usuário pode denunciar o conteúdo."
    }

  };


  flowSteps.forEach((step) => {

    step.addEventListener("click", () => {

      const selectedFlow =
        step.dataset.flow;

      const data =
        flowData[selectedFlow];

      if (!data) return;


      flowSteps.forEach((item) => {

        item.classList.remove("active");

      });

      step.classList.add("active");


      if (flowNumber) {

        flowNumber.textContent =
          selectedFlow.padStart(2, "0");

      }

      if (flowTitle) {

        flowTitle.textContent =
          data.title;

      }

      if (flowText) {

        flowText.textContent =
          data.text;

      }

    });

  });


  /* =====================================================
     06. LIGHTBOX DAS TELAS
     ===================================================== */

  const lightbox =
    document.querySelector(".lightbox");

  const lightboxImage =
    document.querySelector(".lightbox-image");

  const lightboxCaption =
    document.querySelector(".lightbox-caption");

  const lightboxClose =
    document.querySelector(".lightbox-close");

  const imageButtons =
    document.querySelectorAll(".image-button");


  function openLightbox(image, caption) {

    if (!lightbox || !lightboxImage) return;

    lightboxImage.src =
      image.src;

    lightboxImage.alt =
      image.alt;

    if (lightboxCaption) {

      lightboxCaption.textContent =
        caption;

    }

    lightbox.classList.add("active");

    lightbox.setAttribute(
      "aria-hidden",
      "false"
    );

    document.body.classList.add(
      "lightbox-open"
    );

  }


  function closeLightbox() {

    if (!lightbox) return;

    lightbox.classList.remove("active");

    lightbox.setAttribute(
      "aria-hidden",
      "true"
    );

    document.body.classList.remove(
      "lightbox-open"
    );

  }


  imageButtons.forEach((button) => {

    button.addEventListener("click", () => {

      const image =
        button.querySelector("img");

      const card =
        button.closest(".screen-card");

      const caption =
        card
          ? card.querySelector("figcaption")?.textContent.trim()
          : "";

      if (image) {

        openLightbox(
          image,
          caption
        );

      }

    });

  });


  if (lightboxClose) {

    lightboxClose.addEventListener(
      "click",
      closeLightbox
    );

  }


  if (lightbox) {

    lightbox.addEventListener(
      "click",
      (event) => {

        if (
          event.target === lightbox
        ) {

          closeLightbox();

        }

      }
    );

  }


  /* =====================================================
     07. ESC FECHA LIGHTBOX
     ===================================================== */

  document.addEventListener(
    "keydown",
    (event) => {

      if (
        event.key === "Escape" &&
        lightbox?.classList.contains("active")
      ) {

        closeLightbox();

      }

    }
  );


  /* =====================================================
     08. EFEITO TILT NOS CARDS
     ===================================================== */

  const interactiveCards =
    document.querySelectorAll(
      ".interactive-card"
    );


  interactiveCards.forEach((card) => {

    card.addEventListener(
      "mousemove",
      (event) => {

        if (
          !window.matchMedia(
            "(pointer: fine)"
          ).matches
        ) return;


        const rect =
          card.getBoundingClientRect();

        const x =
          event.clientX - rect.left;

        const y =
          event.clientY - rect.top;


        const centerX =
          rect.width / 2;

        const centerY =
          rect.height / 2;


        const rotateX =
          ((y - centerY) / centerY) * -2;

        const rotateY =
          ((x - centerX) / centerX) * 2;


        card.style.transform =
          `perspective(800px)
           rotateX(${rotateX}deg)
           rotateY(${rotateY}deg)
           translateY(-4px)`;

      }
    );


    card.addEventListener(
      "mouseleave",
      () => {

        card.style.transform = "";

      }
    );

  });


  /* =====================================================
     09. PARALLAX DA CAPA
     ===================================================== */

  const coverImage =
    document.querySelector(
      ".project-cover img"
    );


  function updateParallax() {

    if (!coverImage) return;

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) return;


    if (
      window.innerWidth <= 600
    ) return;


    const cover =
      document.querySelector(
        ".project-cover"
      );

    if (!cover) return;


    const rect =
      cover.getBoundingClientRect();


    const viewportHeight =
      window.innerHeight;


    if (
      rect.bottom < 0 ||
      rect.top > viewportHeight
    ) return;


    const distance =
      (viewportHeight / 2 - rect.top)
      * 0.025;


    coverImage.style.transform =
      `translateY(${distance}px)`;

  }


  window.addEventListener(
    "scroll",
    updateParallax,
    { passive: true }
  );


  /* =====================================================
     10. HEADER — ESCONDER AO DESCER
     ===================================================== */

  const header =
    document.querySelector(
      ".site-header"
    );

  let previousScroll =
    window.scrollY;


  window.addEventListener(
    "scroll",
    () => {

      const currentScroll =
        window.scrollY;


      if (!header) return;


      if (
        currentScroll > previousScroll &&
        currentScroll > 150
      ) {

        header.style.transform =
          "translateY(-100%)";

      } else {

        header.style.transform =
          "translateY(0)";

      }


      previousScroll =
        currentScroll;

    },
    { passive: true }
  );


  /* =====================================================
     11. ANIMAÇÃO DO HEADER
     ===================================================== */

  if (header) {

    header.style.transition =
      "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)";

  }

});