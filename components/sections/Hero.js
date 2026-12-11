"use client";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/components/motion";
import { bookCallHref } from "@/data/services";
import styles from "./Hero.module.css";

/**
 * Opening section: the headline, a one-paragraph pitch and the two ways in.
 * Behind it, a slow animated background: soft emerald, mint and brass light
 * drifting over stone, two ring outlines turning and a faint dot field that
 * breathes. It ignores the pointer, pauses while the hero is off screen and
 * stays still under reduced motion.
 */
export function Hero() {
  const rootRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    const hero = rootRef.current;
    const bg = bgRef.current;
    if (!hero || !bg || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const loops = [];

      // Each glow drifts on its own slow loop between a few points, so the
      // light never repeats in an obvious rhythm.
      gsap.utils.toArray("[data-glow]", bg).forEach((glow, i) => {
        const drift = Number(glow.dataset.drift) || 8;
        const tl = gsap.timeline({ repeat: -1, yoyo: true, defaults: { ease: "sine.inOut" } });
        tl.to(glow, { xPercent: drift, yPercent: -drift * 0.7, scale: 1.12, duration: 9 + i * 2.5 })
          .to(glow, { xPercent: -drift * 0.8, yPercent: drift * 0.5, scale: 0.94, duration: 11 + i * 2 });
        loops.push(tl);
      });

      gsap.utils.toArray("[data-ring]", bg).forEach((ring, i) => {
        loops.push(
          gsap.to(ring, { rotation: i % 2 ? -360 : 360, duration: 140 + i * 40, ease: "none", repeat: -1 })
        );
      });

      const dots = bg.querySelector("[data-dots]");
      if (dots) {
        loops.push(
          gsap.to(dots, { opacity: 0.35, duration: 6, ease: "sine.inOut", repeat: -1, yoyo: true }),
          gsap.to(dots, { backgroundPosition: "1.5rem 3rem", duration: 40, ease: "none", repeat: -1 })
        );
      }

      // Nothing needs to move while the hero is scrolled away.
      ScrollTrigger.create({
        trigger: hero,
        start: "top bottom",
        end: "bottom top",
        onToggle: ({ isActive }) => loops.forEach((loop) => (isActive ? loop.play() : loop.pause())),
      });
    }, hero);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className={styles.hero} aria-labelledby="hero-title">
      <div ref={bgRef} className={styles.bg} aria-hidden="true">
        <span className={`${styles.glow} ${styles.glowEmerald}`} data-glow data-drift="10" />
        <span className={`${styles.glow} ${styles.glowMint}`} data-glow data-drift="12" />
        <span className={`${styles.glow} ${styles.glowBrass}`} data-glow data-drift="9" />
        <span className={`${styles.glow} ${styles.glowSand}`} data-glow data-drift="7" />
        <span className={`${styles.ring} ${styles.ringA}`} data-ring />
        <span className={`${styles.ring} ${styles.ringB}`} data-ring />
        <span className={styles.dots} data-dots />
      </div>

      <div className={`container ${styles.content}`}>
        <p className={styles.eyebrow} data-text-reveal="lines">
          Backend and AI engineering, working worldwide
        </p>

        <h1 id="hero-title" className={`hHero ${styles.title}`}>
          <span
            className={styles.titleLine}
            data-text-reveal="chars"
            data-font-weight-hover
            data-rest="700"
            data-near="200"
          >
            Products that
          </span>{" "}
          <span
            className={`alt ${styles.titleLine} ${styles.titleAlt}`}
            data-text-reveal="chars"
            data-font-weight-hover
            data-rest="300"
            data-near="800"
          >
            ship
          </span>
        </h1>

        <p className={`para ${styles.lead}`} data-text-reveal="lines">
          I&apos;m Knowledge, a backend-focused engineer in Lagos working with startups and
          agencies worldwide. I build the APIs, payments and AI features behind your product,
          starting with a small paid pilot.
        </p>

        <div className={styles.actions}>
          <Button href={bookCallHref} variant="primary">
            Book a 15-minute call
          </Button>
          <Button href="/#work" variant="secondary">
            See the work
          </Button>
        </div>
      </div>
    </section>
  );
}
