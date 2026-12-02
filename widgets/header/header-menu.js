const initBurgerMenu = () => {
  const burgerBtn = document.querySelector(".header__burger");
  const nav = document.querySelector(".nav");
  const actions = document.querySelector(".header__actions");

  if (!burgerBtn || !nav) return;

  const panels = [nav, actions].filter(Boolean);
  let closeTimer = null;
  let openRaf = null;

  const setMenuState = (isOpen) => {
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }
    if (openRaf) {
      cancelAnimationFrame(openRaf);
      openRaf = null;
    }

    burgerBtn.classList.toggle("is-active", isOpen);
    burgerBtn.setAttribute("aria-expanded", String(isOpen));
    burgerBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Toggle menu");

    if (isOpen) {
      panels.forEach((el) => {
        el.classList.remove("is-open");
        el.classList.add("is-mounted");
      });

      openRaf = requestAnimationFrame(() => {
        openRaf = requestAnimationFrame(() => {
          panels.forEach((el) => el.classList.add("is-open"));
        });
      });
    } else {
      panels.forEach((el) => el.classList.remove("is-open"));

      closeTimer = setTimeout(() => {
        panels.forEach((el) => el.classList.remove("is-mounted"));
        closeTimer = null;
      }, 420);
    }
  };

  burgerBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = !nav.classList.contains("is-open");
    setMenuState(isOpen);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  if (actions) {
    actions.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuState(false));
    });
  }

  document.addEventListener("click", (event) => {
    const clickedInsideHeader = event.target.closest(".header");
    if (!clickedInsideHeader && nav.classList.contains("is-open")) {
      setMenuState(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setMenuState(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      if (closeTimer) clearTimeout(closeTimer);
      if (openRaf) cancelAnimationFrame(openRaf);
      burgerBtn.classList.remove("is-active");
      burgerBtn.setAttribute("aria-expanded", "false");
      panels.forEach((el) => {
        el.classList.remove("is-open", "is-mounted");
      });
    }
  });
};

const initNewsletterForm = () => {
  const newsletterForm = document.querySelector(".newsletter__form");
  if (!newsletterForm) return;

  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = newsletterForm.querySelector('input[type="email"]');
    if (input && input.value.trim()) {
      newsletterForm.reset();
    }
  });
};

const initJobsCarousel = () => {
  const jobsGrid = document.querySelector(".jobs__grid");
  const jobArrows = document.querySelectorAll(".jobs__arrow");

  if (!jobsGrid || jobArrows.length !== 2) return;

  const [prevBtn, nextBtn] = jobArrows;
  let isAnimating = false;

  const swapCardsAnimated = (direction) => {
    if (isAnimating) return;
    const cards = [...jobsGrid.querySelectorAll(".job-card")];
    if (!cards.length) return;

    isAnimating = true;

    cards.forEach((card, idx) => {
      card.style.animation = "none";
      card.style.transition =
        "opacity 0.22s ease, transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)";
      card.style.transitionDelay = `${idx * 40}ms`;
      card.style.opacity = "0";
      card.style.transform =
        direction === "next" ? "translateX(-18px)" : "translateX(18px)";
    });

    setTimeout(() => {
      if (direction === "next") {
        jobsGrid.appendChild(cards[0]);
      } else {
        jobsGrid.prepend(cards[cards.length - 1]);
      }

      const updatedCards = [...jobsGrid.querySelectorAll(".job-card")];
      updatedCards.forEach((card, idx) => {
        card.style.transition =
          "opacity 0.28s ease, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)";
        card.style.transitionDelay = `${idx * 45}ms`;
        card.style.opacity = "1";
        card.style.transform = "translateX(0)";

        const badge = card.querySelector(".job-badge");
        const iconInner = badge ? badge.firstElementChild || badge : null;
        if (iconInner) {
          iconInner.classList.remove("is-spinning");
          void iconInner.offsetWidth;
          iconInner.classList.add("is-spinning");
        }
      });

      setTimeout(() => {
        updatedCards.forEach((card) => {
          card.style.transition = "";
          card.style.transitionDelay = "";
          card.style.opacity = "";
          card.style.transform = "";

          const badge = card.querySelector(".job-badge");
          const iconInner = badge ? badge.firstElementChild || badge : null;
          if (iconInner) {
            iconInner.classList.remove("is-spinning");
          }
        });
        isAnimating = false;
      }, 450);
    }, 240);
  };

  prevBtn.addEventListener("click", () => swapCardsAnimated("prev"));
  nextBtn.addEventListener("click", () => swapCardsAnimated("next"));
};

document.addEventListener("DOMContentLoaded", () => {
  initBurgerMenu();
  initNewsletterForm();
  initJobsCarousel();
});
