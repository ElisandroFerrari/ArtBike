const partnerLogos = [
  ["absolute.png", "Absolute"], ["belluni.jpeg", "Belluni"], ["fox.png", "Fox"],
  ["gta.png", "GTA"], ["highone.png", "High One"], ["images.png", "Elleven"],
  ["kmc-wheels-seeklogo.png", "KMC"], ["kode.png", "Kode"], ["lazer.png", "Lazer"],
  ["levorin-seeklogo.png", "Levorin"], ["manitou-logo-png_seeklogo-88010.png", "Manitou"],
  ["maxxis-seeklogo.png", "Maxxis"], ["microshift.png", "Microshift"],
  ["pirelli-seeklogo.png", "Pirelli"], ["rockshox.png", "RockShox"],
  ["sram-seeklogo.png", "SRAM"], ["sunrace-seeklogo.png", "SunRace"],
  ["taya-chain-seeklogo.png", "Taya"], ["tec.png", "TEC"], ["tsw.png", "TSW"],
  ["vzan-seeklogo.png", "VZAN"]
];

const galleryImages = [
  ...Array.from({ length: 23 }, (_, index) => {
    const number = String(index + 1).padStart(2, "0");
    return {
      src: `assets/bicicletas/bicicletas-${number}.webp`,
      alt: `Bicicleta ${number} da galeria ArtBike`,
      title: `Bicicleta ${number}`,
      kind: "BICICLETAS"
    };
  }),
  { src: "assets/Reformas/reformas-01.webp", alt: "Bicicleta clássica durante o processo de restauração", title: "Restauração de clássicas", kind: "RESTAURAÇÃO" },
  { src: "assets/Reformas/reformas-04.webp", alt: "Bicicleta clássica em detalhe durante a restauração", title: "Detalhes da restauração", kind: "RESTAURAÇÃO" },
  { src: "assets/Reformas/reformas-08.webp", alt: "Detalhe do emblema de uma bicicleta clássica restaurada", title: "Acabamento e detalhes", kind: "RESTAURAÇÃO" }
];

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if (reducedMotion.matches) document.documentElement.classList.add("motion-reduced");

function runSafely(label, callback) {
  try {
    return callback();
  } catch (error) {
    console.error(`${label} failed.`, error);
  }
}

function safeHandler(label, callback) {
  return (...args) => runSafely(`${label} event`, () => callback(...args));
}

runSafely("Footer year initialization", () => {
  const currentYear = document.querySelector("#current-year");
  if (currentYear) currentYear.textContent = new Date().getFullYear();
});

runSafely("Navigation initialization", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const primaryNav = document.querySelector(".primary-nav");
  const menuLabel = menuToggle?.querySelector(".sr-only");
  if (!menuToggle || !primaryNav || !menuLabel) return;

  menuToggle.addEventListener("click", safeHandler("Menu toggle", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuLabel.textContent = isOpen ? "Abrir menu" : "Fechar menu";
    primaryNav.classList.toggle("is-open", !isOpen);
  }));
  primaryNav.addEventListener("click", safeHandler("Navigation", (event) => {
    if (!(event.target instanceof Element) || !event.target.closest("a")) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuLabel.textContent = "Abrir menu";
    primaryNav.classList.remove("is-open");
  }));
});

runSafely("Partner logos initialization", () => {
  const logoSets = document.querySelectorAll(".logo-set");
  logoSets.forEach((set) => {
    partnerLogos.forEach(([file, label]) => {
      const image = document.createElement("img");
      image.src = `assets/logos/${file}`;
      image.alt = set.getAttribute("aria-hidden") === "true" ? "" : label;
      image.loading = "lazy";
      image.width = 105;
      image.height = 55;
      set.append(image);
    });
  });

  const logoMarquee = document.querySelector(".logo-marquee");
  if (!logoMarquee) return;

  let touchPauseTimer;
  logoMarquee.addEventListener("mouseenter", safeHandler("Partner marquee pause", () => logoMarquee.classList.add("is-paused")));
  logoMarquee.addEventListener("mouseleave", safeHandler("Partner marquee resume", () => logoMarquee.classList.remove("is-paused")));
  logoMarquee.addEventListener("touchstart", safeHandler("Partner marquee touch pause", () => {
    clearTimeout(touchPauseTimer);
    logoMarquee.classList.add("is-paused");
  }), { passive: true });
  ["touchend", "touchcancel"].forEach((eventName) => {
    logoMarquee.addEventListener(eventName, safeHandler("Partner marquee touch resume", () => {
      clearTimeout(touchPauseTimer);
      touchPauseTimer = window.setTimeout(safeHandler("Partner marquee touch resume", () => {
        logoMarquee.classList.remove("is-paused");
      }), 350);
    }), { passive: true });
  });
});

