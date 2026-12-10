(() => {
  "use strict";

  /* ================= 1. NIGHT / LIGHT MODE ================= */
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const THEME_KEY = "portix-theme";

  const applyTheme = (theme) => {
    htmlEl.setAttribute("data-theme", theme);
    themeToggle?.setAttribute("aria-checked", String(theme === "dark"));
  };

  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "light" || savedTheme === "dark") {
    applyTheme(savedTheme);
  } else {
    // Default to dark to match the reference design
    applyTheme("dark");
  }

  themeToggle?.addEventListener("click", () => {
    const current = htmlEl.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  });

  /* ================= 2. MOBILE NAVIGATION DRAWER ================= */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileLinks = document.querySelectorAll(".mobile-link, .mobile-cta");

  const setMenuState = (open) => {
    mobileDrawer?.classList.toggle("is-open", open);
    mobileDrawer?.setAttribute("aria-hidden", String(!open));
    menuToggle?.setAttribute("aria-expanded", String(open));
  };

  menuToggle?.addEventListener("click", () => {
    const isOpen = mobileDrawer?.classList.contains("is-open");
    setMenuState(!isOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  document.addEventListener("click", (e) => {
    if (
      mobileDrawer?.classList.contains("is-open") &&
      !mobileDrawer.contains(e.target) &&
      !menuToggle?.contains(e.target)
    ) {
      setMenuState(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileDrawer?.classList.contains("is-open")) {
      setMenuState(false);
    }
  });

  /* ================= 3. WORKS CATEGORY FILTER ================= */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const workCards = document.querySelectorAll(".work-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");

      workCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });

  /* ================= 4. SCROLL REVEAL ================= */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ================= 5. CONTACT FORM VALIDATION ================= */
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = contactForm.elements["name"].value.trim();
    const email = contactForm.elements["email"].value.trim();
    const message = contactForm.elements["message"].value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !message) {
      formStatus.textContent = "Please fill in all fields before sending.";
      return;
    }

    if (!emailPattern.test(email)) {
      formStatus.textContent = "Please enter a valid email address.";
      return;
    }

    // PLACEHOLDER: Wire this to Formspree, Web3Forms, or your own backend API endpoint
    formStatus.textContent =
      "Form validated locally. Connect a backend or form service (e.g., Formspree) to actually deliver emails.";
    contactForm.reset();
  });

  /* ================= 6. SCROLL TO TOP LINKS ================= */
  const topLinks = document.querySelectorAll('a[href="#top"]');
  topLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      if (mobileDrawer?.classList.contains("is-open")) {
        setMenuState(false);
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  /* ================= 7. FOOTER YEAR ================= */
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
