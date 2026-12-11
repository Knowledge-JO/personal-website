"use client";
import { createContext, useContext, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "./gsap";
import {
  initDrawLines,
  initLoadReveals,
  initScrollReveals,
  initThemeSwitch,
  initWeightHover,
} from "./effects";
import { WIPE } from "./paths";
import styles from "./MotionProvider.module.css";

const LenisContext = createContext(null);

/**
 * Ref to the running Lenis instance, or `{ current: null }` when smooth
 * scrolling is off (reduced motion, before mount). Read `.current` inside
 * handlers and effects only, never during render.
 */
export function useSmoothScroll() {
  return useContext(LenisContext) ?? { current: null };
}

/** Move keyboard focus to a section without scrolling, like a native jump. */
function focusSection(el) {
  if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
}

/** Resolves when the web fonts are in, or after 1.5s, whichever comes first. */
function fontsOrTimeout() {
  const fonts = document.fonts?.ready ?? Promise.resolve();
  return Promise.race([fonts, new Promise((r) => setTimeout(r, 1500))]);
}

/**
 * The motion layer for the whole site:
 * - Lenis smooth scrolling on the GSAP ticker, feeding ScrollTrigger
 * - same-page anchor links glide to their section in 1.4s
 * - the first load: wait for fonts, mark the page ready, wipe the emerald
 *   scribble away, reveal the hero text
 * - page-wide data-attribute effects (see effects.js), rebuilt per route
 * With reduced motion none of this runs and everything shows at once.
 */
export function MotionProvider({ children }) {
  const lenisRef = useRef(null);
  const wipeRef = useRef(null);
  const pathRef = useRef(null);
  const firstLoad = useRef(true);
  const pathname = usePathname();

  // Smooth scrolling and anchor links.
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({ lerp: 0.165, wheelMultiplier: 1.25, autoRaf: false });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Capture phase, so it runs before Next.js's <Link> handler and can
    // replace the router's instant jump with a glide on the same page.
    const onClickCapture = (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!link || link.hasAttribute("download")) return;
      if (link.target && link.target !== "_self") return;
      const url = new URL(link.href, window.location.href);
      if (
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname ||
        !url.hash
      ) {
        return;
      }
      const section = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!section) return;
      event.preventDefault();
      if (url.hash !== window.location.hash) {
        window.history.pushState(null, "", `${url.pathname}${url.search}${url.hash}`);
      }
      lenis.scrollTo(section, { duration: 1.4 });
      // Next frame: a link in the phone menu first closes it, which lifts
      // `inert` from <main>; focusing an inert section does nothing.
      requestAnimationFrame(() => focusSection(section));
    };
    document.addEventListener("click", onClickCapture, true);

    return () => {
      document.removeEventListener("click", onClickCapture, true);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Page effects, rebuilt on every route.
  useEffect(() => {
    const root = document.documentElement;
    const wipe = wipeRef.current;
    if (prefersReducedMotion()) {
      root.setAttribute("data-page-ready", "");
      root.setAttribute("data-reveal-all", "");
      if (wipe) wipe.hidden = true;
      return undefined;
    }

    let cancelled = false;
    let ctx;
    let stopWeight = () => {};
    let stopTheme = () => {};
    let stopLines = () => {};
    let wipeStarted = false;

    const run = async () => {
      const isFirst = firstLoad.current;
      if (isFirst) await fontsOrTimeout();
      // Checked after the wait, so a run cancelled mid-wait (Strict Mode's
      // double effect in dev) leaves the wipe to the run that replaces it.
      if (cancelled) return;
      firstLoad.current = false;

      root.setAttribute("data-page-ready", "");
      ctx = gsap.context(() => {
        if (isFirst && pathRef.current && wipe) {
          wipeStarted = true;
          gsap.fromTo(
            pathRef.current,
            { drawSVG: "0% 100%", attr: { "stroke-width": 300 } },
            {
              drawSVG: "100% 100%",
              attr: { "stroke-width": 50 },
              duration: 1.25,
              ease: "power1.inOut",
              onComplete: () => {
                wipe.hidden = true;
              },
            },
          );
        }
        initLoadReveals(isFirst ? 0.35 : 0);
        initScrollReveals();
        stopLines = initDrawLines();
        stopTheme = initThemeSwitch();
        stopWeight = initWeightHover();
      });

      // New route: Lenis picks up the new height, and a hash link lands on its section.
      requestAnimationFrame(() => {
        lenisRef.current?.resize();
        ScrollTrigger.refresh();
        const hash = window.location.hash;
        const section = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
        if (section) lenisRef.current?.scrollTo(section, { immediate: !isFirst });
      });
    };
    run();

    return () => {
      cancelled = true;
      stopWeight();
      stopTheme();
      ctx?.revert();
      stopLines();
      // Leaving before the wipe finished: revert() would put the full
      // scribble back over the page, so take it away instead.
      if (wipeStarted && wipe) wipe.hidden = true;
    };
  }, [pathname]);

  return (
    <LenisContext.Provider value={lenisRef}>
      <div ref={wipeRef} className={styles.wipe} aria-hidden="true">
        <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" focusable="false">
          <path ref={pathRef} d={WIPE} strokeWidth="300" />
        </svg>
      </div>
      {children}
    </LenisContext.Provider>
  );
}