runSafely("Gallery initialization", () => {
  const galleryTrack = document.querySelector(".gallery-track");
  const galleryDots = document.querySelector(".gallery-dots");
  const galleryCurrent = document.querySelector(".current-slide");
  const galleryTotal = document.querySelector(".total-slides");
  const galleryViewport = document.querySelector(".gallery-viewport");
  const galleryPrev = document.querySelector(".gallery-prev");
  const galleryNext = document.querySelector(".gallery-next");
  const galleryLightbox = document.querySelector(".gallery-lightbox");
  const galleryLightboxImage = document.querySelector(".gallery-lightbox-image");
  const galleryLightboxCaption = document.querySelector(".gallery-lightbox-caption");
  const galleryLightboxClose = document.querySelector(".gallery-lightbox-close");
  if (!galleryTrack || !galleryDots || !galleryCurrent || !galleryTotal || !galleryViewport || !galleryPrev || !galleryNext) {
    console.error("Gallery initialization skipped because required elements are missing.");
    return;
  }
  if (!galleryLightbox || !galleryLightboxImage || !galleryLightboxCaption || !galleryLightboxClose) {
    console.error("Gallery lightbox is missing required elements.");
  }

  let galleryIndex = 0;
  let galleryTimer;
  let galleryTouchTimer;
  let galleryDotCount = 0;

  function openGalleryImage(item) {
    if (!galleryLightbox || !galleryLightboxImage || !galleryLightboxCaption) return;

    try {
      galleryLightboxImage.src = item.src;
      galleryLightboxImage.alt = item.alt;
      galleryLightboxCaption.textContent = `${item.title} — ${item.kind}`;
      window.clearInterval(galleryTimer);
      galleryLightbox.showModal();
    } catch (error) {
      console.error("Could not open the gallery image.", error);
    }
  }

  galleryImages.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = `gallery-card${item.kind === "RESTAURAÇÃO" ? " is-restoration" : ""}`;
    const photo = document.createElement("button");
    photo.className = "gallery-photo";
    photo.type = "button";
    photo.setAttribute("aria-label", `Ampliar foto: ${item.title}`);
    photo.addEventListener("click", safeHandler("Gallery image", () => openGalleryImage(item)));
    const image = document.createElement("img");
    image.src = item.src;
    image.alt = item.alt;
    image.loading = index < 3 ? "eager" : "lazy";
    image.decoding = "async";
    image.width = 960;
    image.height = 900;
    const caption = document.createElement("div");
    caption.className = "gallery-caption";
    const title = document.createElement("h3");
    title.textContent = item.title;
    const category = document.createElement("span");
    category.textContent = item.kind;
    photo.append(image);
    caption.append(title, category);
    card.append(photo, caption);
    galleryTrack.append(card);
  });
  galleryTotal.textContent = String(galleryImages.length).padStart(2, "0");

  function visibleGalleryCards() {
    if (window.matchMedia("(max-width: 680px)").matches) return 1;
    if (window.matchMedia("(max-width: 900px)").matches) return 2;
    return 3;
  }

  function goToGalleryItem(index) {
    const maxIndex = Math.max(0, galleryImages.length - visibleGalleryCards());
    galleryIndex = (index + maxIndex + 1) % (maxIndex + 1);
    if (galleryDotCount !== maxIndex + 1 || !galleryDots.querySelector(`[data-index="${galleryIndex}"]`)) {
      renderGalleryDots(maxIndex + 1);
    }
    const card = galleryTrack.querySelector(".gallery-card");
    if (!card) return;
    const styles = getComputedStyle(galleryTrack);
    const gap = parseFloat(styles.columnGap || styles.gap) || 0;
    const step = card.getBoundingClientRect().width + gap;
    galleryTrack.style.transform = `translate3d(${-galleryIndex * step}px, 0, 0)`;
    galleryCurrent.textContent = String(galleryIndex + 1).padStart(2, "0");
    galleryDots.querySelectorAll(".gallery-dot").forEach((dot) => {
      const active = Number(dot.dataset.index) === galleryIndex;
      dot.setAttribute("aria-current", String(active));
    });
  }

  function renderGalleryDots(count) {
    galleryDotCount = count;
    galleryDots.replaceChildren();
    const visibleDotCount = Math.min(count, 7);
    const firstDot = Math.max(0, Math.min(galleryIndex - Math.floor(visibleDotCount / 2), count - visibleDotCount));
    for (let offset = 0; offset < visibleDotCount; offset += 1) {
      const index = firstDot + offset;
      const dot = document.createElement("button");
      dot.className = "gallery-dot";
      dot.type = "button";
      dot.dataset.index = String(index);
      dot.setAttribute("aria-label", `Mostrar sequência ${index + 1} de ${count}`);
      dot.addEventListener("click", safeHandler("Gallery pagination", () => {
        goToGalleryItem(index);
        restartGalleryTimer();
      }));
      galleryDots.append(dot);
    }
  }

  function restartGalleryTimer() {
    window.clearInterval(galleryTimer);
    if (!reducedMotion.matches) {
      galleryTimer = window.setInterval(safeHandler("Gallery autoplay", () => goToGalleryItem(galleryIndex + 1)), 4800);
    }
  }

  if (galleryLightboxClose && galleryLightbox) {
    galleryLightboxClose.addEventListener("click", safeHandler("Gallery lightbox close", () => galleryLightbox.close()));
  }
  if (galleryLightbox) {
    galleryLightbox.addEventListener("click", safeHandler("Gallery lightbox backdrop", (event) => {
      if (event.target === galleryLightbox) galleryLightbox.close();
    }));
    document.addEventListener("keydown", safeHandler("Gallery lightbox keyboard", (event) => {
      if (event.key !== "Escape" || !galleryLightbox.open) return;
      event.preventDefault();
      galleryLightbox.close();
    }));
    galleryLightbox.addEventListener("cancel", safeHandler("Gallery lightbox cancel", (event) => {
      event.preventDefault();
      galleryLightbox.close();
    }));
    galleryLightbox.addEventListener("close", safeHandler("Gallery lightbox close", restartGalleryTimer));
  }

  galleryPrev.addEventListener("click", safeHandler("Previous gallery image", () => {
    goToGalleryItem(galleryIndex - 1);
    restartGalleryTimer();
  }));
  galleryNext.addEventListener("click", safeHandler("Next gallery image", () => {
    goToGalleryItem(galleryIndex + 1);
    restartGalleryTimer();
  }));
  galleryViewport.addEventListener("mouseenter", safeHandler("Pause gallery", () => window.clearInterval(galleryTimer)));
  galleryViewport.addEventListener("mouseleave", safeHandler("Resume gallery", restartGalleryTimer));
  galleryViewport.addEventListener("touchstart", safeHandler("Touch pause gallery", () => {
    window.clearInterval(galleryTimer);
    window.clearTimeout(galleryTouchTimer);
  }), { passive: true });
  ["touchend", "touchcancel"].forEach((eventName) => {
    galleryViewport.addEventListener(eventName, safeHandler("Touch resume gallery", () => {
      window.clearTimeout(galleryTouchTimer);
      galleryTouchTimer = window.setTimeout(safeHandler("Touch resume gallery", restartGalleryTimer), 350);
    }), { passive: true });
  });

  let resizeTimer;
  window.addEventListener("resize", safeHandler("Gallery resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(safeHandler("Gallery resize", () => {
      renderGalleryDots(Math.max(0, galleryImages.length - visibleGalleryCards()) + 1);
      goToGalleryItem(galleryIndex);
    }), 180);
  }));
  reducedMotion.addEventListener("change", safeHandler("Gallery motion preference", (event) => {
    document.documentElement.classList.toggle("motion-reduced", event.matches);
    restartGalleryTimer();
    goToGalleryItem(galleryIndex);
  }));
  goToGalleryItem(0);
  restartGalleryTimer();
});

