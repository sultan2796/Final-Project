const initBurgerMenu = () => {
  const burgerBtn = document.querySelector(".header__burger");
  const nav = document.querySelector(".nav");
  const actions = document.querySelector(".header__actions");

  if (!burgerBtn || !nav) return;

  const panels = [nav, actions].filter(Boolean);
  let closeTimer = null;
  let openRafFirst = null;
  let openRafSecond = null;

  const clearTimers = () => {
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }
    if (openRafFirst) {
      cancelAnimationFrame(openRafFirst);
      openRafFirst = null;
    }
    if (openRafSecond) {
      cancelAnimationFrame(openRafSecond);
      openRafSecond = null;
    }
  };

  const setMenuState = (isOpen) => {
    clearTimers();

    burgerBtn.classList.toggle("is-active", isOpen);
    burgerBtn.setAttribute("aria-expanded", String(isOpen));
    burgerBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Toggle menu");

    if (isOpen) {
      panels.forEach((el) => {
        el.classList.remove("is-open");
        el.classList.add("is-mounted");
      });

      openRafFirst = requestAnimationFrame(() => {
        openRafSecond = requestAnimationFrame(() => {
          panels.forEach((el) => el.classList.add("is-open"));
        });
      });
    } else {
      panels.forEach((el) => el.classList.remove("is-open"));

      closeTimer = setTimeout(() => {
        panels.forEach((el) => el.classList.remove("is-mounted"));
        closeTimer = null;
      }, 450);
    }
  };

  burgerBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = !nav.classList.contains("is-open");
    setMenuState(isOpen);
  });

  panels.forEach((panel) => {
    panel.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuState(false));
    });
  });

  document.addEventListener("click", (event) => {
    if (!nav.classList.contains("is-open")) return;
    const clickedInsideHeader = event.target.closest(".header");
    if (!clickedInsideHeader) {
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
      clearTimers();
      burgerBtn.classList.remove("is-active");
      burgerBtn.setAttribute("aria-expanded", "false");
      burgerBtn.setAttribute("aria-label", "Toggle menu");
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
  let activeAnim = null;
  let fallbackTimer = null;

  const swapCards = (direction) => {
    if (isAnimating) return;
    const cards = [...jobsGrid.querySelectorAll(".job-card")];
    if (cards.length < 2) return;

    isAnimating = true;
    clearTimeout(fallbackTimer);
    if (activeAnim) {
      activeAnim.cancel();
      activeAnim = null;
    }

    let incomingCard;
    if (direction === "next") {
      incomingCard = cards[0];
      jobsGrid.appendChild(incomingCard);
    } else {
      incomingCard = cards[cards.length - 1];
      jobsGrid.prepend(incomingCard);
    }

    const updatedCards = [...jobsGrid.querySelectorAll(".job-card")];
    updatedCards.forEach((card) => {
      card.style.opacity = "1";
      card.style.transform = "";

      const badge = card.querySelector(".job-badge");
      const iconInner = badge ? badge.firstElementChild || badge : null;
      if (iconInner) {
        iconInner.classList.remove("is-spinning");
        void iconInner.offsetWidth;
        iconInner.classList.add("is-spinning");
      }
    });

    const fromX = direction === "next" ? 16 : -16;
    activeAnim = incomingCard.animate(
      [
        {
          transform: `translate3d(${fromX}px, 0, 0)`,
          opacity: 0.7,
        },
        {
          transform: "translate3d(0, 0, 0)",
          opacity: 1,
        },
      ],
      {
        duration: 250,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "none",
      },
    );

    const finalize = () => {
      clearTimeout(fallbackTimer);
      updatedCards.forEach((card) => {
        card.style.opacity = "";
        card.style.transform = "";
        const badge = card.querySelector(".job-badge");
        const iconInner = badge ? badge.firstElementChild || badge : null;
        if (iconInner) {
          iconInner.classList.remove("is-spinning");
        }
      });
      activeAnim = null;
      isAnimating = false;
    };

    activeAnim.onfinish = finalize;
    activeAnim.oncancel = finalize;
    fallbackTimer = setTimeout(finalize, 350);
  };

  prevBtn.addEventListener("click", () => swapCards("prev"));
  nextBtn.addEventListener("click", () => swapCards("next"));
};

document.addEventListener("DOMContentLoaded", () => {
  initBurgerMenu();
  initNewsletterForm();
  initJobsCarousel();
});
