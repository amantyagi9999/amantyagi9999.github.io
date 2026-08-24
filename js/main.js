(() => {
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-nav-toggle]");
  const year = document.querySelector("[data-year]");

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (toggle && header) {
    toggle.addEventListener("click", () => {
      const open = header.classList.toggle("is-open");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    header.querySelectorAll(".nav a, .header-cta").forEach((link) => {
      link.addEventListener("click", () => header.classList.remove("is-open"));
    });
  }

  const revealItems = document.querySelectorAll(
    ".section h2, .about-grid, .experience-list, .skill-groups, .project-list, .resume-viewer, .contact-grid, .education-note"
  );

  const childSelectors = [
    [".experience-list", ".experience-item"],
    [".skill-groups", ".skill-group"],
    [".project-list", ".project"],
    [".contact-grid", ".contact-item"],
    [".about-facts", "li"],
  ];

  childSelectors.forEach(([parentSel, childSel]) => {
    document.querySelectorAll(parentSel).forEach((parent) => {
      parent.querySelectorAll(childSel).forEach((child, index) => {
        child.classList.add("reveal-child");
        child.style.transitionDelay = `${0.08 + index * 0.08}s`;
      });
    });
  });

  revealItems.forEach((el) => el.classList.add("reveal"));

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
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }
})();
