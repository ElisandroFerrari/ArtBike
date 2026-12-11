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

const galleryConfigurations = {
  bikes: {
    folder: "bikes",
    title: "Bicicletas",
    label: "BIKES",
    files: [
      "bicicletas 1.webp", "bicicletas-07.webp", "bicicletas-08.webp", "bicicletas-09.webp",
      "bicicletas-10.webp", "bicicletas-11.webp", "bicicletas-12.webp", "bicicletas-13.webp",
      "bicicletas-14.webp", "bicicletas-15.webp", "bicicletas-16.webp", "bicicletas-17.webp",
      "bicicletas-18.webp", "bicicletas-19.webp", "bicicletas-20.webp", "bicicletas-21.webp",
      "bicicletas-22.webp", "bicicletas-23.webp", "bicicletas2.webp", "bicicletas3.webp",
      "bicicletas4.webp", "bicicletas5.webp", "bicicletas6.webp", "bike-GTA.webp",
      "bike-gta-aro29.webp", "bike-high-one.webp"
    ]
  },
  "bikes-eletricas": {
    folder: "bikes-eletricas",
    title: "Bikes elétricas",
    label: "ELÉTRICAS",
    files: ["bke 1.webp", "bke2.webp", "bke3.webp", "bke4.webp", "bke5.webp"]
  },
  esteiras: {
    folder: "esteiras",
    title: "Esteiras",
    label: "ESTEIRAS",
    files: ["E-1.webp", "E-2.webp", "E-3.webp", "E-4.webp", "E-5.webp"]
  },
  pecas: {
    folder: "peças",
    title: "Peças e acessórios",
    label: "PEÇAS",
    files: [
      "acessórios.webp", "aros.webp", "bancos.webp", "garfo-absolute.webp",
      "kit-pé-de-vela.webp", "kit-relaçao.webp", "manetes.webp", "pedais-GTS.webp",
      "pneus-cameras.webp", "punhos.webp", "quadros-highone.webp", "trocadores.webp"
    ]
  },
  reformas: {
    folder: "reformas",
    title: "Reformas",
    label: "REFORMAS",
    files: [
      "WhatsApp Image 2026-12-08 at 11.01.08 (1).webp",
      "WhatsApp Image 2026-12-08 at 11.01.08 (2).webp",
      "WhatsApp Image 2026-12-08 at 11.01.08.webp",
      "WhatsApp Image 2026-12-08 at 11.01.09 (1).webp",
      "WhatsApp Image 2026-12-08 at 11.01.09.webp",
      "WhatsApp Image 2026-12-08 at 11.02.45 (1).webp",
      "WhatsApp Image 2026-12-08 at 11.02.45 (2).webp",
      "WhatsApp Image 2026-12-08 at 11.02.45.webp",
      "WhatsApp Image 2026-12-08 at 11.02.46.webp",
      "reformas-01.webp", "reformas-02.webp", "reformas-03.webp", "reformas-04.webp",
      "reformas-05.webp", "reformas-06.webp", "reformas-07.webp", "reformas-08.webp"
    ]
  }
};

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

