"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { InertiaPlugin } from "gsap/InertiaPlugin";

// One place registers every plugin, so each section module can import from here.
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, InertiaPlugin);
}

/** True when the visitor asked for less motion. Read in effects, never in render. */
export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** True on a desktop-width screen with a mouse or trackpad (hover effects only). */
export function hasFinePointer(minWidth = 992) {
  return (
    typeof window !== "undefined" &&
    window.matchMedia(`(min-width: ${minWidth}px) and (hover: hover) and (pointer: fine)`).matches
  );
}

export { gsap, ScrollTrigger, SplitText, DrawSVGPlugin, InertiaPlugin };
