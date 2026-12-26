/* ==========================================================================
   Portfolio Application Controller — Abdelaziz Mohamed
   Renders all preserved portfolio data into Apple-inspired Bento Grids &
   initializes scroll-scrubbed choreography via window.ScrollComponents.
   ========================================================================== */

(function () {
  "use strict";

  const {
    SITE,
    PROJECT_FILTERS,
    SERVER_SETUPS,
    DISCORD_SETUPS,
    PROJECTS,
    TICKER_ITEMS,
    CAPABILITIES,
    EXPERIENCE,
    SKILL_GROUPS,
    TESTIMONIALS,
  } = window.PORTFOLIO_DATA;

  const {
    registerMotionEngine,
    prefersReducedMotion,
    ScrollProgressController,
    ScrollRotateShowcase,
    StickyFeatureStage,
    ScrollTextReveal,
    BentoCard,
    EditorialReveal,
  } = window.ScrollComponents;

  const ESCAPE_MAP = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };

  const AVATAR_PALETTE = [
    ["#2997ff", "#64b5ff"],
    ["#30d158", "#7ee699"],
    ["#bf5af2", "#df9eff"],
    ["#ff9f0a", "#ffc466"],
    ["#64d2ff", "#a8e6ff"],
  ];

  let activeFilter = "All";
  let testimonialIndex = 0;
  let testimonialTimer = null;
  let activeSetupImageIndex = 0;
  let workStageInstance = null;
  let currentFilteredProjects = [];
  let activeWorkIndex = 0;

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ESCAPE_MAP[char]);
  }

  function getEl(id) {
    return document.getElementById(id);
  }

  /* ============================== Avatar fallback ============================== */

  function hashString(value) {
    let hash = 0;
    for (let i = 0; i < value.length; i += 1) {
      hash = (hash << 5) - hash + value.charCodeAt(i);
      hash |= 0;
    }
    return Math.abs(hash);
  }

  function getInitials(name) {
    const parts = name.trim().split(/\s+/);
    const initials = parts.slice(0, 2).map((part) => part[0] || "").join("");
    return initials.toUpperCase() || "?";
  }

  function generateAvatarDataUri(name) {
    const hash = hashString(name);
    const [colorA, colorB] = AVATAR_PALETTE[hash % AVATAR_PALETTE.length];
    const initials = getInitials(name);
    const gradientId = `g${hash}`;

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160">
        <defs>
          <linearGradient id="${gradientId}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${colorA}" />
            <stop offset="100%" stop-color="${colorB}" />
          </linearGradient>
        </defs>
        <rect width="160" height="160" rx="80" fill="#111114" />
        <circle cx="80" cy="80" r="74" fill="url(#${gradientId})" opacity="0.92" />
        <text x="80" y="97" font-family="Inter, Arial, sans-serif" font-size="54" font-weight="600" fill="#000000" text-anchor="middle">${initials}</text>
      </svg>
    `.trim();

    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }

  function resolveAvatarSrc(item) {
    return item.avatar ? item.avatar : generateAvatarDataUri(item.name);
  }

  function renderTags(tags) {
    return tags.map((tag) => `<span class="tag-chip">${escapeHtml(tag)}</span>`).join("");
  }

  /* ============================== Navigation ============================== */

  function renderNavLink(link) {
    const target = link.external ? ' target="_blank" rel="noopener"' : "";
    return `<a class="nav-link" href="${escapeHtml(link.href)}"${target}>${escapeHtml(link.label)}</a>`;
  }

  function renderNav() {
    const desktop = getEl("nav-links");
    const mobile = getEl("mobile-links");
    const links = SITE.navigation.map(renderNavLink).join("");

    if (desktop) desktop.innerHTML = links;
    if (mobile) {
      mobile.innerHTML = [
        links,
        renderNavLink({ label: "GitHub", href: SITE.github, external: true }),
        renderNavLink({ label: "Email", href: `mailto:${SITE.email}` }),
      ].join("");
    }
  }

  /* ============================== Hero ============================== */

  function renderHero() {
    const terminal = getEl("terminal-lines");
    const metrics = getEl("identity-metrics");
    const stats = getEl("hero-stats");
    const track = getEl("ticker-track");

    if (terminal) {
      terminal.textContent = SITE.terminalLines.join("\n");
    }

    if (metrics) {
      metrics.innerHTML = SITE.metrics
        .map(
          (m) => `
          <div class="metric-cell">
            <strong>${escapeHtml(m.value)}</strong>
            <span>${escapeHtml(m.label)}</span>
          </div>
        `
        )
        .join("");
    }

    if (stats) {
      stats.innerHTML = SITE.stats
        .map(
          (stat) => `
          <article class="bento-card bento-card-lift stat-bento-card">
            <span class="stat-bento-value" data-count-target="${escapeHtml(stat.value)}">${escapeHtml(stat.value)}</span>
            <span class="stat-bento-label">${escapeHtml(stat.label)}</span>
          </article>
        `
        )
        .join("");
    }

    if (track) {
      const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];
      track.innerHTML = doubled
        .map((item) => `<span class="ticker-item">${escapeHtml(item)}</span>`)
        .join("");
    }
  }

  /* ============================== Sticky Server Setup Stage ============================== */

  function renderServerSetups() {
    const container = getEl("server-setups-container");
    if (!container || !SERVER_SETUPS.length) return;

    const setup = SERVER_SETUPS[0];
    const firstImage = setup.images[0];

    container.innerHTML = `
      <div class="sticky-stage" id="sakura-sticky-stage">
        <div class="stage-story">
          <article class="bento-card stage-intro-card">
            <span class="mono-tag">${escapeHtml(setup.category)}</span>
            <h3>${escapeHtml(setup.title)}</h3>
            <p>${escapeHtml(setup.description)}</p>
            <div class="stage-stats-row" aria-label="${escapeHtml(setup.title)} key metrics">
              ${setup.stats
                .map(
                  (stat) => `
                <div class="stage-stat">
                  <strong>${escapeHtml(stat.value)}</strong>
                  <span>${escapeHtml(stat.label)}</span>
                </div>
              `
                )
                .join("")}
            </div>
          </article>

          <div class="stage-chapters">
            ${setup.chapters
              .map(
                (chapter, idx) => `
              <article class="stage-chapter${idx === 0 ? " is-active" : ""}" data-stage-chapter="${idx}" tabindex="0">
                <div class="stage-chapter-meta">
                  <span class="stage-chapter-step">${escapeHtml(chapter.step)}</span>
                  <span class="stage-chapter-kicker">${escapeHtml(chapter.kicker)}</span>
                </div>
                <h4>${escapeHtml(chapter.title)}</h4>
                <p>${escapeHtml(chapter.body)}</p>
              </article>
            `
              )
              .join("")}
          </div>
        </div>

        <div class="stage-visual-col">
          <div class="stage-tilt-wrapper" data-sticky-tilt>
            <div class="stage-device" data-sticky-frame>
              <div class="stage-viewport" id="sakura-viewport">
                ${setup.images
                  .map(
                    (img, idx) => `
                  <img
                    class="stage-slide-img${idx === 0 ? " is-active" : ""}"
                    data-slide-idx="${idx}"
                    src="${escapeHtml(img.src)}"
                    alt="${escapeHtml(img.alt)}"
                    width="1366"
                    height="768"
                    decoding="async"
                    loading="${idx === 0 ? "eager" : "lazy"}"
                  >
                `
                  )
                  .join("")}

                <div class="stage-overlay-bar">
                  <div class="stage-caption-group">
                    <span class="stage-badge" id="stage-active-badge">${escapeHtml(setup.chapters[0].badge)}</span>
                    <span class="stage-caption-text" id="stage-active-caption">${escapeHtml(firstImage.caption)}</span>
                  </div>
                  <button class="stage-zoom-btn" id="stage-zoom-btn" type="button" aria-label="Inspect screenshot full size">
                    Expand
                  </button>
                </div>
              </div>

              <div class="stage-rail" aria-hidden="true">
                <div class="stage-rail-fill" data-stage-progress></div>
              </div>

              <div class="stage-filmstrip" role="group" aria-label="Sakura Modern screenshots">
                ${setup.images
                  .map(
                    (img, idx) => `
                  <button
                    class="stage-thumb${idx === 0 ? " is-active" : ""}"
                    type="button"
                    data-stage-thumb="${idx}"
                    aria-label="Show ${escapeHtml(img.caption)}"
                    title="${escapeHtml(img.caption)}"
                  >
                    <img src="${escapeHtml(img.src)}" alt="" width="1366" height="768" loading="lazy">
                  </button>
                `
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="stage-highlights-bento" data-bento-reveal aria-label="Setup highlights">
        ${setup.highlights
          .map(
            (highlight) => `
          <div class="bento-card stage-highlight-pill">
            <span class="stage-highlight-dot" aria-hidden="true"></span>
            <span>${escapeHtml(highlight)}</span>
          </div>
        `
          )
          .join("")}
      </div>
    `;

    const zoomBtn = getEl("stage-zoom-btn");
    if (zoomBtn) {
      zoomBtn.addEventListener("click", () => {
        const currentImg = setup.images[activeSetupImageIndex] || setup.images[0];
        openLightbox(currentImg.src, currentImg.alt, currentImg.caption);
      });
    }

    // Keyboard activation for chapter cards
    container.querySelectorAll("[data-stage-chapter]").forEach((el) => {
      el.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          el.click();
        }
      });
    });
  }

  function updateStageVisual(indexOrImgIdx, isDirectThumb = false) {
    const setup = SERVER_SETUPS[0];
    if (!setup) return;

    let imageIndex = 0;
    let badgeText = setup.category;

    if (isDirectThumb) {
      imageIndex = Math.max(0, Math.min(indexOrImgIdx, setup.images.length - 1));
      badgeText = `${String(imageIndex + 1).padStart(2, "0")} / ${String(setup.images.length).padStart(2, "0")}`;
    } else {
      const chapter = setup.chapters[indexOrImgIdx] || setup.chapters[0];
      imageIndex = chapter.imageIndex;
      badgeText = chapter.badge;
    }

    activeSetupImageIndex = imageIndex;
    const currentImage = setup.images[imageIndex];

    const viewport = getEl("sakura-viewport");
    if (viewport) {
      viewport.querySelectorAll(".stage-slide-img").forEach((img, idx) => {
        img.classList.toggle("is-active", idx === imageIndex);
      });
    }

    document.querySelectorAll("[data-stage-thumb]").forEach((btn, idx) => {
      btn.classList.toggle("is-active", idx === imageIndex);
    });

    const badgeEl = getEl("stage-active-badge");
    const captionEl = getEl("stage-active-caption");
    if (badgeEl) badgeEl.textContent = badgeText;
    if (captionEl && currentImage) captionEl.textContent = currentImage.caption;
  }

  /* ============================== Lightbox ============================== */

  function openLightbox(src, alt, caption) {
    const dialog = getEl("image-lightbox");
    const img = getEl("lightbox-img");
    const cap = getEl("lightbox-caption");
    if (!dialog || !img || !cap) return;

    img.src = src;
    img.alt = alt;
    cap.textContent = caption;
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    }
  }

  function initLightbox() {
    const dialog = getEl("image-lightbox");
    const closeBtn = getEl("lightbox-close");
    if (!dialog) return;

    if (closeBtn) {
      closeBtn.addEventListener("click", () => dialog.close());
    }

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  }

  /* ============================== Discord Setups ============================== */

  function renderDiscordSetups() {
    const container = getEl("discord-setups-container");
    if (!container) return;

    container.innerHTML = DISCORD_SETUPS.map(
      (server) => `
      <article class="bento-card bento-card-lift discord-card">
        <div class="discord-card-top">
          <div class="discord-identity">
            <img class="discord-logo" src="${escapeHtml(server.logo)}" alt="${escapeHtml(server.name)} logo" width="54" height="54" loading="lazy">
            <div>
              <h3>${escapeHtml(server.name)}</h3>
              <span>${escapeHtml(server.subtitle)}</span>
            </div>
          </div>

          <div class="discord-telemetry" aria-label="${escapeHtml(server.name)} public invite stats">
            <span class="telemetry-pill">${server.members} members</span>
            <span class="telemetry-pill">
              <span class="telemetry-dot" aria-hidden="true"></span>
              ${server.online} online
            </span>
          </div>
        </div>

        <p class="discord-quote">${escapeHtml(server.publicDescription)}</p>
        <p class="discord-desc">${escapeHtml(server.contribution)}</p>

        <div class="discord-footer">
          <div class="discord-tags">${renderTags(server.tags)}</div>
          <a class="inline-action-link" href="${escapeHtml(server.invite)}" target="_blank" rel="noopener">
            View Discord <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </article>
    `
    ).join("");
  }

  /* ============================== Projects Sticky Showcase ============================== */

  function renderFilters() {
    const bar = getEl("project-filters");
    if (!bar) return;

    bar.innerHTML = PROJECT_FILTERS.map((filter) => {
      const active = filter === activeFilter;
      return `
        <button
          class="filter-button${active ? " is-active" : ""}"
          type="button"
          data-filter="${escapeHtml(filter)}"
          aria-pressed="${active}"
        >
          ${escapeHtml(filter)}
        </button>
      `;
    }).join("");
  }

  function projectMatchesFilter(project, filter) {
    if (filter === "All") return true;
    const needle = filter.toLowerCase();
    const haystack = [project.title, project.category, ...project.tags].join(" ").toLowerCase();
    return haystack.includes(needle);
  }

  function getShortProjectLabel(title) {
    return title
      .replace(" Programming Language", "")
      .replace(" Hibernation System", "")
      .replace("Minecraft Gemini ", "Gemini ")
      .replace(" Plugin", "")
      .replace(" Rework", "")
      .replace(" Bot", "");
  }

  function renderWorkSlide(project, idx) {
    const visual = project.visual || { kind: "architecture", caption: project.title };
    const activeClass = idx === 0 ? " is-active" : "";

    if (visual.kind === "media") {
      return `
        <div class="work-slide work-slide-media${activeClass}" data-work-slide="${idx}">
          <img src="${escapeHtml(visual.image)}" alt="${escapeHtml(visual.imageAlt || project.title)}" width="1280" height="720" decoding="async" loading="eager">
        </div>
      `;
    }

    if (visual.kind === "banner") {
      return `
        <div class="work-slide work-slide-banner${activeClass}" data-work-slide="${idx}">
          <img src="${escapeHtml(visual.image)}" alt="${escapeHtml(visual.imageAlt || project.title)}" width="1280" height="796" decoding="async" loading="eager">
          <div class="work-slide-pills">
            ${(visual.pills || []).map((p) => `<span class="work-slide-pill">${escapeHtml(p)}</span>`).join("")}
          </div>
        </div>
      `;
    }

    if (visual.kind === "brand-code") {
      return `
        <div class="work-slide work-slide-brand-code${activeClass}" data-work-slide="${idx}">
          <div class="work-brand-pane">
            <img src="${escapeHtml(visual.image)}" alt="${escapeHtml(visual.imageAlt || project.title)}" width="168" height="168" decoding="async" loading="eager">
            <div class="work-slide-pills">
              ${(visual.pills || []).map((p) => `<span class="work-slide-pill">${escapeHtml(p)}</span>`).join("")}
            </div>
          </div>
          <div class="work-code-window">
            <div class="work-code-bar">
              <div class="work-code-dots" aria-hidden="true"><span></span><span></span><span></span></div>
              <span class="work-code-file">${escapeHtml(visual.filename || "source")}</span>
            </div>
            <pre class="work-code-pre"><code>${escapeHtml(visual.code || "")}</code></pre>
          </div>
        </div>
      `;
    }

    if (visual.kind === "code") {
      return `
        <div class="work-slide work-slide-code${activeClass}" data-work-slide="${idx}">
          <div class="work-code-window">
            <div class="work-code-bar">
              <div class="work-code-dots" aria-hidden="true"><span></span><span></span><span></span></div>
              <span class="work-code-file">${escapeHtml(visual.filename || "Main.java")}</span>
            </div>
            <pre class="work-code-pre"><code>${escapeHtml(visual.code || "")}</code></pre>
          </div>
          <div class="work-slide-pills">
            ${(visual.pills || []).map((p) => `<span class="work-slide-pill">${escapeHtml(p)}</span>`).join("")}
          </div>
        </div>
      `;
    }

    return `
      <div class="work-slide work-slide-architecture${activeClass}" data-work-slide="${idx}">
        <div class="work-arch-head">
          <span class="work-arch-eyebrow">${escapeHtml(visual.eyebrow || project.category)}</span>
          <h3 class="work-arch-headline">${escapeHtml(visual.headline || project.title)}</h3>
        </div>
        <div class="work-arch-metrics">
          ${(visual.metrics || [])
            .map(
              (m) => `
            <div class="work-arch-metric">
              <strong>${escapeHtml(m.value)}</strong>
              <span>${escapeHtml(m.label)}</span>
            </div>
          `
            )
            .join("")}
        </div>
        <div class="work-arch-steps">
          ${(visual.steps || [])
            .map(
              (s) => `
            <div class="work-arch-step">
              <span class="work-arch-step-num">${escapeHtml(s.label)}</span>
              <strong>${escapeHtml(s.title)}</strong>
              <span>${escapeHtml(s.detail)}</span>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function updateWorkStageVisual(idx) {
    const project = currentFilteredProjects[idx] || currentFilteredProjects[0];
    if (!project) return;

    activeWorkIndex = idx;

    const viewport = getEl("work-viewport");
    if (viewport) {
      viewport.querySelectorAll("[data-work-slide]").forEach((slide, sIdx) => {
        slide.classList.toggle("is-active", sIdx === idx);
      });
    }

    document.querySelectorAll("#work-sticky-stage [data-stage-thumb]").forEach((btn, bIdx) => {
      btn.classList.toggle("is-active", bIdx === idx);
    });

    const badgeEl = getEl("work-active-badge");
    const captionEl = getEl("work-active-caption");
    const linkEl = getEl("work-stage-link");
    const zoomBtn = getEl("work-zoom-btn");
    const visual = project.visual || {};

    if (badgeEl) {
      badgeEl.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(currentFilteredProjects.length).padStart(2, "0")}`;
    }
    if (captionEl) {
      captionEl.textContent = visual.caption || project.title;
    }
    if (linkEl) {
      linkEl.href = project.link;
      linkEl.textContent = project.linkLabel || "Open project";
    }
    if (zoomBtn) {
      const canZoom = Boolean(visual.image && (visual.kind === "media" || visual.kind === "banner"));
      zoomBtn.hidden = !canZoom;
    }
  }

  function initWorkStickyStage() {
    if (workStageInstance) {
      workStageInstance.destroy();
      workStageInstance = null;
    }

    if (!currentFilteredProjects.length) return;

    workStageInstance = new StickyFeatureStage("#work-sticky-stage", {
      syncThumbToChapter: true,
      onChapterChange: (idx) => {
        updateWorkStageVisual(idx);
      },
    });
    workStageInstance.init();
  }

  function renderProjects(shouldInitStage = false) {
    const container = getEl("projects-container");
    const countEl = getEl("work-count");
    if (!container) return;

    const filtered = PROJECTS.filter((p) => projectMatchesFilter(p, activeFilter));
    currentFilteredProjects = filtered;
    activeWorkIndex = 0;

    if (countEl) {
      countEl.textContent = `${filtered.length} ${filtered.length === 1 ? "system" : "systems"}`;
    }

    if (!filtered.length) {
      if (workStageInstance) {
        workStageInstance.destroy();
        workStageInstance = null;
      }
      container.innerHTML = `<p class="empty-state">No projects match this filter yet.</p>`;
      return;
    }

    const first = filtered[0];
    const firstVisual = first.visual || {};
    const firstCanZoom = Boolean(firstVisual.image && (firstVisual.kind === "media" || firstVisual.kind === "banner"));

    container.innerHTML = `
      <div class="sticky-stage work-sticky-stage" id="work-sticky-stage">
        <div class="work-chapters">
          ${filtered
            .map((project, idx) => {
              const originalIndex = PROJECTS.indexOf(project);
              const number = String(originalIndex + 1).padStart(2, "0");

              return `
              <article class="stage-chapter work-chapter${idx === 0 ? " is-active" : ""}" data-stage-chapter="${idx}" tabindex="0">
                <div class="work-chapter-head">
                  <div class="stage-chapter-meta" style="margin-bottom:0">
                    <span class="stage-chapter-step">${number}</span>
                    <span class="stage-chapter-kicker">${escapeHtml(project.category)}</span>
                  </div>
                </div>

                <h3 class="work-chapter-title">${escapeHtml(project.title)}</h3>
                <p class="work-chapter-desc">${escapeHtml(project.description)}</p>

                <ul class="work-chapter-features">
                  ${project.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
                </ul>

                <div class="work-chapter-footer">
                  <div class="work-chapter-tags">${renderTags(project.tags)}</div>
                  <a class="inline-action-link" href="${escapeHtml(project.link)}" target="_blank" rel="noopener">
                    ${escapeHtml(project.linkLabel || "Open project")} <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </article>
            `;
            })
            .join("")}
        </div>

        <div class="stage-visual-col work-visual-col">
          <div class="stage-tilt-wrapper" data-sticky-tilt>
            <div class="stage-device" data-sticky-frame>
              <div class="stage-viewport" id="work-viewport">
                ${filtered.map((project, idx) => renderWorkSlide(project, idx)).join("")}

                <div class="stage-overlay-bar">
                  <div class="stage-caption-group">
                    <span class="stage-badge" id="work-active-badge">01 / ${String(filtered.length).padStart(2, "0")}</span>
                    <span class="stage-caption-text" id="work-active-caption">${escapeHtml(firstVisual.caption || first.title)}</span>
                  </div>
                  <div style="display:flex;align-items:center;gap:0.45rem;flex-shrink:0">
                    <button class="stage-zoom-btn" id="work-zoom-btn" type="button" aria-label="Inspect project visual full size"${firstCanZoom ? "" : " hidden"}>
                      Expand
                    </button>
                    <a class="stage-zoom-btn" id="work-stage-link" href="${escapeHtml(first.link)}" target="_blank" rel="noopener">
                      ${escapeHtml(first.linkLabel || "Open project")}
                    </a>
                  </div>
                </div>
              </div>

              <div class="stage-rail" aria-hidden="true">
                <div class="stage-rail-fill" data-stage-progress></div>
              </div>

              <div class="work-jump-strip" role="group" aria-label="Jump to project">
                ${filtered
                  .map((project, idx) => {
                    const num = String(idx + 1).padStart(2, "0");
                    return `
                    <button
                      class="work-jump-btn${idx === 0 ? " is-active" : ""}"
                      type="button"
                      data-stage-thumb="${idx}"
                      aria-label="Inspect ${escapeHtml(project.title)}"
                      title="${escapeHtml(project.title)}"
                    >
                      <span class="work-jump-num">${num}</span>
                      <span class="work-jump-label">${escapeHtml(getShortProjectLabel(project.title))}</span>
                    </button>
                  `;
                  })
                  .join("")}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    const zoomBtn = getEl("work-zoom-btn");
    if (zoomBtn) {
      zoomBtn.addEventListener("click", () => {
        const current = currentFilteredProjects[activeWorkIndex];
        if (!current || !current.visual || !current.visual.image) return;
        openLightbox(
          current.visual.image,
          current.visual.imageAlt || current.title,
          current.visual.caption || current.title
        );
      });
    }

    container.querySelectorAll("[data-stage-chapter]").forEach((el) => {
      el.addEventListener("keydown", (event) => {
        if ((event.key === "Enter" || event.key === " ") && !event.target.closest("a")) {
          event.preventDefault();
          el.click();
        }
      });
    });

    if (shouldInitStage) {
      initWorkStickyStage();
    }
  }

  function initFilters() {
    const bar = getEl("project-filters");
    if (!bar) return;

    bar.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-filter]");
      if (!btn) return;
      activeFilter = btn.dataset.filter;
      renderFilters();
      renderProjects(true);
      if (typeof window.ScrollTrigger !== "undefined") {
        window.ScrollTrigger.refresh();
      }
    });
  }

  /* ============================== Capabilities / Experience / Stack ============================== */

  function renderCapabilities() {
    const grid = getEl("capability-grid");
    if (!grid) return;

    grid.innerHTML = CAPABILITIES.map(
      (cap, idx) => `
      <article class="bento-card bento-card-lift capability-card">
        <span class="capability-index">${String(idx + 1).padStart(2, "0")}</span>
        <h3>${escapeHtml(cap.title)}</h3>
        <p>${escapeHtml(cap.description)}</p>
        <ul class="capability-points">
          ${cap.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
        </ul>
      </article>
    `
    ).join("");
  }

  function renderExperience() {
    const list = getEl("experience-list");
    if (!list) return;

    list.innerHTML = EXPERIENCE.map(
      (item, idx) => `
      <article class="bento-card bento-card-lift experience-card">
        <span class="experience-step">${String(idx + 1).padStart(2, "0")}</span>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.description)}</p>
      </article>
    `
    ).join("");
  }

  function renderSkills() {
    const grid = getEl("skills-grid");
    if (!grid) return;

    grid.innerHTML = SKILL_GROUPS.map(
      (group) => `
      <article class="bento-card bento-card-lift stack-card">
        <h3>${escapeHtml(group.title)}</h3>
        <div class="stack-chips">
          ${group.skills.map((s) => `<span class="stack-chip">${escapeHtml(s)}</span>`).join("")}
        </div>
      </article>
    `
    ).join("");
  }

  /* ============================== Testimonials ============================== */

  function renderStars(rating) {
    const full =
      '<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.2 1.3 6-5.4-3-5.4 3 1.3-6-4.6-4.2 6.1-.6z"/></svg>';
    const empty =
      '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.2 1.3 6-5.4-3-5.4 3 1.3-6-4.6-4.2 6.1-.6z"/></svg>';
    return Array.from({ length: 5 }, (_, i) => (i < rating ? full : empty)).join("");
  }

  function renderTestimonials() {
    const track = getEl("testimonial-track");
    const dots = getEl("testimonial-dots");
    if (!track || !dots) return;

    track.innerHTML = TESTIMONIALS.map(
      (item) => `
      <div class="testimonial-slide" role="group" aria-roledescription="slide">
        <article class="bento-card testimonial-card">
          <p class="testimonial-quote">&ldquo;${escapeHtml(item.quote)}&rdquo;</p>
          <div class="testimonial-footer">
            <div class="testimonial-author">
              <img
                class="testimonial-avatar"
                src="${escapeHtml(resolveAvatarSrc(item))}"
                alt="${escapeHtml(item.name)} profile photo"
                width="48"
                height="48"
                loading="lazy"
                onerror="this.onerror=null;this.src='${generateAvatarDataUri(item.name)}'"
              >
              <div>
                <strong>${escapeHtml(item.name)}</strong>
                <span>${escapeHtml(item.role)} &middot; ${escapeHtml(item.company)}</span>
              </div>
            </div>
            <div class="testimonial-rating" aria-label="${item.rating} out of 5 stars">
              ${renderStars(item.rating)}
            </div>
          </div>
        </article>
      </div>
    `
    ).join("");

    dots.innerHTML = TESTIMONIALS.map(
      (_, idx) => `
      <button
        class="testimonial-dot${idx === 0 ? " is-active" : ""}"
        type="button"
        data-index="${idx}"
        role="tab"
        aria-label="Show review ${idx + 1}"
      ></button>
    `
    ).join("");
  }

  function updateTestimonialPosition() {
    const track = getEl("testimonial-track");
    if (!track) return;
    track.style.transform = `translate3d(-${testimonialIndex * 100}%, 0, 0)`;

    document.querySelectorAll(".testimonial-dot").forEach((dot, idx) => {
      dot.classList.toggle("is-active", idx === testimonialIndex);
    });
  }

  function goToTestimonial(idx) {
    const count = TESTIMONIALS.length;
    testimonialIndex = ((idx % count) + count) % count;
    updateTestimonialPosition();
  }

  function startTestimonialAutoplay() {
    stopTestimonialAutoplay();
    if (prefersReducedMotion() || TESTIMONIALS.length <= 1) return;
    testimonialTimer = window.setInterval(() => {
      goToTestimonial(testimonialIndex + 1);
    }, 6000);
  }

  function stopTestimonialAutoplay() {
    if (testimonialTimer) {
      window.clearInterval(testimonialTimer);
      testimonialTimer = null;
    }
  }

  function initTestimonials() {
    const viewport = getEl("testimonial-viewport");
    const prev = getEl("testimonial-prev");
    const next = getEl("testimonial-next");
    const dots = getEl("testimonial-dots");
    const shell = document.querySelector(".testimonial-shell");
    if (!viewport || !shell) return;

    updateTestimonialPosition();

    prev.addEventListener("click", () => {
      goToTestimonial(testimonialIndex - 1);
      startTestimonialAutoplay();
    });

    next.addEventListener("click", () => {
      goToTestimonial(testimonialIndex + 1);
      startTestimonialAutoplay();
    });

    dots.addEventListener("click", (event) => {
      const dot = event.target.closest("[data-index]");
      if (!dot) return;
      goToTestimonial(Number(dot.dataset.index));
      startTestimonialAutoplay();
    });

    shell.addEventListener("mouseenter", stopTestimonialAutoplay);
    shell.addEventListener("mouseleave", startTestimonialAutoplay);
    shell.addEventListener("focusin", stopTestimonialAutoplay);
    shell.addEventListener("focusout", startTestimonialAutoplay);

    let touchStartX = 0;
    let touchDeltaX = 0;

    viewport.addEventListener(
      "touchstart",
      (event) => {
        touchStartX = event.touches[0].clientX;
        touchDeltaX = 0;
        stopTestimonialAutoplay();
      },
      { passive: true }
    );

    viewport.addEventListener(
      "touchmove",
      (event) => {
        touchDeltaX = event.touches[0].clientX - touchStartX;
      },
      { passive: true }
    );

    viewport.addEventListener("touchend", () => {
      if (Math.abs(touchDeltaX) > 40) {
        goToTestimonial(testimonialIndex + (touchDeltaX < 0 ? 1 : -1));
      }
      startTestimonialAutoplay();
    });

    startTestimonialAutoplay();
  }

  /* ============================== Mobile Menu ============================== */

  function initMenu() {
    const button = getEl("menu-toggle");
    const menu = getEl("mobile-menu");
    if (!button || !menu) return;

    const setOpen = (isOpen) => {
      button.classList.toggle("is-open", isOpen);
      menu.classList.toggle("is-open", isOpen);
      document.body.classList.toggle("menu-open", isOpen);
      button.setAttribute("aria-expanded", String(isOpen));
      button.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
      menu.setAttribute("aria-hidden", String(!isOpen));
    };

    button.addEventListener("click", () => {
      setOpen(!button.classList.contains("is-open"));
    });

    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) setOpen(false);
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setOpen(false);
    });
  }

  /* ============================== Stat Counters ============================== */

  function animateCounter(el) {
    const raw = el.dataset.countTarget || "";
    const match = raw.match(/^(\d+)(.*)$/);
    if (!match) {
      el.textContent = raw;
      return;
    }

    const target = parseInt(match[1], 10);
    const suffix = match[2] || "";
    const duration = 950;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  function initCounters() {
    const targets = document.querySelectorAll("[data-count-target]");
    if (!targets.length || prefersReducedMotion() || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ============================== Bootstrap ============================== */

  function setCurrentYear() {
    const yearEl = getEl("current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  function predecodeStageImages(sectionSelector) {
    const section = document.querySelector(sectionSelector);
    if (!section) return;

    const decodeAll = () => {
      section.querySelectorAll(".stage-slide-img, .work-slide img").forEach((img) => {
        img.loading = "eager";
        if (typeof img.decode === "function") {
          img.decode().catch(() => {});
        }
      });
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            decodeAll();
            observer.disconnect();
          }
        },
        { rootMargin: "800px 0px" }
      );
      observer.observe(section);
    } else {
      decodeAll();
    }
  }

  function initScrollChoreography() {
    registerMotionEngine();

    new ScrollProgressController({
      headerSelector: "#site-header",
      progressBarSelector: "#scroll-progress-bar",
      navLinkSelector: "#nav-links .nav-link",
      sectionSelector: "main > section[id]",
    }).init();

    new ScrollRotateShowcase("[data-scroll-rotate-showcase]").init();

    new StickyFeatureStage("#sakura-sticky-stage", {
      onChapterChange: (idx, _fromClick, isDirectThumb = false) => {
        updateStageVisual(idx, isDirectThumb);
      },
    }).init();

    initWorkStickyStage();

    predecodeStageImages("#server-setups");
    predecodeStageImages("#work");

    new ScrollTextReveal("[data-scroll-text-reveal]").init();
    BentoCard.bindInteractive(document);
    BentoCard.initScrollDepth();
    EditorialReveal.init();

    const refreshTriggers = () => {
      if (typeof window.ScrollTrigger !== "undefined") {
        window.ScrollTrigger.refresh();
      }
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refreshTriggers);
    }
    window.addEventListener("load", refreshTriggers, { once: true });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderNav();
    renderHero();
    renderServerSetups();
    renderDiscordSetups();
    renderFilters();
    renderProjects();
    renderCapabilities();
    renderExperience();
    renderSkills();
    renderTestimonials();

    initFilters();
    initMenu();
    initLightbox();
    initTestimonials();
    initCounters();
    setCurrentYear();

    initScrollChoreography();
  });
})();