function setupGalleryModal() {
  const modal = document.querySelector(".gallery-modal");
  if (!modal) {
    console.error("Gallery modal is missing from the page.");
    return null;
  }

  const modalImage = modal.querySelector(".gallery-modal-image");
  const modalCaption = modal.querySelector(".gallery-modal-caption");
  const modalError = modal.querySelector(".gallery-modal-error");
  const closeButton = modal.querySelector(".gallery-modal-close");
  if (!modalImage || !modalCaption || !modalError || !closeButton) {
    console.error("Gallery modal is missing a required image, caption, error message, or close button.");
    return null;
  }

  let opener = null;
  let fallbackOpen = false;

  function finishClosing() {
    document.body.classList.remove("gallery-modal-open");
    document.dispatchEvent(new CustomEvent("gallery-modal-close"));
    if (opener?.isConnected) opener.focus();
    opener = null;
  }

  function closeModal() {
    if (fallbackOpen || typeof modal.close !== "function") {
      fallbackOpen = false;
      modal.classList.remove("gallery-modal-fallback");
      modal.removeAttribute("open");
      finishClosing();
      return;
    }
    if (modal.open) modal.close();
  }

  function openModal(item, configuration, trigger) {
    opener = trigger;
    modalImage.alt = `${configuration.title}: ${item.file.replace(/\.[^.]+$/, "").replace(/[-_]/g, " ")}`;
    modalImage.src = item.src;
    modalCaption.textContent = `${configuration.title} · ${configuration.label}`;
    modalError.hidden = true;
    document.body.classList.add("gallery-modal-open");

    try {
      if (typeof modal.showModal === "function" && !modal.open) {
        modal.showModal();
      } else if (typeof modal.showModal !== "function") {
        fallbackOpen = true;
        modal.classList.add("gallery-modal-fallback");
        modal.setAttribute("open", "");
      }
    } catch (error) {
      console.error("Could not open the gallery modal with the native dialog API.", error);
      fallbackOpen = true;
      modal.classList.add("gallery-modal-fallback");
      modal.setAttribute("open", "");
    }

    closeButton.focus();
    document.dispatchEvent(new CustomEvent("gallery-modal-open"));
  };

  closeButton.addEventListener("click", safeHandler("Gallery modal close", closeModal));
  modal.addEventListener("click", safeHandler("Gallery modal backdrop", (event) => {
    if (event.target === modal) closeModal();
  }));
  modal.addEventListener("close", safeHandler("Gallery modal closed", () => {
    fallbackOpen = false;
    modal.classList.remove("gallery-modal-fallback");
    finishClosing();
  }));
  modal.addEventListener("cancel", safeHandler("Gallery modal cancel", (event) => {
    event.preventDefault();
    closeModal();
  }));
  document.addEventListener("keydown", safeHandler("Gallery modal Escape key", (event) => {
    if (event.key !== "Escape" || !modal.open) return;
    event.preventDefault();
    closeModal();
  }), true);
  modal.addEventListener("keydown", safeHandler("Gallery modal keyboard interaction", (event) => {
    if (!fallbackOpen) return;
    if (event.key === "Tab") {
      event.preventDefault();
      closeButton.focus();
    }
  }));
  modalImage.addEventListener("error", safeHandler("Gallery modal image", () => {
    modalError.hidden = false;
    console.error(`Could not load enlarged gallery image: ${modalImage.currentSrc || modalImage.src}`);
  }));
  modalImage.addEventListener("load", safeHandler("Gallery modal image", () => {
    modalError.hidden = true;
  }));

  return openModal;
}

const openGalleryModal = setupGalleryModal();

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

