(() => {
  const concepts = window.CONCEPTS_DATA || {};
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("project") || "lumen-carry";
  const data = concepts[slug] || concepts["lumen-carry"];

  if (!data) return;

  document.title = `${data.name} — Case Study | clear.`;

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  const setLines = (id, lines) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = lines.map((line) => `<span>${line}</span>`).join("<br />");
  };

  // Hero & Metadata
  setText("cs-eyebrow", data.eyebrow);
  setLines("cs-headline", data.headline);
  setText("cs-subtitle", data.subtitle);

  setText("cs-meta-type", data.meta.type);
  setText("cs-meta-disciplines", data.meta.disciplines);
  setText("cs-meta-status", data.meta.status);
  setText("cs-meta-role", data.meta.role);

  // Wire all View Figma buttons to the project's Figma prototype
  ["cs-topbar-figma", "cs-hero-figma", "cs-stage-figma", "cs-resp-figma"].forEach((id) => {
    const link = document.getElementById(id);
    if (link) link.href = data.figmaUrl;
  });

  // Hero Showcase Image
  setText("cs-showcase-caption", data.heroCaption);
  const heroImg = document.getElementById("cs-hero-img");
  if (heroImg) {
    heroImg.src = data.heroImage;
    heroImg.alt = data.heroAlt;
  }

  // 01 / Context
  setText("cs-context-eyebrow", data.context.eyebrow);
  setLines("cs-context-headline", data.context.headline);
  setText("cs-context-body", data.context.body);
  setText("cs-audience", data.context.audience);
  setText("cs-business-goal", data.context.businessGoal);
  setText("cs-user-goal", data.context.userGoal);

  // 02 / Structure & Key Decisions
  setText("cs-structure-eyebrow", data.structure.eyebrow);
  setText("cs-structure-headline", data.structure.headline);
  setText("cs-flow-label", data.structure.flowLabel);

  const flowRow = document.getElementById("cs-flow-row");
  if (flowRow) {
    flowRow.innerHTML = data.structure.flowSteps
      .map((step, index) => {
        const arrow =
          index < data.structure.flowSteps.length - 1
            ? `<span class="cs-flow-arrow" aria-hidden="true">→</span>`
            : "";
        return `<div class="cs-flow-step${step.active ? " is-active" : ""}" role="listitem">${step.label}</div>${arrow}`;
      })
      .join("");
  }

  const decisionsGrid = document.getElementById("cs-decisions-grid");
  if (decisionsGrid) {
    decisionsGrid.innerHTML = data.structure.decisions
      .map(
        (d) => `
        <article class="cs-decision-card">
          <h3>${d.title}</h3>
          <p class="cs-decision-main">${d.decision}</p>
          <p class="cs-decision-meta"><strong>Why:</strong> ${d.why}</p>
          <p class="cs-decision-meta"><strong>Trade-off:</strong> ${d.tradeOff}</p>
        </article>
      `
      )
      .join("");
  }

  // 03 / Responsive Behavior
  setText("cs-resp-eyebrow", data.responsive.eyebrow);
  setText("cs-resp-headline", data.responsive.headline);
  setText("cs-desktop-caption", data.responsive.desktopCaption);
  setText("cs-mobile-caption", data.responsive.mobileCaption);
  setText("cs-reflow-title", data.responsive.reflowTitle);
  setText("cs-reflow-body", data.responsive.reflowBody);

  const desktopImg = document.getElementById("cs-desktop-img");
  const mobileImg = document.getElementById("cs-mobile-img");
  if (desktopImg) {
    desktopImg.src = data.heroImage;
    desktopImg.alt = `${data.name} desktop layout preview`;
  }
  if (mobileImg) {
    mobileImg.src = data.heroImage;
    mobileImg.alt = `${data.name} mobile layout preview`;
  }

  const a11yList = document.getElementById("cs-a11y-list");
  if (a11yList) {
    a11yList.innerHTML = data.responsive.accessibilityItems
      .map((item) => `<li>${item}</li>`)
      .join("");
  }

  // 04 / Reflection & Validation
  setText("cs-refl-eyebrow", data.reflection.eyebrow);
  setLines("cs-refl-headline", data.reflection.headline);
  setText("cs-refl-intro", data.reflection.intro);
  setText("cs-refl-tradeoff-label", data.reflection.tradeOffLabel);
  setText("cs-refl-tradeoff-body", data.reflection.tradeOffBody);
  setText("cs-validate-label", data.reflection.validateLabel);

  const validateList = document.getElementById("cs-validate-list");
  if (validateList) {
    validateList.innerHTML = data.reflection.validateItems
      .map(
        (item) => `
        <div class="cs-validate-item">
          <p class="cs-validate-num">${item.num}</p>
          <p class="cs-validate-text">${item.text}</p>
        </div>
      `
      )
      .join("");
  }

  // Next Concept
  const next = concepts[data.nextSlug];
  if (next) {
    const nextUrl = `./concept.html?project=${encodeURIComponent(next.slug)}`;
    const cleanFullHeadline = next.headline.join(" ").replace(/,\s*$/, "");
    setText("cs-next-title", `${next.name} — ${cleanFullHeadline}`);
    setText("cs-next-desc", next.subtitle);
    const nextLink = document.getElementById("cs-next-link");
    const nextThumbLink = document.getElementById("cs-next-thumb-link");
    const nextImg = document.getElementById("cs-next-img");
    if (nextLink) nextLink.href = nextUrl;
    if (nextThumbLink) nextThumbLink.href = nextUrl;
    if (nextImg) {
      nextImg.src = next.heroImage;
      nextImg.alt = `${next.name} concept preview`;
    }
  }
})();
