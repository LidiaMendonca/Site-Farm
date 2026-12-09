const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
    siteNav.classList.toggle("is-open", !isOpen);
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menu");
      siteNav.classList.remove("is-open");
    });
  });
}

const hero = document.querySelector(".hero");

if (hero) {
  const heroImage = hero.querySelector(".hero-image");
  const heroContent = hero.querySelector(".hero-content");
  const titleMain = hero.querySelector(".hero-title-main");
  const titleSubtitle = hero.querySelector(".hero-title-subtitle");
  const description = hero.querySelector(".hero-description");
  const indicators = [...hero.querySelectorAll(".hero-indicator")];
  const previousArrow = hero.querySelector(".hero-arrow-prev");
  const nextArrow = hero.querySelector(".hero-arrow-next");

  const slides = [
    {
      image: "assets/Banner_1.jpg",
      alt: "Ambiente iluminado da Farm Restaurante",
      title: "Bons momentos",
      subtitle: "começam à mesa.",
      description:
        "Um convite para reunir quem você gosta e aproveitar uma boa refeição. Conheça a Farm e fale com a nossa equipe."
    },
    {
      image: "assets/Banner_2.jpg",
      alt: "Pizza assada no forno a lenha",
      title: "Sabor de verdade",
      subtitle: "feito no calor do fogo.",
      description:
        "Pizzas e pratos preparados com dedicação para transformar cada encontro em uma boa lembrança."
    },
    {
      image: "assets/Banner_3.jpg",
      alt: "Área externa aconchegante da Farm",
      title: "Seu lugar especial",
      subtitle: "para viver cada encontro.",
      description:
        "Uma atmosfera acolhedora para conversar, celebrar e aproveitar momentos especiais."
    },
    {
      image: "assets/Banner_4.jpg",
      alt: "Espaço para diversão em família",
      title: "Diversão para os pequenos",
      subtitle: "bons momentos para todos.",
      description:
        "Um ambiente preparado para famílias aproveitarem juntas refeições, brincadeiras e boas conversas."
    },
    {
      image: "assets/Banner_5.jpg",
      alt: "Restaurante iluminado à noite",
      title: "A noite pede Farm",
      subtitle: "boa comida e boa companhia.",
      description:
        "Venha viver noites especiais em um ambiente iluminado, acolhedor e cheio de sabor."
    }
  ];

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let currentSlide = 0;
  let bannerTimer = null;
  let transitionTimer = null;

  function updateIndicators(index) {
    indicators.forEach((indicator, indicatorIndex) => {
      indicator.classList.toggle("is-active", indicatorIndex === index);
    });
  }

  function showBanner(index) {
    const nextIndex = (index + slides.length) % slides.length;
    if (nextIndex === currentSlide) return;

    const slide = slides[nextIndex];
    const preload = new Image();

    window.clearTimeout(transitionTimer);
    heroImage.classList.add("is-changing");
    heroContent.classList.add("is-changing");

    preload.onload = () => {
      transitionTimer = window.setTimeout(() => {
        heroImage.src = slide.image;
        heroImage.alt = slide.alt;
        titleMain.textContent = slide.title;
        titleSubtitle.textContent = slide.subtitle;
        description.textContent = slide.description;
        currentSlide = nextIndex;
        updateIndicators(nextIndex);

        heroImage.classList.remove("is-changing");
        heroContent.classList.remove("is-changing");
      }, prefersReducedMotion ? 0 : 350);
    };

    preload.onerror = () => {
      heroImage.classList.remove("is-changing");
      heroContent.classList.remove("is-changing");
    };

    preload.src = slide.image;
  }

  function startRotation() {
    if (prefersReducedMotion || bannerTimer) return;
    bannerTimer = window.setInterval(() => showBanner(currentSlide + 1), 5000);
  }

  function stopRotation() {
    window.clearInterval(bannerTimer);
    bannerTimer = null;
  }

  function restartRotation() {
    stopRotation();
    startRotation();
  }

  previousArrow?.addEventListener("click", () => {
    showBanner(currentSlide - 1);
    restartRotation();
  });

  nextArrow?.addEventListener("click", () => {
    showBanner(currentSlide + 1);
    restartRotation();
  });

  indicators.forEach((indicator) => {
    indicator.addEventListener("click", () => {
      showBanner(Number(indicator.dataset.slide));
      restartRotation();
    });
  });

  hero.addEventListener("mouseenter", stopRotation);
  hero.addEventListener("mouseleave", startRotation);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopRotation();
    } else {
      startRotation();
    }
  });

  slides.forEach((slide) => {
    const image = new Image();
    image.src = slide.image;
  });

  startRotation();
}

const year = document.querySelector("#current-year");
if (year) {
  year.textContent = new Date().getFullYear();
}