function setupRiderReveal() {
  const riderSection = document.querySelector(".rider-section");
  const riderVisual = document.querySelector(".rider-visual");
  if (!riderSection || !riderVisual) return;

  try {
    if (typeof window.IntersectionObserver !== "function") {
      riderVisual.classList.add("is-visible");
      return;
    }

    let revealFrame = null;
    let shouldBeVisible = false;
    const observer = new window.IntersectionObserver((entries) => {
      try {
        const entry = entries.find(({ target }) => target === riderSection);
        if (!entry || !riderVisual.isConnected || !riderSection.isConnected) return;

        shouldBeVisible = entry.isIntersecting;
        if (revealFrame !== null) return;

        revealFrame = window.requestAnimationFrame(() => {
          revealFrame = null;
          try {
            if (!riderVisual.isConnected || !riderSection.isConnected) return;
            riderVisual.classList.toggle("is-visible", shouldBeVisible);
          } catch (error) {
            console.error("Could not update the rider image visibility.", error);
          }
        });
      } catch (error) {
        console.error("Could not update the rider image visibility.", error);
      }
    }, { threshold: 0.15 });

    observer.observe(riderSection);
  } catch (error) {
    console.error("Could not initialize the rider reveal.", error);
    if (riderVisual) riderVisual.classList.add("is-visible");
  }
}

