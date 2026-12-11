"use client";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { gsap, hasFinePointer, prefersReducedMotion } from "@/components/motion";
import { bookCallHref } from "@/data/services";
import { workStack } from "@/data/projects";
import styles from "./Hero.module.css";

// Only what the cursor card draws, so the tiles stay small.
const tiles = workStack.map(({ id, name, subtitle, tone }) => ({ id, name, subtitle, tone }));

/** Distance in px the cursor travels before the card shows the next project. */
const SWAP_DISTANCE = 300;
/** Resting tilt of the card, in degrees. */
const REST_TILT = -4;
/** Pointer travel in px before the card appears, so a resting cursor shows nothing. */
const SHOW_DISTANCE = 12;
/** Seconds the cursor can rest before the card fades and the headline is clear again. */
const IDLE_HIDE = 1.4;

/**
 * Opening section: the headline, a one-paragraph pitch and the two ways in.
 * On desktop with a mouse, a project tile trails the cursor inside the hero
 * and flips to the next project every ~300px of travel. It appears only once the
 * cursor moves and fades after a short rest, so the headline stays clear.
 */
export function Hero() {
  const rootRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    const hero = rootRef.current;
    const card = cardRef.current;
    if (!hero || !card || prefersReducedMotion() || !hasFinePointer()) return undefined;

    let cleanup = () => {};
    const ctx = gsap.context(() => {
      const inner = card.firstElementChild;
      const items = gsap.utils.toArray("[data-tile]", card);
      gsap.set(card, { xPercent: -50, yPercent: -50, rotation: REST_TILT, scale: 0.6, autoAlpha: 0 });
      gsap.set(items, { autoAlpha: 0, zIndex: 0 });
      gsap.set(items[0], { autoAlpha: 1, zIndex: 1 });

      // quickTo keeps one tween per property alive and retargets it, which
      // gives the card its soft lag behind the cursor.
      const xTo = gsap.quickTo(card, "x", { duration: 0.65, ease: "power3" });
      const yTo = gsap.quickTo(card, "y", { duration: 0.65, ease: "power3" });
      const tiltTo = gsap.quickTo(card, "rotation", { duration: 0.8, ease: "power3" });

      let index = 0;
      let travelled = 0;
      let inside = false;
      let clientX = 0;
      let clientY = 0;
      let lastX = 0;
      let lastY = 0;
      let startX = null;
      let startY = null;
      let settle;
      let idle;

      const local = () => {
        const box = hero.getBoundingClientRect();
        return { x: clientX - box.left, y: clientY - box.top, box };
      };

      // Next project wipes up over the current one while the card gives a
      // small bump, then the old tile is hidden underneath.
      const swap = () => {
        const prev = items[index];
        index = (index + 1) % items.length;
        const next = items[index];
        items.forEach((tile) => {
          if (tile !== prev && tile !== next) gsap.set(tile, { autoAlpha: 0, zIndex: 0 });
        });
        gsap.set(prev, { zIndex: 1 });
        gsap.set(next, { zIndex: 2, autoAlpha: 1 });
        gsap.fromTo(
          next,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.45,
            ease: "expo.out",
            overwrite: true,
            onComplete: () => gsap.set(prev, { autoAlpha: 0, zIndex: 0 }),
          }
        );
        gsap.fromTo(inner, { scale: 0.9 }, { scale: 1, duration: 0.5, ease: "back.out(2.2)", overwrite: true });
      };

      const show = () => {
        const { x, y } = local();
        inside = true;
        lastX = x;
        lastY = y;
        xTo(x, x);
        yTo(y, y);
        gsap.to(card, { autoAlpha: 1, scale: 1, duration: 0.5, ease: "expo.out", overwrite: "auto" });
      };

      const hide = () => {
        inside = false;
        startX = null;
        idle?.kill();
        gsap.to(card, { autoAlpha: 0, scale: 0.6, duration: 0.35, ease: "power2.in", overwrite: "auto" });
      };

      const follow = () => {
        const { x, y } = local();
        const dx = x - lastX;
        travelled += Math.hypot(dx, y - lastY);
        lastX = x;
        lastY = y;
        xTo(x);
        yTo(y);
        // Lean into horizontal movement, then settle back to the resting tilt.
        tiltTo(REST_TILT + gsap.utils.clamp(-10, 10, dx * 0.5));
        settle?.kill();
        settle = gsap.delayedCall(0.12, () => tiltTo(REST_TILT));
        idle?.kill();
        idle = gsap.delayedCall(IDLE_HIDE, hide);
        if (travelled > SWAP_DISTANCE) {
          travelled = 0;
          swap();
        }
      };

      // The card waits for real movement: a cursor that is only resting over
      // the hero (on load, or after a scroll) must not cover the headline.
      const onMove = (event) => {
        clientX = event.clientX;
        clientY = event.clientY;
        if (inside) {
          follow();
          return;
        }
        if (startX === null) {
          startX = clientX;
          startY = clientY;
          return;
        }
        if (Math.hypot(clientX - startX, clientY - startY) < SHOW_DISTANCE) return;
        startX = null;
        show();
        idle?.kill();
        idle = gsap.delayedCall(IDLE_HIDE, hide);
      };
      // Scrolling moves the hero under a still cursor; keep the card on it,
      // and hide it once the cursor is no longer over the hero.
      const onScroll = () => {
        if (!inside) return;
        const { box } = local();
        if (clientY < box.top || clientY > box.bottom) hide();
        else follow();
      };

      hero.addEventListener("pointermove", onMove);
      hero.addEventListener("pointerleave", hide);
      window.addEventListener("scroll", onScroll, { passive: true });
      cleanup = () => {
        settle?.kill();
        idle?.kill();
        hero.removeEventListener("pointermove", onMove);
        hero.removeEventListener("pointerleave", hide);
        window.removeEventListener("scroll", onScroll);
      };
    }, hero);

    return () => {
      cleanup();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={rootRef} className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.wash} aria-hidden="true" />

      <div ref={cardRef} className={styles.card} aria-hidden="true">
        <div className={styles.cardInner}>
          {tiles.map((tile) => (
            <div key={tile.id} className={styles.tile} data-tone={tile.tone} data-tile>
              <span className={styles.ring} />
              <span className={styles.tileName}>{tile.name}</span>
              <span className={styles.tileSub}>{tile.subtitle}</span>
            </div>
          ))}
        </div>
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
          I&apos;m Knowledge, a backend-focused engineer in Lagos. I build the APIs, payments and
          AI features behind your product, as a monthly development partner.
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
