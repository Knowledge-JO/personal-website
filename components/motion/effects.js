"use client";
import { gsap, ScrollTrigger, SplitText, hasFinePointer } from "./gsap";
import { UNDERLINES } from "./paths";

/*
 * Page-wide effects driven by data attributes, so section components only mark
 * up their HTML. Every function runs inside a gsap.context, which undoes its
 * tweens, triggers and splits when the route changes.
 *
 *   data-text-reveal="chars|lines"   reveal on page load, in DOM order
 *   data-scroll-reveal="chars|lines|block"  reveal at "top 85%"
 *   data-draw-line ="hover|always"   hand-drawn underline (hover: on its link)
 *   data-font-weight-hover data-rest="700" data-near="200"  weight follows cursor
 *   data-page-theme="dark"           page turns night green while in view
 */

const SPLIT_BASE = { mask: "lines", linesClass: "line", charsClass: "char" };

function split(el, mode) {
  const type = mode === "chars" ? "lines,words,chars" : "lines";
  const instance = SplitText.create(el, { ...SPLIT_BASE, type });
  el.__chars = instance.chars;
  return instance;
}

function revealTween(el, instance, mode, extra = {}) {
  const targets = mode === "chars" ? instance.chars : instance.lines;
  return gsap.fromTo(
    targets,
    { yPercent: 135 },
    {
      yPercent: 0,
      duration: 1,
      ease: "expo.out",
      stagger: mode === "chars" ? 0.0175 : 0.07,
      ...extra,
    },
  );
}

/** Reveals for text already on screen when the page appears. */
export function initLoadReveals(delay = 0) {
  const els = gsap.utils.toArray("[data-text-reveal]");
  els.forEach((el, i) => {
    const mode = el.dataset.textReveal || "lines";
    const instance = split(el, mode);
    gsap.set(el, { visibility: "visible" });
    revealTween(el, instance, mode, { delay: delay + i * 0.12 });
  });
}

/** Reveals for text and blocks further down, played when they scroll in. */
export function initScrollReveals() {
  gsap.utils.toArray("[data-scroll-reveal]").forEach((el) => {
    const mode = el.dataset.scrollReveal || "lines";
    if (mode === "block") {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 40 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        },
      );
      return;
    }
    const instance = split(el, mode);
    gsap.set(el, { visibility: "visible" });
    revealTween(el, instance, mode, {
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
    });
  });
}

/** Hand-drawn underlines. Each gets one of six original strokes at random. */
export function initDrawLines() {
  gsap.utils.toArray("[data-draw-line]").forEach((el, i) => {
    if (el.querySelector(":scope > .drawLine")) return;
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 310 40");
    svg.setAttribute("preserveAspectRatio", "none");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.classList.add("drawLine");
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", UNDERLINES[(i * 7 + 3) % UNDERLINES.length]);
    svg.appendChild(path);
    el.appendChild(svg);

    gsap.set(path, { drawSVG: "0%" });

    if (el.dataset.drawLine === "always") {
      gsap.to(path, {
        drawSVG: "100%",
        duration: 0.6,
        ease: "power2.inOut",
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      });
      return;
    }

    const trigger = el.closest("a, button") || el;
    const draw = () =>
      gsap.to(path, { drawSVG: "100%", duration: 0.5, ease: "power2.inOut", overwrite: true });
    const erase = () =>
      gsap.to(path, { drawSVG: "100% 100%", duration: 0.5, ease: "power2.inOut", overwrite: true,
        onComplete: () => gsap.set(path, { drawSVG: "0%" }) });
    trigger.addEventListener("pointerenter", draw);
    trigger.addEventListener("pointerleave", erase);
    trigger.addEventListener("focus", draw);
    trigger.addEventListener("blur", erase);
  });
}

/**
 * Letters near the cursor change weight (heavy sans goes light, light serif
 * goes heavy). Desktop with a mouse only. Returns a cleanup.
 */
export function initWeightHover() {
  if (!hasFinePointer()) return () => {};
  const RADIUS = 400;
  const groups = gsap.utils.toArray("[data-font-weight-hover]").map((el) => {
    if (!el.__chars) split(el, "chars");
    const rest = Number(el.dataset.rest || 700);
    const near = Number(el.dataset.near || 200);
    const chars = el.__chars.map((char) => {
      gsap.set(char, { "--wght": rest });
      return { char, set: gsap.quickTo(char, "--wght", { duration: 0.4, ease: "power2.out" }) };
    });
    return { el, rest, near, chars };
  });
  if (!groups.length) return () => {};

  let frame = 0;
  let x = -9999;
  let y = -9999;
  const update = () => {
    frame = 0;
    const vh = window.innerHeight;
    for (const group of groups) {
      const box = group.el.getBoundingClientRect();
      if (box.bottom < -RADIUS || box.top > vh + RADIUS) continue;
      for (const { char, set } of group.chars) {
        const r = char.getBoundingClientRect();
        const d = Math.hypot(r.left + r.width / 2 - x, r.top + r.height / 2 - y);
        const t = Math.max(0, 1 - d / RADIUS);
        set(group.rest + (group.near - group.rest) * t * t);
      }
    }
  };
  const onMove = (event) => {
    x = event.clientX;
    y = event.clientY;
    if (!frame) frame = requestAnimationFrame(update);
  };
  const onLeave = () => {
    x = -9999;
    y = -9999;
    if (!frame) frame = requestAnimationFrame(update);
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("pointerleave", onLeave);
  };
}

/** Turns the page night green while a dark section fills the middle of the screen. */
export function initThemeSwitch() {
  const root = document.documentElement;
  gsap.utils.toArray('[data-page-theme="dark"]').forEach((el) => {
    ScrollTrigger.create({
      trigger: el,
      start: "top 55%",
      end: "bottom 45%",
      onToggle: (self) => {
        if (self.isActive) root.setAttribute("data-theme", "dark");
        else root.removeAttribute("data-theme");
      },
    });
  });
  return () => root.removeAttribute("data-theme");
}
