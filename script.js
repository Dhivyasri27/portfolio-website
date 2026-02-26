document.addEventListener("DOMContentLoaded", () => {
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sectionTargets = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${id}`);
    });
  };

  if (sectionTargets.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-40% 0px -45% 0px",
        threshold: 0.1,
      }
    );

    sectionTargets.forEach((section) => sectionObserver.observe(section));
  }

  const revealItems = Array.from(
    document.querySelectorAll(".section, .card, .timeline-item, .skill-box")
  );

  const shouldReduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!shouldReduceMotion && revealItems.length > 0) {
    revealItems.forEach((item) => item.classList.add("reveal-on-scroll"));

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
        threshold: 0.12,
      }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  const scrollTopButton = document.createElement("button");
  scrollTopButton.className = "scroll-top";
  scrollTopButton.type = "button";
  scrollTopButton.setAttribute("aria-label", "Scroll back to top");
  scrollTopButton.textContent = "?";
  document.body.appendChild(scrollTopButton);

  const onScroll = () => {
    const showButton = window.scrollY > 280;
    scrollTopButton.classList.toggle("is-visible", showButton);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  scrollTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