function initializeGallery(carousel) {
  const key = carousel.dataset.gallery;
  const configuration = galleryConfigurations[key];
  const direction = carousel.dataset.direction;
  const viewport = carousel.querySelector(".gallery-viewport");
  const track = carousel.querySelector(".gallery-track");
  const current = carousel.querySelector(".current-slide");
  const total = carousel.querySelector(".total-slides");
  const previous = carousel.querySelector(".gallery-prev");
  const next = carousel.querySelector(".gallery-next");
  const controls = carousel.querySelector(".gallery-controls");
  const emptyMessage = carousel.querySelector(".gallery-empty");

  if (!configuration || !viewport || !track || !current || !total || !previous || !next || !controls || !emptyMessage) {
    console.error(`Gallery "${key || "unknown"}" is missing configuration or required elements.`);
    return null;
  }
  if (direction !== "left" && direction !== "right") {
    console.error(`Gallery "${key}" has an invalid direction: "${direction}".`);
    emptyMessage.hidden = false;
    controls.hidden = true;
    return null;
  }

  let items = configuration.files.map((file) => ({
    file,
    src: `assets/galeria/${encodeURIComponent(configuration.folder)}/${encodeURIComponent(file)}`
  }));
  const failedFiles = new Set();
  let galleryIndex = items.length;
  let renderVersion = 0;
  let autoplayTimer = null;
  let transitionTimer;
  let resizeTimer;
  let pointerStartX = null;
  let pointerCurrentX = null;
  let pointerId = null;
  let suppressNextClick = false;
  let suppressClickTimer = null;
  let pointerInside = false;
  let pointerActive = false;
  let trackFrozen = false;
  let keyboardFocusWithin = false;
  let lastInputWasKeyboard = false;
  const directionStep = direction === "left" ? 1 : -1;

  function freezeTrack() {
    if (trackFrozen) return;
    const transform = window.getComputedStyle(track).transform;
    if (transform !== "none") {
      track.style.transition = "none";
      track.style.transform = transform;
      trackFrozen = true;
    }
  }

  function resumeTrack() {
    if (!trackFrozen) return;
    trackFrozen = false;
    track.style.transition = "";
    updatePosition();
  }

  function updatePosition(instant = false, manual = false) {
    const firstCard = track.querySelector(".gallery-card");
    if (!firstCard) return;

    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap) || 0;
    const step = firstCard.getBoundingClientRect().width + gap;
    if (!step) return;

    if (instant) {
      window.clearTimeout(transitionTimer);
      track.style.removeProperty("--gallery-transition");
      track.style.transition = "none";
    } else if (manual) {
      track.style.setProperty("--gallery-transition", "0.6s");
      window.clearTimeout(transitionTimer);
      transitionTimer = window.setTimeout(() => track.style.removeProperty("--gallery-transition"), 700);
    }
    track.style.transform = `translate3d(${-galleryIndex * step}px, 0, 0)`;
    if (instant) {
      track.offsetHeight;
      track.style.transition = "";
    }

    const visibleIndex = ((galleryIndex % items.length) + items.length) % items.length;
    current.textContent = String(visibleIndex + 1).padStart(2, "0");
  }

  function createCard(item, isClone, version, index) {
    const card = document.createElement("figure");
    card.className = "gallery-card";
    if (isClone) card.setAttribute("aria-hidden", "true");

    const image = document.createElement("img");
    image.src = item.src;
    const imageDescription = `${configuration.title}: ${item.file.replace(/\.[^.]+$/, "").replace(/[-_]/g, " ")}`;
    image.alt = isClone ? "" : imageDescription;
    image.loading = isClone || index > 2 ? "lazy" : "eager";
    image.decoding = "async";
    image.width = 960;
    image.height = 720;
    image.addEventListener("error", safeHandler(`Gallery image ${item.src}`, () => {
      if (version !== renderVersion || failedFiles.has(item.file)) return;
      console.error(`Could not load gallery image: ${item.src}`);
      failedFiles.add(item.file);
      items = items.filter(({ file }) => file !== item.file);
      galleryIndex = items.length;
      renderGallery();
    }), { once: true });

    if (openGalleryModal) {
      const imageButton = document.createElement("button");
      imageButton.type = "button";
      imageButton.className = "gallery-image-button";
      imageButton.dataset.galleryIndex = String(index);
      imageButton.setAttribute("aria-label", `Ampliar imagem: ${imageDescription}`);
      if (isClone) {
        imageButton.tabIndex = -1;
        imageButton.setAttribute("aria-hidden", "true");
      }
      imageButton.append(image);
      card.append(imageButton);
    } else {
      card.append(image);
    }

    const caption = document.createElement("figcaption");
    const category = document.createElement("span");
    category.textContent = configuration.label;
    caption.append(category);
    card.append(caption);
    return card;
  }

  function renderGallery() {
    renderVersion += 1;
    const version = renderVersion;
    track.replaceChildren();
    total.textContent = String(items.length).padStart(2, "0");
    emptyMessage.hidden = items.length > 0;
    controls.hidden = items.length === 0;
    previous.disabled = items.length < 2;
    next.disabled = items.length < 2;
    if (items.length === 0) {
      current.textContent = "00";
      clearAutoplay();
      return;
    }

    for (let copy = 0; copy < 3; copy += 1) {
      items.forEach((item, index) => track.append(createCard(item, copy !== 1, version, index)));
    }
    galleryIndex = items.length;
    updatePosition(true);
    syncAutoplay();
  }

  function clearAutoplay() {
    if (autoplayTimer === null) return;
    window.clearInterval(autoplayTimer);
    autoplayTimer = null;
  }

  function syncAutoplay() {
    const modalOpen = document.body.classList.contains("gallery-modal-open");
    const shouldPause = document.hidden || reducedMotion.matches || modalOpen || pointerInside || pointerActive || keyboardFocusWithin;
    if (!carousel.isConnected || items.length < 2 || shouldPause) {
      clearAutoplay();
      return;
    }
    if (autoplayTimer !== null) return;
    autoplayTimer = window.setInterval(safeHandler(`Gallery "${key}" autoplay`, () => {
      if (!carousel.isConnected) {
        clearAutoplay();
        return;
      }
      move(1);
    }), 2800);
  }

  function restartAutoplay() {
    clearAutoplay();
    syncAutoplay();
  }

  function updateKeyboardFocus() {
    const activeElement = document.activeElement;
    keyboardFocusWithin = lastInputWasKeyboard
      && activeElement instanceof Element
      && carousel.contains(activeElement);
    syncAutoplay();
  }

  function move(directionMultiplier, manual = false) {
    if (items.length < 2) return;
    const delta = directionMultiplier * directionStep;
    let target = galleryIndex + delta;
    if (target < 0 || target >= items.length * 2) {
      galleryIndex += target < 0 ? items.length : -items.length;
      updatePosition(true);
      target = galleryIndex + delta;
    }
    galleryIndex = target;
    updatePosition(false, manual);
  }

  function navigateOnSwipe(distance) {
    if (Math.abs(distance) <= 40) return;
    const swipedInCarouselDirection = (distance < 0) === (direction === "left");
    move(swipedInCarouselDirection ? 1 : -1, true);
    suppressNextClick = true;
    window.clearTimeout(suppressClickTimer);
    suppressClickTimer = window.setTimeout(() => {
      suppressNextClick = false;
    }, 0);
  }

  previous.addEventListener("click", safeHandler(`Gallery "${key}" previous`, () => {
    move(-1, true);
    restartAutoplay();
  }));
  next.addEventListener("click", safeHandler(`Gallery "${key}" next`, () => {
    move(1, true);
    restartAutoplay();
  }));

  carousel.addEventListener("pointerenter", safeHandler(`Gallery "${key}" pointer enter`, (event) => {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
    pointerInside = true;
    freezeTrack();
    lastInputWasKeyboard = false;
    keyboardFocusWithin = false;
    syncAutoplay();
  }));
  carousel.addEventListener("pointerleave", safeHandler(`Gallery "${key}" pointer leave`, (event) => {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
    pointerInside = false;
    if (!pointerActive && !document.body.classList.contains("gallery-modal-open")) resumeTrack();
    syncAutoplay();
  }));
  carousel.addEventListener("focusin", safeHandler(`Gallery "${key}" focus in`, updateKeyboardFocus));
  carousel.addEventListener("focusout", safeHandler(`Gallery "${key}" focus out`, () => {
    Promise.resolve().then(safeHandler(`Gallery "${key}" focus update`, updateKeyboardFocus));
  }));
  carousel.addEventListener("keydown", safeHandler(`Gallery "${key}" keyboard interaction`, () => {
    if (!(document.activeElement instanceof Element) || !carousel.contains(document.activeElement)) return;
    lastInputWasKeyboard = true;
    keyboardFocusWithin = true;
    syncAutoplay();
  }));
  document.addEventListener("keydown", safeHandler(`Gallery "${key}" keyboard modality`, () => {
    lastInputWasKeyboard = true;
  }));
  document.addEventListener("pointerdown", safeHandler(`Gallery "${key}" pointer modality`, () => {
    lastInputWasKeyboard = false;
    keyboardFocusWithin = false;
    syncAutoplay();
  }));

  viewport.addEventListener("pointerdown", safeHandler(`Gallery "${key}" pointer start`, (event) => {
    if ((event.pointerType === "mouse" && event.button !== 0) || pointerId !== null) return;
    const captureTarget = event.target instanceof Element
      ? event.target.closest(".gallery-image-button") || viewport
      : viewport;
    if (typeof captureTarget.setPointerCapture === "function") {
      captureTarget.setPointerCapture(event.pointerId);
    }
    pointerStartX = event.clientX;
    pointerCurrentX = event.clientX;
    pointerId = event.pointerId;
    pointerActive = true;
    freezeTrack();
    keyboardFocusWithin = false;
    syncAutoplay();
  }));
  viewport.addEventListener("pointermove", safeHandler(`Gallery "${key}" pointer move`, (event) => {
    if (event.pointerId === pointerId) pointerCurrentX = event.clientX;
  }));
  document.addEventListener("pointerup", safeHandler(`Gallery "${key}" pointer end`, (event) => {
    if (event.pointerId !== pointerId) return;
    const distance = pointerStartX === null ? 0 : event.clientX - pointerStartX;
    pointerStartX = null;
    pointerCurrentX = null;
    pointerId = null;
    pointerActive = false;
    resumeTrack();
    navigateOnSwipe(distance);
    syncAutoplay();
  }));
  document.addEventListener("pointercancel", safeHandler(`Gallery "${key}" pointer cancel`, (event) => {
    if (event.pointerId !== pointerId) return;
    const distance = pointerStartX === null || pointerCurrentX === null
      ? 0
      : pointerCurrentX - pointerStartX;
    pointerStartX = null;
    pointerCurrentX = null;
    pointerId = null;
    pointerActive = false;
    if (!document.body.classList.contains("gallery-modal-open")) resumeTrack();
    navigateOnSwipe(distance);
    syncAutoplay();
  }));
  viewport.addEventListener("click", safeHandler(`Gallery "${key}" image click`, (event) => {
    if (!(event.target instanceof Element)) return;
    const imageButton = event.target.closest(".gallery-image-button");
    if (!imageButton || !viewport.contains(imageButton)) return;
    if (suppressNextClick) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    if (!openGalleryModal) {
      console.error(`Cannot open gallery image in "${key}" because the gallery modal is unavailable.`);
      return;
    }
    clearAutoplay();
    const itemIndex = Number(imageButton.dataset.galleryIndex);
    const item = items[itemIndex % items.length];
    if (!Number.isInteger(itemIndex) || !item) {
      console.error(`Cannot find the selected image in gallery "${key}".`);
      return;
    }
    openGalleryModal(item, configuration, imageButton);
  }));

  document.addEventListener("visibilitychange", safeHandler(`Gallery "${key}" visibility`, syncAutoplay));
  document.addEventListener("gallery-modal-open", safeHandler(`Gallery "${key}" modal open`, () => {
    freezeTrack();
    clearAutoplay();
  }));
  document.addEventListener("gallery-modal-close", safeHandler(`Gallery "${key}" modal close`, () => {
    if (!pointerInside && !pointerActive) resumeTrack();
    syncAutoplay();
  }));

  window.addEventListener("resize", safeHandler(`Gallery "${key}" resize`, () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(safeHandler(`Gallery "${key}" resize`, () => updatePosition(true)), 180);
  }));

  renderGallery();
  return {
    updateMotionPreference() {
      syncAutoplay();
    }
  };
}

runSafely("Gallery initialization", () => {
  const carousels = document.querySelectorAll(".gallery-carousel[data-gallery]");
  const instances = [];
  carousels.forEach((carousel) => {
    const instance = runSafely(`Gallery "${carousel.dataset.gallery}" initialization`, () => initializeGallery(carousel));
    if (instance) instances.push(instance);
  });
  reducedMotion.addEventListener("change", safeHandler("Gallery motion preference", (event) => {
    document.documentElement.classList.toggle("motion-reduced", event.matches);
    instances.forEach(({ updateMotionPreference }) => updateMotionPreference());
  }));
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
