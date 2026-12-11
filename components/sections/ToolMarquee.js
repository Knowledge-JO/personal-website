"use client";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/components/motion";
import { marqueeItems } from "@/data/profile";
import styles from "./ToolMarquee.module.css";

/**
 * Seconds the band takes to move one viewport width on desktop. Text is sized
 * in rem on a fluid root, so the pace looks the same on every desktop; smaller
 * screens run a little quicker so the band doesn't feel stuck.
 */
const SPEED = 30;

function speedFactor(width) {
  if (width < 480) return 0.5;
  if (width < 992) return 0.75;
  return 1;
}

function Items() {
  return marqueeItems.map((item) => (
    <li key={item} className={styles.item}>
      {item}
      <span className={styles.sep} aria-hidden="true" />
    </li>
  ));
}

/**
 * A band of the tools I work with, looping sideways. It runs left while the
 * visitor scrolls down and eases into running right when they scroll up.
 * Screen readers get the list once; the copy that closes the loop is hidden.
 */
export function ToolMarquee() {
  const rootRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      // The track holds two identical lists; moving it by half its width
      // lands the second list exactly where the first began.
      const listWidth = track.scrollWidth / 2;
      const vw = window.innerWidth;
      const duration = (SPEED * speedFactor(vw) * listWidth) / vw;
      const loop = gsap.fromTo(
        track,
        { xPercent: 0 },
        { xPercent: -50, duration, ease: "none", repeat: -1 }
      );
      // Start far into the repeats so playing in reverse never runs out of loop.
      loop.totalTime(duration * 1000);

      let direction = 1;
      ScrollTrigger.create({
        trigger: root,
        start: "top bottom",
        end: "bottom top",
        // Off screen, stop the loop instead of animating what no one sees.
        onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
        onUpdate: (self) => {
          if (self.direction === direction) return;
          direction = self.direction;
          gsap.to(loop, { timeScale: direction, duration: 0.8, ease: "power2.out", overwrite: true });
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className={styles.band}>
      <div className={styles.viewport}>
        <div ref={trackRef} className={styles.track}>
          <ul className={styles.list} aria-label="Tools I work with">
            <Items />
          </ul>
          <ul className={`${styles.list} ${styles.copy}`} aria-hidden="true">
            <Items />
          </ul>
        </div>
      </div>
    </section>
  );
}