runSafely("Rider reveal initialization", setupRiderReveal);

function refreshScrollTrigger() {
  if (window.ScrollTrigger) window.ScrollTrigger.refresh();
}

runSafely("Hero refresh initialization", () => {
  const heroImage = new Image();
  heroImage.src = "assets/loja.webp";
  heroImage.addEventListener("load", safeHandler("Hero image refresh", refreshScrollTrigger), { once: true });
  if (document.fonts?.ready) {
    document.fonts.ready
      .then(safeHandler("Font refresh", refreshScrollTrigger))
      .catch((error) => console.error("Could not wait for document fonts.", error));
  }
});

function setupHeroScroll() {
  const hero = document.querySelector(".hero");
  const heroVisual = document.querySelector(".hero-image");
  if (!window.gsap || !window.ScrollTrigger || !hero || !heroVisual) return;
  window.gsap.registerPlugin(window.ScrollTrigger);
  const desktopMotion = window.matchMedia("(min-width: 901px) and (prefers-reduced-motion: no-preference)");
  let context;

  const createAnimation = () => {
    if (context) context.revert();
    if (!desktopMotion.matches) {
      window.ScrollTrigger.refresh();
      return;
    }
    context = window.gsap.context(() => {
      const timeline = window.gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 0.9)}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });
      timeline.to(heroVisual, { scale: 1.12, yPercent: 4, ease: "none" }, 0)
        .to(heroVisual, { borderRadius: "0 0 28px 28px", ease: "none" }, 0.72);
    }, hero);
    window.ScrollTrigger.refresh();
  };

  createAnimation();
  desktopMotion.addEventListener("change", safeHandler("Hero motion preference", createAnimation));
  let refreshTimer;
  window.addEventListener("resize", safeHandler("Hero resize", () => {
    window.clearTimeout(refreshTimer);
    refreshTimer = window.setTimeout(safeHandler("Hero resize", createAnimation), 220);
  }));
}

if (window.gsap && window.ScrollTrigger) {
  runSafely("Hero scroll initialization", setupHeroScroll);
} else {
  window.addEventListener("load", safeHandler("Hero scroll initialization", setupHeroScroll), { once: true });
}
