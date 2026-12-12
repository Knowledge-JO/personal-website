"use client";
import Link from "next/link";
import { useEffect, useId, useRef } from "react";
import { gsap, useSmoothScroll } from "@/components/motion";
import { projects, workStack } from "@/data/projects";
import styles from "./WorkStack.module.css";

/* Stack geometry. Each card waiting behind the front one sits DEPTH further
   back, OFFSET px higher (so its top edge peeks out) and tilted back TILT
   degrees. The card leaving the stack tips LEAVE_TILT degrees as it lifts. */
const DEPTH = 120;
const OFFSET = 40;
const TILT = 6;
const LEAVE_TILT = 10;

const TONES = {
  emerald: styles.toneEmerald,
  brass: styles.toneBrass,
  ink: styles.toneInk,
  mint: styles.toneMint,
  sand: styles.toneSand,
};

// Only what the tiles show, worked out once per module load.
const CARDS = workStack.map((project) => ({
  id: project.id,
  name: project.name,
  subtitle: project.subtitle,
  summary: project.summary,
  tone: TONES[project.tone] ?? TONES.sand,
  tags: Object.values(project.stack ?? {}).flat().slice(0, 3),
}));

const TOTAL = projects.length;
const BADGE_TEXT = "BUILD · SHIP · SUPPORT · REPEAT · ";

/** Where a card sits when `d` cards stand between it and the front. */
function place(d) {
  return { y: -OFFSET * d, z: -DEPTH * d, rotationX: d > 0 ? TILT : 0, opacity: 1 };
}

/**
 * Selected work on the home page. On a desktop with motion allowed the
 * section pins and the five case tiles sit in a 3D stack; scrolling lifts
 * each front card away to show the next, and the badge turns half a circle
 * over the whole pin. On phones, tablets or with reduced motion the tiles
 * are a plain column, all visible.
 */
export function WorkStack() {
  const rootRef = useRef(null);
  const badgeRef = useRef(null);
  const lenisRef = useSmoothScroll();
  const ringId = useId();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 992px) and (prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray("[data-stack-card]", root);
      const count = cards.length;
      if (count < 2) return undefined;

      // CSS turns the column into an absolutely stacked pile.
      root.setAttribute("data-stacked", "");
      cards.forEach((card, i) => gsap.set(card, { ...place(i), zIndex: count - i }));

      const tl = gsap.timeline({
        defaults: { ease: "none", duration: 1 },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${window.innerHeight * 1.2 * (count - 1)}`,
          pin: true,
          scrub: 0.3,
          invalidateOnRefresh: true,
        },
      });

      // Step s: card s lifts off the top of the screen while every card
      // behind it moves one place forward.
      for (let s = 0; s < count - 1; s += 1) {
        tl.to(
          cards[s],
          { y: () => -window.innerHeight * 1.1, z: DEPTH * 0.5, rotationX: LEAVE_TILT },
          s,
        );
        tl.to(cards[s], { opacity: 0, duration: 0.25 }, s + 0.75);
        for (let j = s + 1; j < count; j += 1) {
          tl.to(cards[j], place(j - s - 1), s);
        }
      }
      if (badgeRef.current) tl.to(badgeRef.current, { rotation: 180, duration: count - 1 }, 0);

      // Tabbing onto a card buried in the pile scrolls to the step where it
      // is the front card, so the focused link is always the one on show.
      // (Lifted cards only fade, never hide, so Shift+Tab still reaches them.)
      const onFocus = (event) => {
        const st = tl.scrollTrigger;
        const i = cards.indexOf(event.currentTarget);
        if (!st || i < 0) return;
        const y = st.start + ((st.end - st.start) * i) / (count - 1);
        const lenis = lenisRef.current;
        if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
        else window.scrollTo(0, y);
      };
      cards.forEach((card) => card.addEventListener("focusin", onFocus));

      return () => {
        cards.forEach((card) => card.removeEventListener("focusin", onFocus));
        root.removeAttribute("data-stacked");
      };
    });

    return () => mm.revert();
  }, [lenisRef]);

  // The plain wrapper div belongs to React. Pinning moves the section into a
  // GSAP pin-spacer; without the wrapper, React would try to remove the
  // section from its old parent when you leave the page and crash.
  return (
    <div>
      <section ref={rootRef} id="work" className={styles.root} aria-labelledby="work-title">
        <div className={`container ${styles.inner}`}>
          <div className={styles.intro}>
            <h2 id="work-title" className={`hSection ${styles.title}`}>
              <span data-scroll-reveal="chars" data-font-weight-hover data-rest="700" data-near="200">
                Selected
              </span>{" "}
              <span
                className="alt"
                data-scroll-reveal="chars"
                data-font-weight-hover
                data-rest="300"
                data-near="800"
              >
                work
              </span>
            </h2>
            <p className={`para ${styles.lede}`} data-scroll-reveal="lines">
              A few products I built the backend for, on my own and in small teams.
            </p>
            <p className={styles.hint} aria-hidden="true">
              Scroll to flip through {CARDS.length} cases
            </p>
            <Link href="/projects" className={styles.all}>
              <span data-draw-line="hover">See all {TOTAL} projects</span>
            </Link>
          </div>

          <div className={styles.stage}>
            <ol className={styles.stack}>
              {CARDS.map((card, i) => (
                <li key={card.id} className={styles.item} data-stack-card>
                  <Link
                    href={`/projects/${card.id}`}
                    className={`${styles.card} ${card.tone}`}
                    data-cursor-marquee-text="View case"
                    aria-labelledby={`${card.id}-stack-name ${card.id}-stack-sub`}
                  >
                    <span className={styles.rings} aria-hidden="true" />
                    <div className={styles.top}>
                      <span className={styles.caseNo}>Case {String(i + 1).padStart(2, "0")}</span>
                      <span className={styles.tags}>
                        {card.tags.map((tag) => (
                          <span key={tag} className={styles.tag}>
                            {tag}
                          </span>
                        ))}
                      </span>
                    </div>
                    <div className={styles.bottom}>
                      <h3 id={`${card.id}-stack-name`} className={styles.name}>
                        {card.name}
                      </h3>
                      <p id={`${card.id}-stack-sub`} className={styles.subtitle}>
                        {card.subtitle}
                      </p>
                      <p className={styles.summary}>{card.summary}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ol>

            <div ref={badgeRef} className={styles.badge} aria-hidden="true">
              <svg viewBox="0 0 200 200" focusable="false">
                <defs>
                  <path id={ringId} d="M28,100 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
                </defs>
                <text className={styles.badgeText}>
                  <textPath href={`#${ringId}`} textLength="448" lengthAdjust="spacing">
                    {BADGE_TEXT}
                  </textPath>
                </text>
                <circle cx="100" cy="100" r="30" className={styles.badgeCore} />
                <path d="M90 110 L110 90 M95 90 H110 V105" className={styles.badgeArrow} />
              </svg>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
