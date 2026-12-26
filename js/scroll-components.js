/* ==========================================================================
   Reusable Scroll Choreography Components
   - ScrollProgressController: Top progress hairline + live active nav spy
   - ScrollRotateShowcase: Scrubbed 3D perspective tilt, scale & depth parallax
   - StickyFeatureStage: Pinned scrollytelling stage with scrubbed 3D motion
   - ScrollTextReveal: Progressive word-by-word luminance reveal on scroll
   - BentoCard: Tactile hover spotlight + subtle scroll parallax
   Uses GSAP + ScrollTrigger when available, strictly animates GPU-composited
   properties (transform, opacity), and fully respects prefers-reduced-motion.
   ========================================================================== */

(function (global) {
  "use strict";

  const REDUCED_MOTION_QUERY = window.matchMedia("(prefers-reduced-motion: reduce)");
  const MOBILE_QUERY = window.matchMedia("(max-width: 900px)");

  function prefersReducedMotion() {
    return REDUCED_MOTION_QUERY.matches;
  }

  function hasGSAP() {
    return typeof global.gsap !== "undefined" && typeof global.ScrollTrigger !== "undefined";
  }

  function registerMotionEngine() {
    if (hasGSAP()) {
      global.gsap.registerPlugin(global.ScrollTrigger);
      global.ScrollTrigger.config({ ignoreMobileResize: true });
    }
  }

  /* ------------------------------------------------------------------------
     1. ScrollProgressController
     Drives the 2px scaleX progress hairline & active section nav highlight.
     ------------------------------------------------------------------------ */
  class ScrollProgressController {
    constructor({ headerSelector, progressBarSelector, navLinkSelector, sectionSelector }) {
      this.header = document.querySelector(headerSelector);
      this.progressBar = document.querySelector(progressBarSelector);
      this.navLinks = Array.from(document.querySelectorAll(navLinkSelector));
      this.sections = Array.from(document.querySelectorAll(sectionSelector));
      this.rafId = null;
      this.currentActiveId = null;
    }

    init() {
      const update = () => {
        this.rafId = null;
        const scrollY = window.scrollY;
        const maxScroll = Math.max(
          document.documentElement.scrollHeight - window.innerHeight,
          1
        );
        const progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);

        if (this.header) {
          this.header.classList.toggle("is-scrolled", scrollY > 18);
        }

        if (this.progressBar) {
          this.progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
        }

        this.updateActiveSection(scrollY);
      };

      const requestUpdate = () => {
        if (!this.rafId) {
          this.rafId = requestAnimationFrame(update);
        }
      };

      update();
      window.addEventListener("scroll", requestUpdate, { passive: true });
      window.addEventListener("resize", requestUpdate, { passive: true });
    }

    updateActiveSection(scrollY) {
      if (!this.sections.length || !this.navLinks.length) return;
      const anchorOffset = window.innerHeight * 0.32;
      let activeId = null;

      for (let i = 0; i < this.sections.length; i += 1) {
        const sec = this.sections[i];
        const top = sec.offsetTop - anchorOffset;
        if (scrollY >= top) {
          activeId = sec.id;
        }
      }

      if (activeId === this.currentActiveId) return;
      this.currentActiveId = activeId;

      this.navLinks.forEach((link) => {
        const href = link.getAttribute("href") || "";
        const isActive = Boolean(activeId && href === `#${activeId}`);
        link.classList.toggle("is-active", isActive);
        if (isActive) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. ScrollRotateShowcase
     Scrubs 3D perspective tilt (rotateX / rotateY / rotateZ), scale, and
     layered parallax depth smoothly tied to scroll position.
     ------------------------------------------------------------------------ */
  class ScrollRotateShowcase {
    constructor(selector) {
      this.elements = Array.from(document.querySelectorAll(selector));
    }

    init() {
      if (!this.elements.length || prefersReducedMotion()) {
        this.elements.forEach((el) => {
          el.style.transform = "none";
          el.style.opacity = "1";
        });
        return;
      }

      const isMobile = MOBILE_QUERY.matches;

      this.elements.forEach((el) => {
        const startRotateX = parseFloat(el.dataset.rotateX ?? (isMobile ? "5" : "14"));
        const endRotateX = parseFloat(el.dataset.rotateXEnd ?? (isMobile ? "-2" : "-5"));
        const startRotateY = parseFloat(el.dataset.rotateY ?? (isMobile ? "0" : "-4"));
        const endRotateY = parseFloat(el.dataset.rotateYEnd ?? (isMobile ? "0" : "4"));
        const startRotateZ = parseFloat(el.dataset.rotateZ ?? (isMobile ? "0" : "-0.8"));
        const endRotateZ = parseFloat(el.dataset.rotateZEnd ?? (isMobile ? "0" : "0.8"));
        const startScale = parseFloat(el.dataset.scaleStart ?? (isMobile ? "0.97" : "0.93"));
        const peakScale = parseFloat(el.dataset.scalePeak ?? "1");
        const yOffset = parseFloat(el.dataset.parallaxY ?? (isMobile ? "14" : "32"));
        const triggerEl = el.closest("[data-showcase-trigger]") || el;

        if (hasGSAP()) {
          const tl = global.gsap.timeline({
            scrollTrigger: {
              trigger: triggerEl,
              start: "top 92%",
              end: "bottom 15%",
              scrub: 0.2,
            },
          });

          tl.fromTo(
            el,
            {
              rotateX: startRotateX,
              rotateY: startRotateY,
              rotateZ: startRotateZ,
              scale: startScale,
              y: yOffset,
              transformPerspective: 1400,
              transformOrigin: "center center",
            },
            {
              rotateX: 0,
              rotateY: 0,
              rotateZ: 0,
              scale: peakScale,
              y: 0,
              duration: 0.5,
              ease: "none",
            }
          ).to(el, {
            rotateX: endRotateX,
            rotateY: endRotateY,
            rotateZ: endRotateZ,
            scale: isMobile ? 0.98 : 0.96,
            y: -yOffset * 0.5,
            duration: 0.5,
            ease: "none",
          });

          // Subtle depth layer inside showcase if present
          const depthLayer = el.querySelector("[data-showcase-depth]");
          if (depthLayer && !isMobile) {
            global.gsap.fromTo(
              depthLayer,
              { y: 18 },
              {
                y: -18,
                ease: "none",
                scrollTrigger: {
                  trigger: triggerEl,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.2,
                },
              }
            );
          }
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. StickyFeatureStage
     Sticky scrollytelling showcase: locks the visual frame in the viewport
     while narrative chapters scroll past, smoothly scrubbing 3D rotation
     and swapping active screenshot + telemetry state.
     ------------------------------------------------------------------------ */
  class StickyFeatureStage {
    constructor(containerSelector, options = {}) {
      this.root = document.querySelector(containerSelector);
      this.onChapterChange = options.onChapterChange || (() => {});
      this.syncThumbToChapter = Boolean(options.syncThumbToChapter);
      this.activeIndex = -1;
      this.manualLock = false;
      this.manualLockMode = null;
      this.lockedScrollY = 0;
      this.manualLockTimer = null;
      this.triggers = [];
      this.tweens = [];
      this.rafId = null;
      this.cleanupFns = [];
    }

    clearManualLock() {
      this.manualLock = false;
      this.manualLockMode = null;
      window.clearTimeout(this.manualLockTimer);
      this.manualLockTimer = null;
    }

    destroy() {
      this.clearManualLock();
      if (this.rafId !== null) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      this.cleanupFns.forEach((fn) => fn());
      this.cleanupFns = [];
      this.triggers.forEach((tr) => tr.kill());
      this.tweens.forEach((tw) => tw.kill());
      this.triggers = [];
      this.tweens = [];
    }

    init() {
      if (!this.root) return;

      const visualCol = this.root.querySelector(".stage-visual-col");
      const stageInner = this.root.querySelector("[data-sticky-tilt]");
      const chapters = Array.from(this.root.querySelectorAll("[data-stage-chapter]"));
      const progressFill = this.root.querySelector("[data-stage-progress]");
      const thumbButtons = Array.from(this.root.querySelectorAll("[data-stage-thumb]"));

      if (!chapters.length) return;

      const getFocalY = () => {
        if (!MOBILE_QUERY.matches && visualCol) {
          const colRect = visualCol.getBoundingClientRect();
          if (colRect.height > 0) {
            return colRect.top + colRect.height * 0.48;
          }
        }
        return window.innerHeight * 0.42;
      };

      const findAlignedChapterIndex = () => {
        const focalY = getFocalY();
        let bestIdx = 0;
        let bestDist = Infinity;

        for (let i = 0; i < chapters.length; i += 1) {
          const rect = chapters[i].getBoundingClientRect();
          let dist = 0;
          if (focalY < rect.top) {
            dist = rect.top - focalY;
          } else if (focalY > rect.bottom) {
            dist = focalY - rect.bottom;
          }
          if (dist === 0) return i;
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = i;
          }
        }

        return bestIdx;
      };

      const setManualHold = () => {
        window.clearTimeout(this.manualLockTimer);
        this.manualLock = true;
        this.manualLockMode = "hold";
        this.lockedScrollY = window.scrollY;
      };

      const setManualJump = () => {
        window.clearTimeout(this.manualLockTimer);
        this.manualLock = true;
        this.manualLockMode = "jump";
        this.manualLockTimer = window.setTimeout(() => {
          this.clearManualLock();
          syncFromScroll();
        }, 900);
      };

      const activateChapter = (index, fromUserClick = false, lockMode = null) => {
        if (fromUserClick) {
          if (lockMode === "jump") {
            setManualJump();
          } else if (lockMode === "hold") {
            setManualHold();
          }
        }

        if (!fromUserClick && index === this.activeIndex) return;

        this.activeIndex = index;
        chapters.forEach((chapter, idx) => {
          chapter.classList.toggle("is-active", idx === index);
        });
        this.onChapterChange(index, fromUserClick, false);
      };

      const syncFromScroll = () => {
        this.rafId = null;

        if (this.manualLock) {
          if (this.manualLockMode === "hold") {
            if (Math.abs(window.scrollY - this.lockedScrollY) > 48) {
              this.clearManualLock();
            } else {
              return;
            }
          } else {
            return;
          }
        }

        const nextIdx = findAlignedChapterIndex();
        if (nextIdx !== this.activeIndex) {
          activateChapter(nextIdx, false);
        }
      };

      const requestSync = () => {
        if (this.rafId === null) {
          this.rafId = requestAnimationFrame(syncFromScroll);
        }
      };

      const onUserScrollIntent = () => {
        if (this.manualLock && this.manualLockMode === "jump") {
          this.clearManualLock();
          requestSync();
        }
      };

      // Allow clicking chapter cards directly to focus their view
      chapters.forEach((chapter, idx) => {
        chapter.addEventListener("click", (event) => {
          if (event.target.closest("a")) return;
          activateChapter(idx, true, "hold");
        });
      });

      // Allow clicking thumbnails/quick-jump tabs to inspect any slide
      thumbButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const itemIndex = Number(btn.dataset.stageThumb);
          if (this.syncThumbToChapter) {
            const targetChapter = chapters[itemIndex];
            if (targetChapter && !MOBILE_QUERY.matches) {
              activateChapter(itemIndex, true, "jump");
              const targetRect = targetChapter.getBoundingClientRect();
              const targetCenter = targetRect.top + targetRect.height * 0.5;
              const desiredCenter = getFocalY();
              window.scrollTo({
                top: Math.max(0, window.scrollY + (targetCenter - desiredCenter)),
                behavior: prefersReducedMotion() ? "auto" : "smooth",
              });
            } else {
              activateChapter(itemIndex, true, "hold");
            }
          } else {
            setManualHold();
            this.onChapterChange(itemIndex, true, true);
          }
        });
      });

      window.addEventListener("scroll", requestSync, { passive: true });
      window.addEventListener("resize", requestSync, { passive: true });
      window.addEventListener("wheel", onUserScrollIntent, { passive: true });
      window.addEventListener("touchstart", onUserScrollIntent, { passive: true });
      this.cleanupFns.push(() => {
        window.removeEventListener("scroll", requestSync);
        window.removeEventListener("resize", requestSync);
        window.removeEventListener("wheel", onUserScrollIntent);
        window.removeEventListener("touchstart", onUserScrollIntent);
      });

      // Immediately sync active chapter to current scroll position
      syncFromScroll();

      if (prefersReducedMotion()) {
        chapters.forEach((ch) => ch.classList.add("is-visible"));
        return;
      }

      const isMobile = MOBILE_QUERY.matches;

      if (hasGSAP()) {
        // Scrubbed 3D rotation & scale across the entire sticky section
        if (stageInner && !isMobile) {
          const tiltTween = global.gsap.fromTo(
            stageInner,
            {
              rotateY: -6.5,
              rotateX: 4.5,
              rotateZ: -0.5,
              scale: 0.965,
              transformPerspective: 1500,
            },
            {
              rotateY: 5.5,
              rotateX: -2.5,
              rotateZ: 0.5,
              scale: 1.01,
              ease: "none",
              scrollTrigger: {
                trigger: this.root,
                start: "top 75%",
                end: "bottom 25%",
                scrub: 0.15,
              },
            }
          );
          this.tweens.push(tiltTween);
          if (tiltTween.scrollTrigger) this.triggers.push(tiltTween.scrollTrigger);
        }

        // Scrubbed progress rail inside the stage
        if (progressFill) {
          const railTween = global.gsap.fromTo(
            progressFill,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: this.root,
                start: "top 30%",
                end: "bottom 70%",
                scrub: true,
              },
            }
          );
          this.tweens.push(railTween);
          if (railTween.scrollTrigger) this.triggers.push(railTween.scrollTrigger);
        }
      }
    }
  }

  /* ------------------------------------------------------------------------
     4. ScrollTextReveal
     Progressive word-by-word opacity & luminance reveal tied to scroll.
     ------------------------------------------------------------------------ */
  class ScrollTextReveal {
    constructor(selector) {
      this.elements = Array.from(document.querySelectorAll(selector));
    }

    init() {
      if (!this.elements.length) return;

      if (prefersReducedMotion()) {
        this.elements.forEach((el) => el.classList.add("is-revealed"));
        return;
      }

      this.elements.forEach((el) => {
        const words = this.splitIntoWordSpans(el);
        if (!words.length) return;

        if (hasGSAP()) {
          global.gsap.fromTo(
            words,
            { opacity: 0.18 },
            {
              opacity: 1,
              stagger: 0.06,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top 84%",
                end: "bottom 46%",
                scrub: 0.2,
              },
            }
          );
        } else {
          // Graceful fallback without GSAP
          words.forEach((w) => {
            w.style.opacity = "1";
          });
        }
      });
    }

    splitIntoWordSpans(element) {
      const text = element.textContent.trim();
      if (!text) return [];
      const tokens = text.split(/\s+/);
      element.setAttribute("aria-label", text);
      element.innerHTML = tokens
        .map(
          (word) =>
            `<span class="reveal-word" aria-hidden="true">${word.replace(
              /[&<>"']/g,
              (c) =>
                ({
                  "&": "&amp;",
                  "<": "&lt;",
                  ">": "&gt;",
                  '"': "&quot;",
                  "'": "&#039;",
                }[c])
            )}</span>`
        )
        .join(" ");
      return Array.from(element.querySelectorAll(".reveal-word"));
    }
  }

  /* ------------------------------------------------------------------------
     5. BentoCard
     Tactile hover sheen & scroll-linked entrance / subtle depth stagger.
     ------------------------------------------------------------------------ */
  class BentoCard {
    static bindInteractive(root = document) {
      const cards = Array.from(root.querySelectorAll(".bento-card"));
      if (!cards.length) return;

      const allowPointerFX =
        !prefersReducedMotion() &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches;

      cards.forEach((card) => {
        if (card.dataset.bentoBound === "true") return;
        card.dataset.bentoBound = "true";

        if (allowPointerFX) {
          card.addEventListener("pointermove", (event) => {
            const rect = card.getBoundingClientRect();
            const x = ((event.clientX - rect.left) / rect.width) * 100;
            const y = ((event.clientY - rect.top) / rect.height) * 100;
            card.style.setProperty("--spot-x", `${x.toFixed(1)}%`);
            card.style.setProperty("--spot-y", `${y.toFixed(1)}%`);
          });
        }
      });
    }

    static initScrollDepth() {
      const grids = Array.from(document.querySelectorAll("[data-bento-reveal]"));
      if (!grids.length) return;

      if (prefersReducedMotion()) {
        grids.forEach((grid) => {
          grid.querySelectorAll(".bento-card").forEach((c) => {
            c.style.opacity = "1";
            c.style.transform = "none";
          });
        });
        return;
      }

      if (hasGSAP()) {
        grids.forEach((grid) => {
          const cards = Array.from(grid.querySelectorAll(".bento-card"));
          if (!cards.length) return;

          global.gsap.fromTo(
            cards,
            { opacity: 0, y: 28, scale: 0.985 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.72,
              stagger: 0.065,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: grid,
                start: "top 86%",
                once: true,
              },
            }
          );
        });
      }
    }
  }

  /* ------------------------------------------------------------------------
     6. EditorialReveal
     Clean Apple-style section header entrance (strictly transform + opacity).
     ------------------------------------------------------------------------ */
  class EditorialReveal {
    static init() {
      const targets = Array.from(document.querySelectorAll("[data-editorial-reveal]"));
      if (!targets.length) return;

      if (prefersReducedMotion()) {
        targets.forEach((el) => {
          el.style.opacity = "1";
          el.style.transform = "none";
        });
        return;
      }

      if (hasGSAP()) {
        targets.forEach((el) => {
          global.gsap.fromTo(
            el,
            { opacity: 0, y: 26 },
            {
              opacity: 1,
              y: 0,
              duration: 0.78,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
            }
          );
        });
      }
    }
  }

  global.ScrollComponents = {
    registerMotionEngine,
    prefersReducedMotion,
    ScrollProgressController,
    ScrollRotateShowcase,
    StickyFeatureStage,
    ScrollTextReveal,
    BentoCard,
    EditorialReveal,
  };
})(window);
