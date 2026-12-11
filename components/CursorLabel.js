"use client";
import { useEffect, useRef } from "react";
import { gsap, hasFinePointer, prefersReducedMotion } from "./motion";
import styles from "./CursorLabel.module.css";

const SELECTOR = "[data-cursor-marquee-text]";

/**
 * A small emerald pill that trails the cursor and reads "<text> →" while the
 * pointer is over any element carrying data-cursor-marquee-text (for example
 * "View case" on the work tiles). Mounted once in the site chrome; one set of
 * delegated listeners on document serves every page. Desktop with a mouse
 * only; CSS keeps it out of the way on touch screens and with reduced motion.
 */
export function CursorLabel() {
  const ref = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !hasFinePointer()) return undefined;

    const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3" });
    gsap.set(el, { scale: 0.6, autoAlpha: 0 });

    let current = null;
    let shown = false;

    const show = (target, event) => {
      current = target;
      textRef.current.textContent = `${target.getAttribute("data-cursor-marquee-text")} →`;
      if (!shown) {
        // Jump to the pointer first so the pill doesn't slide in from afar.
        xTo(event.clientX, event.clientX);
        yTo(event.clientY, event.clientY);
        shown = true;
      }
      gsap.to(el, { scale: 1, autoAlpha: 1, duration: 0.3, ease: "power3.out", overwrite: "auto" });
    };

    const hide = () => {
      current = null;
      shown = false;
      gsap.to(el, { scale: 0.6, autoAlpha: 0, duration: 0.25, ease: "power3.out", overwrite: "auto" });
    };

    const onMove = (event) => {
      xTo(event.clientX);
      yTo(event.clientY);
    };

    const onOver = (event) => {
      const target = event.target instanceof Element ? event.target.closest(SELECTOR) : null;
      if (target && target !== current) show(target, event);
      else if (!target && current) hide();
    };

    // Leaving a labelled element for something outside it (or the window).
    const onOut = (event) => {
      if (!current) return;
      const next = event.relatedTarget instanceof Element ? event.relatedTarget : null;
      if (!next || !current.contains(next)) {
        const nextTarget = next?.closest(SELECTOR);
        if (!nextTarget) hide();
      }
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerout", onOut, { passive: true });
    // A click usually navigates away; drop the pill so it never lingers.
    document.addEventListener("pointerdown", hide, { passive: true });

    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      document.removeEventListener("pointerdown", hide);
      gsap.killTweensOf(el);
    };
  }, []);

  return (
    <div ref={ref} className={styles.label} aria-hidden="true">
      <span ref={textRef} className={styles.text} />
    </div>
  );
}
