/* =========================================================
   DIDI PRESTIGE — Interactions & Animations
========================================================= */

(function () {
  "use strict";

  const WHATSAPP_NUMBER = "221772225648";

  // --- Header sticky au scroll ---
  const header = document.getElementById("siteHeader");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  function updateHeader() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 36);
  }

  function updateActiveNav() {
    const scrollPos = window.scrollY + 140;
    let currentId = "accueil";

    for (const sec of sections) {
      if (scrollPos >= sec.offsetTop) {
        currentId = sec.id;
      }
    }

    for (const link of navLinks) {
      const target = link.getAttribute("href");
      link.classList.toggle("active", target === `#${currentId}`);
    }
  }

  window.addEventListener("scroll", () => {
    updateHeader();
    updateActiveNav();
  }, { passive: true });
  updateHeader();
  updateActiveNav();

  // --- Menu mobile (drawer) ---
  const burgerBtn = document.getElementById("burgerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileBackdrop = document.getElementById("mobileBackdrop");
  const drawerClose = document.getElementById("drawerClose");
  const mobileLinks = Array.from(document.querySelectorAll(".mobile-link"));

  function setDrawer(open) {
    if (!mobileDrawer || !mobileBackdrop || !burgerBtn) return;
    mobileDrawer.classList.toggle("open", open);
    mobileBackdrop.classList.toggle("open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    mobileBackdrop.setAttribute("aria-hidden", String(!open));
    burgerBtn.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("no-scroll", open || isModalOpen());
  }

  burgerBtn?.addEventListener("click", () => setDrawer(true));
  drawerClose?.addEventListener("click", () => setDrawer(false));
  mobileBackdrop?.addEventListener("click", () => setDrawer(false));
  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setDrawer(false));
  });

  // --- Filtres catalogue ---
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const productCards = Array.from(document.querySelectorAll(".product-card"));

  function applyCatalogueFilter(filter) {
    filterBtns.forEach((b) => {
      const isActive = (b.dataset.filter || "all") === filter;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-selected", String(isActive));
    });

    productCards.forEach((card) => {
      const categories = (card.dataset.categories || "").split(/\s+/);
      const matches = categories.includes(filter);
      card.classList.toggle("is-hidden", !matches);
      if (matches) {
        card.classList.add("visible");
      }
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyCatalogueFilter(btn.dataset.filter || "all");
    });
  });

  // État initial : affiche les 6 modèles principaux (3 Femme + 3 Homme)
  applyCatalogueFilter("all");

  // --- Animations d'apparition au scroll ---
  const revealEls = Array.from(document.querySelectorAll(".reveal"));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // --- Modale de commande / rendez-vous ---
  const orderModal = document.getElementById("orderModal");
  const modalClose = document.getElementById("modalClose");
  const modalDoneBtn = document.getElementById("modalDoneBtn");
  const modalFormWrap = document.getElementById("modalFormWrap");
  const modalSuccessWrap = document.getElementById("modalSuccessWrap");
  const modalTitle = document.getElementById("modalTitle");
  const orderForm = document.getElementById("orderForm");
  const selectedModel = document.getElementById("selectedModel");
  const formError = document.getElementById("formError");
  const successMessage = document.getElementById("successMessage");
  const whatsappConfirmLink = document.getElementById("whatsappConfirmLink");

  // --- Modale de contact ---
  const contactModal = document.getElementById("contactModal");
  const contactModalClose = document.getElementById("contactModalClose");
  const contactDoneBtn = document.getElementById("contactDoneBtn");
  const contactFormWrap = document.getElementById("contactFormWrap");
  const contactSuccessWrap = document.getElementById("contactSuccessWrap");
  const contactForm = document.getElementById("contactForm");
  const contactFormError = document.getElementById("contactFormError");
  const contactSuccessMessage = document.getElementById("contactSuccessMessage");
  const contactWhatsappLink = document.getElementById("contactWhatsappLink");

  function isContactModalOpen() {
    return Boolean(contactModal && contactModal.classList.contains("open"));
  }

  function isModalOpen() {
    return Boolean(orderModal && orderModal.classList.contains("open")) || isContactModalOpen();
  }

  function openContactModal() {
    if (!contactModal) return;
    setDrawer(false);
    closeModal();

    if (contactFormWrap && contactSuccessWrap) {
      contactFormWrap.hidden = false;
      contactSuccessWrap.hidden = true;
    }
    if (contactFormError) contactFormError.textContent = "";

    contactModal.classList.add("open");
    contactModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");

    const nameInput = document.getElementById("contactName");
    setTimeout(() => nameInput?.focus(), 200);
  }

  function closeContactModal() {
    if (!contactModal) return;
    contactModal.classList.remove("open");
    contactModal.setAttribute("aria-hidden", "true");
    document.body.classList.toggle("no-scroll", isModalOpen());
  }

  document.querySelectorAll("[data-open-contact]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      openContactModal();
    });
  });

  contactModalClose?.addEventListener("click", closeContactModal);
  contactDoneBtn?.addEventListener("click", closeContactModal);

  contactModal?.addEventListener("click", (e) => {
    if (e.target === contactModal) closeContactModal();
  });

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!contactFormError) return;

    const name = document.getElementById("contactName")?.value.trim() || "";
    const phone = document.getElementById("contactPhone")?.value.trim() || "";
    const email = document.getElementById("contactEmail")?.value.trim() || "";
    const subject = document.getElementById("contactSubject")?.value || "Renseignement général";
    const message = document.getElementById("contactMessage")?.value.trim() || "";

    if (!name || name.length < 2) {
      contactFormError.textContent = "Merci d’indiquer votre nom complet.";
      return;
    }

    if (!phone || phone.length < 6) {
      contactFormError.textContent = "Merci d’indiquer un numéro de téléphone ou WhatsApp valide.";
      return;
    }

    if (!message || message.length < 5) {
      contactFormError.textContent = "Merci d’écrire un bref message avant d’envoyer.";
      return;
    }

    contactFormError.textContent = "";

    const lines = [
      "Bonjour Didi Prestige,",
      `Je suis *${name}* (${phone}).`,
      `• Objet : ${subject}`,
    ];
    if (email) lines.push(`• Email : ${email}`);
    lines.push(`• Message : ${message}`);

    const encodedText = encodeURIComponent(lines.join("\n"));
    if (contactWhatsappLink) {
      contactWhatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;
    }

    if (contactSuccessMessage) {
      contactSuccessMessage.textContent = `Merci ${name}. Votre message concernant « ${subject} » est prêt. Cliquez ci-dessous pour l’envoyer directement à notre atelier sur WhatsApp.`;
    }

    if (contactFormWrap && contactSuccessWrap) {
      contactFormWrap.hidden = true;
      contactSuccessWrap.hidden = false;
    }

    contactForm.reset();
  });

  function openModal(modelName, price) {
    if (!orderModal) return;
    setDrawer(false);
    closeContactModal();

    if (modalFormWrap && modalSuccessWrap) {
      modalFormWrap.hidden = false;
      modalSuccessWrap.hidden = true;
    }
    if (formError) formError.textContent = "";

    if (selectedModel && modelName) {
      const option = Array.from(selectedModel.options).find(
        (opt) => opt.value.toLowerCase() === modelName.toLowerCase()
      );
      if (option) {
        selectedModel.value = option.value;
      }
    }

    if (modalTitle) {
      modalTitle.textContent = price
        ? `Commander : ${modelName}`
        : modelName === "Rendez-vous en atelier"
        ? "Prendre rendez-vous"
        : "Réserver votre tenue";
    }

    orderModal.classList.add("open");
    orderModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");

    const nameInput = document.getElementById("clientName");
    setTimeout(() => nameInput?.focus(), 200);
  }

  function closeModal() {
    if (!orderModal) return;
    orderModal.classList.remove("open");
    orderModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  document.querySelectorAll("[data-open-modal]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openModal(trigger.dataset.openModal || "", trigger.dataset.price || "");
    });
  });

  modalClose?.addEventListener("click", closeModal);
  modalDoneBtn?.addEventListener("click", closeModal);

  orderModal?.addEventListener("click", (e) => {
    if (e.target === orderModal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (isContactModalOpen()) closeContactModal();
      if (orderModal?.classList.contains("open")) closeModal();
      setDrawer(false);
    }
  });

  // --- Soumission formulaire -> message WhatsApp pré-rempli ---
  orderForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!formError) return;

    const name = document.getElementById("clientName")?.value.trim() || "";
    const phone = document.getElementById("clientPhone")?.value.trim() || "";
    const model = selectedModel?.value || "Création sur mesure";
    const fabric = document.getElementById("fabricChoice")?.value || "";
    const measure = document.getElementById("measureChoice")?.value || "";
    const note = document.getElementById("eventNote")?.value.trim() || "";

    if (!name || name.length < 2) {
      formError.textContent = "Merci d’indiquer votre nom complet.";
      return;
    }

    if (!phone || phone.length < 6) {
      formError.textContent = "Merci d’indiquer un numéro de téléphone ou WhatsApp valide.";
      return;
    }

    formError.textContent = "";

    const lines = [
      "Bonjour Didi Prestige,",
      `Je suis *${name}* (${phone}).`,
      `• Modèle / Service : ${model}`,
      `• Tissu : ${fabric}`,
      `• Prise de mesures : ${measure}`,
    ];
    if (note) lines.push(`• Précisions : ${note}`);

    const encodedText = encodeURIComponent(lines.join("\n"));
    if (whatsappConfirmLink) {
      whatsappConfirmLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;
    }

    if (successMessage) {
      successMessage.textContent = `Merci ${name}. Votre demande pour « ${model} » est prête. Cliquez ci-dessous pour l’envoyer directement à notre atelier sur WhatsApp.`;
    }

    if (modalFormWrap && modalSuccessWrap) {
      modalFormWrap.hidden = true;
      modalSuccessWrap.hidden = false;
    }

    orderForm.reset();
  });

  // --- Animation des chiffres clés (Hero) à l'ouverture ---
  const counters = Array.from(document.querySelectorAll(".counter[data-count-to]"));
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function formatCounterValue(value, useFrFormat) {
    if (!useFrFormat) return String(value);
    return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
  }

  function animateCounter(el) {
    const target = Number(el.dataset.countTo || 0);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const useFrFormat = el.dataset.format === "fr";
    const duration = Number(el.dataset.duration || 1400);

    if (prefersReducedMotion || target <= 0) {
      el.textContent = `${prefix}${formatCounterValue(target, useFrFormat)}${suffix}`;
      return;
    }

    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Courbe easeOutCubic pour un ralentissement élégant à la fin
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);

      el.textContent = `${prefix}${formatCounterValue(current, useFrFormat)}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${prefix}${formatCounterValue(target, useFrFormat)}${suffix}`;
      }
    }

    el.textContent = `${prefix}0${suffix}`;
    requestAnimationFrame(step);
  }

  if (counters.length > 0) {
    const startCounters = () => {
      setTimeout(() => {
        counters.forEach((el) => animateCounter(el));
      }, 180);
    };

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", startCounters, { once: true });
    } else {
      startCounters();
    }
  }

  // --- Année dynamique footer ---
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
