(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Top reading-progress bar
  const progressBar = document.createElement("div");
  progressBar.className = "scroll-progress-bar";
  progressBar.setAttribute("aria-hidden", "true");
  document.body.prepend(progressBar);

  // 2. Build floating section journey nav from [data-journey-section]
  const journeySections = Array.from(document.querySelectorAll("[data-journey-section]"));
  let journeyLinks = [];

  if (journeySections.length >= 3) {
    const rail = document.createElement("nav");
    rail.className = "journey-rail";
    rail.setAttribute("aria-label", "Page journey");

    journeyLinks = journeySections.map((sec) => {
      const id = sec.id;
      const label = sec.getAttribute("data-journey-label") || id;
      const num = sec.getAttribute("data-journey-num") || "";
      const a = document.createElement("a");
      a.href = `#${id}`;
      a.className = "journey-pill";
      a.innerHTML = `<span class="journey-dot" aria-hidden="true"></span><span class="journey-text">${num ? `<em>${num}</em> ` : ""}${label}</span>`;
      rail.appendChild(a);
      return { sec, link: a };
    });

    document.body.appendChild(rail);
  }

  // 3. Smooth scroll progress + active journey section update
  let ticking = false;
  const updateScrollUI = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
    progressBar.style.transform = `scaleX(${progress})`;

    if (journeyLinks.length) {
      const rail = document.querySelector(".journey-rail");
      if (rail) {
        const nearBottom = docHeight - scrollTop < 110;
        rail.classList.toggle("is-visible", scrollTop > 220 && !nearBottom);
      }

      const viewportMid = scrollTop + window.innerHeight * 0.38;
      let activeIndex = 0;
      journeyLinks.forEach((item, idx) => {
        if (item.sec.offsetTop <= viewportMid) {
          activeIndex = idx;
        }
      });

      journeyLinks.forEach((item, idx) => {
        item.link.classList.toggle("is-active", idx === activeIndex);
        item.link.classList.toggle("is-passed", idx < activeIndex);
      });
    }

    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollUI);
        ticking = true;
      }
    },
    { passive: true }
  );
  updateScrollUI();

  // 4. Collect reveal targets automatically for editorial pacing
  const revealSelectors = [
    ".practice-top",
    ".practice-divider",
    ".practice-pillars li",
    ".work-header",
    ".project-featured",
    ".project-card",
    ".work-footer",
    ".capabilities-left",
    ".capability-item",
    ".approach-headline",
    ".approach-subcopy",
    ".approach-step",
    ".about-photo-wrap",
    ".about-copy",
    ".contact-left",
    ".contact-card",
    ".cs-hero-head",
    ".cs-meta-grid",
    ".cs-showcase-stage",
    ".cs-context-top",
    ".cs-pillar",
    ".cs-dark-headline",
    ".cs-flow-step",
    ".cs-decision-card",
    ".cs-responsive-header",
    ".cs-device-col",
    ".cs-a11y-strip",
    ".cs-reflection-left",
    ".cs-validate-item",
    ".cs-next-grid",
  ];

  const targets = Array.from(document.querySelectorAll(revealSelectors.join(", ")));

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-revealed"));
    document.body.classList.add("motion-ready");
    return;
  }

  // Assign subtle stagger within sibling groups
  const parentCounters = new WeakMap();
  targets.forEach((el) => {
    el.classList.add("reveal-on-scroll");
    const parent = el.parentElement;
    if (parent) {
      const count = parentCounters.get(parent) || 0;
      const delay = Math.min(count * 70, 280);
      el.style.setProperty("--reveal-delay", `${delay}ms`);
      parentCounters.set(parent, count + 1);
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -48px 0px",
    }
  );

  targets.forEach((el) => observer.observe(el));

  // Trigger hero entrance immediately on load
  window.requestAnimationFrame(() => {
    document.body.classList.add("motion-ready");
  });
})();
