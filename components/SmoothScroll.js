"use client";
import { createContext, useContext, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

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

/**
 * Smooth wheel scrolling with Lenis. Same-page anchor links ("/#pricing" while
 * on "/") glide to their section below the sticky nav (the gap comes from
 * `scroll-padding-top` on <html>, which native jumps use too); links to a section on another
 * route are left to Next.js, which jumps there after the page loads.
 * Lenis is not started when the visitor prefers reduced motion.
 */
export function SmoothScroll({ children }) {
  const lenisRef = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis = null;

    // Runs before Next.js's <Link> handler (capture phase on document). For a
    // same-page hash it cancels the router's instant jump; Lenis's own
    // `anchors` click listener on window then does the smooth scroll.
    const onClickCapture = (event) => {
      if (!lenis || event.defaultPrevented || event.button !== 0) return;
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
      // Next frame: a link in the mobile menu first has to close it, which
      // lifts `inert` from <main>; focusing an inert section does nothing.
      requestAnimationFrame(() => focusSection(section));
    };

    const start = () => {
      if (lenis) return;
      lenis = new Lenis({
        smoothWheel: true,
        autoRaf: true,
        // Lenis already subtracts the root's scroll-padding-top (the nav
        // height + 16px, set in globals.css) and the target's scroll-margin,
        // so no extra offset here: one would double the gap under the nav.
        anchors: true,
        stopInertiaOnNavigate: true,
      });
      lenisRef.current = lenis;
      document.addEventListener("click", onClickCapture, true);
    };

    const stop = () => {
      document.removeEventListener("click", onClickCapture, true);
      lenis?.destroy();
      lenis = null;
      lenisRef.current = null;
    };

    const sync = () => (media.matches ? stop() : start());

    sync();
    media.addEventListener("change", sync);
    return () => {
      media.removeEventListener("change", sync);
      stop();
    };
  }, []);

  // Arriving from another route on a hash URL (/projects → /#pricing):
  // Next.js has already jumped to the section; once the new page has laid
  // out, let Lenis pick up the new height and settle on the section.
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    const frame = requestAnimationFrame(() => {
      lenis.resize();
      const hash = window.location.hash;
      if (!hash) return;
      const section = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (section) lenis.scrollTo(section);
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return <LenisContext.Provider value={lenisRef}>{children}</LenisContext.Provider>;
}
