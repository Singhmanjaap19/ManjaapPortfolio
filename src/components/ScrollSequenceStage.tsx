"use client";

import { useEffect, useRef } from "react";

const TOTAL_FRAMES = 120;
const FRAME_DIR = "/frames";
const PRELOAD_CONCURRENCY = 8;
const FRAME_SMOOTHING_SPEED = 9.5;
const WHEEL_SMOOTHING_SPEED = 6.2;

interface ScrollSequenceStageProps {
  onRegisterScrollTo?: (fn: (targetId: string) => void) => void;
  isModalOpen: boolean;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};

function buildLoadOrder(total: number): number[] {
  const seen = new Set([0]);
  const order = [0];
  const strides = [16, 8, 4, 2, 1];

  for (const stride of strides) {
    for (let i = 0; i < total; i += stride) {
      if (!seen.has(i)) {
        seen.add(i);
        order.push(i);
      }
    }
  }
  return order;
}

export function ScrollSequenceStage({
  onRegisterScrollTo,
  isModalOpen,
}: ScrollSequenceStageProps) {
  const stageRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const beat1Ref = useRef<HTMLDivElement | null>(null);
  const beat2Ref = useRef<HTMLDivElement | null>(null);
  const beat3Ref = useRef<HTMLDivElement | null>(null);
  const chapterPillRef = useRef<HTMLSpanElement | null>(null);
  const scrollCueRef = useRef<HTMLDivElement | null>(null);
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const modalOpenRef = useRef(isModalOpen);
  const scrollToIdRef = useRef<(id: string) => void>((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  });

  useEffect(() => {
    modalOpenRef.current = isModalOpen;
  }, [isModalOpen]);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const frames: Array<ImageBitmap | HTMLImageElement | null> = new Array(
      TOTAL_FRAMES
    ).fill(null);

    let targetProgress = 0;
    let currentProgress = 0;
    let lastDrawnExact = -1;
    let needsRedraw = true;
    let canvasWidth = 0;
    let canvasHeight = 0;
    let lastFrameTime = performance.now();
    let rafId = 0;
    let cancelled = false;

    let smoothScrollActive = false;
    let smoothScrollTarget = window.scrollY;
    let smoothScrollCurrent = window.scrollY;
    let lastProgrammaticY = window.scrollY;

    const frameUrl = (index: number) =>
      `${FRAME_DIR}/ezgif-frame-${String(index + 1).padStart(3, "0")}.jpg?v=8`;

    const loadSingleFrame = (index: number) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.decoding = "async";
        img.src = frameUrl(index);

        const finishWithImage = async () => {
          if (cancelled) {
            resolve();
            return;
          }

          if (typeof img.decode === "function") {
            try {
              await img.decode();
            } catch {
              // Fall back to raw element if decode rejects
            }
          }

          if (typeof createImageBitmap === "function") {
            try {
              frames[index] = await createImageBitmap(img);
              needsRedraw = true;
              resolve();
              return;
            } catch {
              // Fall back to HTMLImageElement
            }
          }

          frames[index] = img;
          needsRedraw = true;
          resolve();
        };

        img.addEventListener("load", finishWithImage, { once: true });
        img.addEventListener("error", () => resolve(), { once: true });
      });

    const preloadFrames = async () => {
      await loadSingleFrame(0);
      const queue = buildLoadOrder(TOTAL_FRAMES).slice(1);
      let cursor = 0;

      const worker = async () => {
        while (cursor < queue.length && !cancelled) {
          const idx = queue[cursor++];
          await loadSingleFrame(idx);
        }
      };

      await Promise.all(
        Array.from({ length: PRELOAD_CONCURRENCY }, () => worker())
      );
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(1, rect.width || window.innerWidth);
      const height = Math.max(1, rect.height || window.innerHeight - 84);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvasWidth = canvas.width;
      canvasHeight = canvas.height;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      needsRedraw = true;
    };

    const getNearestLoadedIndex = (targetIndex: number) => {
      if (frames[targetIndex]) return targetIndex;
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const prev = targetIndex - offset;
        if (prev >= 0 && frames[prev]) return prev;
        const next = targetIndex + offset;
        if (next < TOTAL_FRAMES && frames[next]) return next;
      }
      return -1;
    };

    const drawCoverFrame = (
      source: ImageBitmap | HTMLImageElement | null,
      alpha: number
    ) => {
      if (!source) return;
      const sourceW =
        source instanceof HTMLImageElement ? source.naturalWidth : source.width;
      const sourceH =
        source instanceof HTMLImageElement
          ? source.naturalHeight
          : source.height;
      if (!sourceW || !sourceH) return;

      const scale = Math.max(canvasWidth / sourceW, canvasHeight / sourceH);
      const drawW = sourceW * scale;
      const drawH = sourceH * scale;
      const drawX = (canvasWidth - drawW) * 0.5;
      const anchorY = drawH > canvasHeight ? 0 : 0.35;
      const drawY = (canvasHeight - drawH) * anchorY;

      ctx.globalAlpha = alpha;
      ctx.drawImage(source, drawX, drawY, drawW, drawH);
    };

    const renderExactFrame = (exactFrame: number) => {
      const idxA = clamp(Math.floor(exactFrame), 0, TOTAL_FRAMES - 1);
      const idxB = clamp(idxA + 1, 0, TOTAL_FRAMES - 1);
      const blend = exactFrame - idxA;

      const loadedA = getNearestLoadedIndex(idxA);
      if (loadedA === -1) return;

      ctx.globalAlpha = 1;
      ctx.fillStyle = "#d0cbc4";
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      drawCoverFrame(frames[loadedA], 1);
      if (idxB !== idxA && blend > 0.01 && frames[idxB]) {
        drawCoverFrame(frames[idxB], blend);
      }

      ctx.globalAlpha = 1;
      lastDrawnExact = exactFrame;
    };

    const applyBeatTransform = (
      el: HTMLDivElement | null,
      opacity: number,
      shiftY: number
    ) => {
      if (!el) return;
      el.style.opacity = opacity.toFixed(4);
      el.style.transform = `translate3d(0, ${shiftY.toFixed(2)}px, 0)`;
      el.style.pointerEvents = opacity > 0.25 ? "auto" : "none";
    };

    const updateStageChoreography = (progress: number) => {
      const b1FadeOut = 1 - smoothstep(0.22, 0.34, progress);
      const b1Shift = -22 * smoothstep(0.22, 0.34, progress);
      applyBeatTransform(beat1Ref.current, b1FadeOut, b1Shift);

      const b2In = smoothstep(0.3, 0.42, progress);
      const b2Out = 1 - smoothstep(0.6, 0.72, progress);
      const b2Opacity = Math.min(b2In, b2Out);
      const b2Shift = (1 - b2In) * 24 - (1 - b2Out) * 20;
      applyBeatTransform(beat2Ref.current, b2Opacity, b2Shift);

      const b3In = smoothstep(0.68, 0.8, progress);
      const b3Shift = (1 - b3In) * 24;
      applyBeatTransform(beat3Ref.current, b3In, b3Shift);

      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleX(${clamp(progress, 0, 1).toFixed(4)})`;
      }
      if (scrollCueRef.current) {
        scrollCueRef.current.style.opacity = (
          1 - smoothstep(0.02, 0.14, progress)
        ).toFixed(3);
      }
      if (chapterPillRef.current) {
        if (progress < 0.33) {
          chapterPillRef.current.textContent = "01 · Profile";
        } else if (progress < 0.7) {
          chapterPillRef.current.textContent = "02 · Focus";
        } else {
          chapterPillRef.current.textContent = "03 · Craft";
        }
      }
    };

    const updateScrollTarget = () => {
      const stageTop = stage.offsetTop;
      const maxScroll = Math.max(1, stage.offsetHeight - window.innerHeight);
      targetProgress = clamp((window.scrollY - stageTop) / maxScroll, 0, 1);
    };

    const getMaxDocScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const scrollToTargetId = (targetId: string) => {
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;
      const offset = targetId === "scroll-stage" ? 0 : 78;
      const top =
        targetId === "scroll-stage"
          ? 0
          : targetEl.getBoundingClientRect().top + window.scrollY - offset;

      smoothScrollCurrent = window.scrollY;
      lastProgrammaticY = window.scrollY;
      smoothScrollTarget = clamp(top, 0, getMaxDocScroll());
      smoothScrollActive = true;
    };

    scrollToIdRef.current = scrollToTargetId;
    if (onRegisterScrollTo) {
      onRegisterScrollTo(scrollToTargetId);
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const handleWheel = (event: WheelEvent) => {
      if (prefersReducedMotion || event.ctrlKey || modalOpenRef.current) return;

      let delta = event.deltaY;
      if (event.deltaMode === 1) delta *= 16;
      else if (event.deltaMode === 2) delta *= window.innerHeight;

      event.preventDefault();
      if (!smoothScrollActive) {
        smoothScrollCurrent = window.scrollY;
        smoothScrollTarget = window.scrollY;
        smoothScrollActive = true;
      }
      smoothScrollTarget = clamp(
        smoothScrollTarget + delta,
        0,
        getMaxDocScroll()
      );
    };

    const handleScroll = () => {
      if (
        !smoothScrollActive ||
        Math.abs(window.scrollY - lastProgrammaticY) > 6
      ) {
        smoothScrollCurrent = window.scrollY;
        smoothScrollTarget = window.scrollY;
        smoothScrollActive = false;
      }
      updateScrollTarget();
    };

    const tick = (now: number) => {
      if (cancelled) return;
      const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
      lastFrameTime = now;

      if (smoothScrollActive) {
        const scrollDiff = smoothScrollTarget - smoothScrollCurrent;
        if (Math.abs(scrollDiff) > 0.35) {
          const scrollFactor = 1 - Math.exp(-WHEEL_SMOOTHING_SPEED * dt);
          smoothScrollCurrent += scrollDiff * scrollFactor;
        } else {
          smoothScrollCurrent = smoothScrollTarget;
          smoothScrollActive = false;
        }

        lastProgrammaticY = smoothScrollCurrent;
        window.scrollTo(0, smoothScrollCurrent);
        updateScrollTarget();
      }

      const progressDiff = targetProgress - currentProgress;
      if (Math.abs(progressDiff) > 0.00005) {
        const frameFactor = 1 - Math.exp(-FRAME_SMOOTHING_SPEED * dt);
        currentProgress += progressDiff * frameFactor;
      } else {
        currentProgress = targetProgress;
      }

      updateStageChoreography(currentProgress);

      const exactFrame = currentProgress * (TOTAL_FRAMES - 1);
      if (needsRedraw || Math.abs(exactFrame - lastDrawnExact) > 0.0008) {
        needsRedraw = false;
        renderExactFrame(exactFrame);
      }

      rafId = requestAnimationFrame(tick);
    };

    const handleResize = () => {
      resizeCanvas();
      updateScrollTarget();
    };

    resizeCanvas();
    updateScrollTarget();
    currentProgress = targetProgress;
    updateStageChoreography(currentProgress);

    window.addEventListener("resize", handleResize);
    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("scroll", handleScroll, { passive: true });

    preloadFrames();
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("scroll", handleScroll);
      for (const frame of frames) {
        if (frame && "close" in frame && typeof frame.close === "function") {
          frame.close();
        }
      }
    };
  }, [onRegisterScrollTo]);

  return (
    <section
      id="scroll-stage"
      ref={stageRef}
      className="scroll-stage"
      aria-label="Interactive scroll animation"
    >
      <div className="scroll-stage__sticky">
        <canvas ref={canvasRef} className="scroll-stage__canvas" />

        {/* Beat 1: Side Profile */}
        <div ref={beat1Ref} className="stage-beat stage-beat--1">
          <div className="beat-copy">
            <span className="beat-eyebrow beat-eyebrow--highlight">
              <span className="status-dot" aria-hidden="true" />
              <span>Python Intern &middot; UI/UX &amp; Web</span>
            </span>
            <h1 className="beat-title">
              Hello, I’m <em>Manjaap Singh.</em>
            </h1>
            <p className="beat-desc">
              Dual-track software builder — Python Developer Intern in
              industry and freelance modern web creator.
            </p>
            <div className="beat-track-links">
              <a
                href="#experience"
                className="beat-track-pill beat-track-pill--industry"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToIdRef.current("experience");
                }}
              >
                <span className="status-dot" aria-hidden="true" />
                <span>Industry Role &darr;</span>
              </a>
              <a
                href="#freelance"
                className="beat-track-pill beat-track-pill--freelance"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToIdRef.current("freelance");
                }}
              >
                <span>Freelance Skills &darr;</span>
              </a>
            </div>
          </div>

          {/* Right Side: Separated Industry & Freelance Cards */}
          <aside className="beat-dual-cards" aria-label="Industry and Freelance summary">
            <div className="beat-split-card beat-split-card--industry">
              <div className="beat-split-card__head">
                <span className="beat-split-tag beat-split-tag--industry">
                  <span className="status-dot" aria-hidden="true" />
                  Industry
                </span>
                <span className="beat-split-sub">Internship</span>
              </div>
              <h2 className="beat-split-card__title">Suvrin Technologies</h2>
              <p className="beat-split-card__role">
                Python Developer Intern &middot; Software Dev
              </p>
              <div className="beat-split-pills">
                <span>Web Apps</span>
                <span>Odoo</span>
                <span>REST APIs</span>
                <span>Automation</span>
              </div>
            </div>

            <div className="beat-split-card beat-split-card--freelance">
              <div className="beat-split-card__head">
                <span className="beat-split-tag beat-split-tag--freelance">
                  <span className="freelance-dot" aria-hidden="true" />
                  Freelance
                </span>
                <span className="beat-split-sub">Core Skills</span>
              </div>
              <h2 className="beat-split-card__title">Modern Web Studio</h2>
              <div className="beat-split-pills beat-split-pills--colorful">
                <span className="skill-tint--uiux">UI/UX</span>
                <span className="skill-tint--web">Making Websites</span>
                <span className="skill-tint--testing">Testing</span>
                <span className="skill-tint--seo">SEO</span>
              </div>
              <p className="beat-split-card__note beat-split-card__note--highlight">
                <span className="progress-dot" aria-hidden="true" />
                <span>
                  Active Client: <strong>Makeup Artist Site</strong> (In Progress)
                </span>
              </p>
            </div>
          </aside>
        </div>

        {/* Beat 2: Adjusting Glasses */}
        <div ref={beat2Ref} className="stage-beat stage-beat--2">
          <div className="beat-copy">
            <span className="beat-eyebrow">01 / Sharp Focus</span>
            <h2 className="beat-title">
              Obsessed with clean <em>code</em> &amp; craft.
            </h2>
            <p className="beat-desc">
              From resilient API integrations and data handling to 120fps web
              motion, clarity drives every build.
            </p>
          </div>

          <aside className="beat-card" aria-label="Core focus areas">
            <span className="beat-card__label">Current Role</span>
            <ul className="beat-card__list">
              <li>
                <span>Company</span>
                <strong>Suvrin Tech</strong>
              </li>
              <li>
                <span>Position</span>
                <strong>Python Intern</strong>
              </li>
              <li>
                <span>Track</span>
                <strong>Software Dev</strong>
              </li>
            </ul>
          </aside>
        </div>

        {/* Beat 3: Smiling Straight Ahead */}
        <div ref={beat3Ref} className="stage-beat stage-beat--3">
          <div className="beat-copy">
            <span className="beat-eyebrow">02 / Software Craft</span>
            <h2 className="beat-title">
              Where backend logic meets <em>design.</em>
            </h2>
            <p className="beat-desc">
              Scroll down to explore my internship at Suvrin Technologies,
              technical stack, and selected builds.
            </p>
            <div className="beat-mobile-actions">
              <a
                href="#experience"
                className="btn btn--primary btn--sm"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToIdRef.current("experience");
                }}
              >
                Internship &amp; Work &darr;
              </a>
              <a
                href="#contact"
                className="btn btn--ghost btn--sm"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToIdRef.current("contact");
                }}
              >
                Get in Touch
              </a>
            </div>
          </div>

          <aside className="beat-card beat-card--cta">
            <div className="beat-availability">
              <span className="status-pill__dot" />
              <span>Open for Modern Web</span>
            </div>
            <p className="beat-card__note">
              Suvrin Intern &middot; Freelance UI/UX &amp; Web
            </p>
            <div className="beat-card__actions">
              <a
                href="#freelance"
                className="btn btn--primary btn--sm"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToIdRef.current("freelance");
                }}
              >
                Freelance &amp; Work &darr;
              </a>
              <a
                href="#experience"
                className="btn btn--ghost btn--sm"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToIdRef.current("experience");
                }}
              >
                Experience
              </a>
            </div>
          </aside>
        </div>

        {/* Bottom-Left Chapter & Progress Rail */}
        <div className="stage-footer">
          <div className="stage-meta-row">
            <span ref={chapterPillRef} className="stage-chapter-pill">
              01 &middot; Profile
            </span>
            <div ref={scrollCueRef} className="stage-scroll-cue">
              <span>Scroll to animate</span>
              <span className="stage-scroll-cue__line" />
            </div>
          </div>
          <div className="stage-progress" aria-hidden="true">
            <div ref={progressFillRef} className="stage-progress__fill" />
          </div>
        </div>
      </div>
    </section>
  );
}
