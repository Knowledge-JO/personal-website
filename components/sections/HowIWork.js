"use client";
import { useEffect, useRef } from "react";
import { Draggable } from "gsap/Draggable";
import { gsap, hasFinePointer, prefersReducedMotion } from "@/components/motion";
import { services, steps } from "@/data/services";
import styles from "./HowIWork.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(Draggable);
}

/*
 * Where each rising card sits on desktop: left/top in % of the section,
 * a resting tilt in degrees, a parallax speed (0.6 to 1.4) and a colour.
 * Below 992px, and with reduced motion, the cards fall back to a tidy grid
 * and only the speed is used.
 */
const SERVICE_SPOTS = [
  { x: 3, y: 5, r: -3, speed: 1, tone: "white" },
  { x: 5, y: 50, r: 2, speed: 1.3, tone: "stone" },
  { x: 76, y: 37, r: 3, speed: 0.8, tone: "white" },
];
const STEP_SPOTS = [
  { x: 22, y: 15, r: -2, speed: 1.2, tone: "mint" },
  { x: 78, y: 3, r: 3, speed: 0.7, tone: "brass" },
  { x: 63, y: 66, r: -3, speed: 1.1, tone: "sand" },
];
const TOOL_SPOTS = [
  { x: 9, y: 88, r: 4, speed: 1.4, tone: "brass" },
  { x: 27, y: 61, r: -2, speed: 0.6, tone: "stone" },
  { x: 60, y: 13, r: 3, speed: 1, tone: "stone" },
  { x: 40, y: 84, r: -4, speed: 0.9, tone: "emerald" },
  { x: 85, y: 87, r: -3, speed: 1.2, tone: "mint" },
  { x: 41, y: 4, r: 2, speed: 1.4, tone: "emerald" },
];

// Six tool chips, kept only while they are still among the services' tags.
const TOOL_PICKS = ["NestJS", "PostgreSQL", "Anthropic Claude", "MCP", "Next.js", "TypeScript"];
const allTags = new Set(services.flatMap((service) => service.tags));
const tools = TOOL_PICKS.filter((tag) => allTags.has(tag));

function slotStyle({ x, y }) {
  return { "--x": `${x}%`, "--y": `${y}%` };
}

const tiltStyle = ({ r }) => ({ "--r": `${r}deg` });

/** One part of the split headline, with the weight-follows-cursor effect. */
function HeadlinePart({ serif = false, children }) {
  return (
    <span
      className={serif ? `alt ${styles.part}` : styles.part}
      data-scroll-reveal="chars"
      data-font-weight-hover
      data-rest={serif ? "300" : "700"}
      data-near={serif ? "800" : "200"}
    >
      {children}
    </span>
  );
}

/**
 * How I work: the dark night-green section. A sticky headline holds the
 * middle while twelve cards (services, the three steps, tool chips) rise past
 * it at different speeds. On desktop with a mouse the cards can be grabbed
 * and thrown; all of it is plain readable content without that.
 */
export function HowIWork() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return undefined;

    const mm = gsap.matchMedia(root);
    mm.add(
      {
        desktop: "(min-width: 992px)",
        tablet: "(min-width: 601px) and (max-width: 991px)",
        phone: "(max-width: 600px)",
      },
      (context) => {
        const { desktop, tablet } = context.conditions;
        const k = desktop ? 1 : tablet ? 0.5 : 0.3;
        const slots = gsap.utils.toArray("[data-speed]", root);

        // Rising cards: each slot travels from +d to -d while it passes,
        // d = 320 * speed * k. On desktop the whole section drives it (the
        // cards are scattered around the sticky headline); in the stacked
        // phone and tablet layout each card drives its own, so neighbours
        // line up again by the time they reach the middle of the screen.
        slots.forEach((slot) => {
          const d = 320 * Number(slot.dataset.speed) * k;
          gsap.fromTo(
            slot,
            { y: d },
            {
              y: -d,
              ease: "none",
              scrollTrigger: {
                trigger: desktop ? root : slot,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });

        if (!desktop || !hasFinePointer()) return undefined;

        // Inertia flick: the card face (not the slot, which the parallax
        // moves) can be thrown inside the section and stays where it lands.
        // The last card grabbed comes to the front.
        let top = 10;
        const faces = slots.map((slot) => slot.querySelector("[data-face]"));
        const drags = faces.map(
          (face, i) =>
            Draggable.create(face, {
              type: "x,y",
              bounds: root,
              inertia: true,
              throwResistance: 200,
              edgeResistance: 0.75,
              zIndexBoost: false,
              onPress() {
                top += 1;
                slots[i].style.zIndex = String(top);
              },
            })[0],
        );

        return () => {
          drags.forEach((drag) => drag.kill());
          gsap.set(faces, { clearProps: "transform" });
          slots.forEach((slot) => {
            slot.style.zIndex = "";
          });
        };
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="services"
      ref={rootRef}
      className={styles.section}
      data-page-theme="dark"
      aria-labelledby="how-i-work-title"
    >
      <div className={styles.stage}>
        <div className={`container ${styles.stageInner}`}>
          <p className={`eyebrowS ${styles.eyebrow}`}>
            Backend, AI and full-stack work as a monthly partner
          </p>
          <h2 id="how-i-work-title" className={`hSection ${styles.title}`}>
            <span className={styles.row}>
              <HeadlinePart serif>Start</HeadlinePart>{" "}
              <HeadlinePart>small,</HeadlinePart>
            </span>{" "}
            <span className={styles.row}>
              <HeadlinePart serif>then</HeadlinePart>{" "}
              <HeadlinePart>stay</HeadlinePart>
            </span>
          </h2>
          <p className={`para ${styles.lead}`}>
            A 15-minute call, a paid pilot, then a monthly retainer. You see
            working software before you commit to more.
          </p>
        </div>
      </div>

      <div className={`container ${styles.field}`}>
        <ul className={`${styles.layer} ${styles.services}`} aria-label="Services">
          {services.map((service, i) => {
            const spot = SERVICE_SPOTS[i % SERVICE_SPOTS.length];
            return (
              <li
                key={service.title}
                className={`${styles.slot} ${styles.slotService}`}
                style={slotStyle(spot)}
                data-speed={spot.speed}
              >
                <article
                  className={`${styles.card} ${styles.service} ${styles[spot.tone]}`}
                  style={tiltStyle(spot)}
                  data-face
                >
                  <h3 className={styles.cardTitle}>{service.title}</h3>
                  <p className={styles.cardLead}>{service.lead}</p>
                  <ul className={styles.deliverables}>
                    {service.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              </li>
            );
          })}
        </ul>

        <ol className={`${styles.layer} ${styles.steps}`} aria-label="How an engagement runs">
          {steps.map((step, i) => {
            const spot = STEP_SPOTS[i % STEP_SPOTS.length];
            return (
              <li
                key={step.step}
                className={`${styles.slot} ${styles.slotStep}`}
                style={slotStyle(spot)}
                data-speed={spot.speed}
              >
                <article
                  className={`${styles.card} ${styles.step} ${styles[spot.tone]}`}
                  style={tiltStyle(spot)}
                  data-face
                >
                  <span className={styles.stepNo} aria-hidden="true">
                    {step.step}
                  </span>
                  <h3 className={styles.cardTitle}>{step.title}</h3>
                  <p className={styles.stepBody}>{step.body}</p>
                </article>
              </li>
            );
          })}
        </ol>

        <ul className={`${styles.layer} ${styles.tools}`} aria-label="Tools I work with">
          {tools.map((tool, i) => {
            const spot = TOOL_SPOTS[i % TOOL_SPOTS.length];
            return (
              <li
                key={tool}
                className={`${styles.slot} ${styles.slotTool}`}
                style={slotStyle(spot)}
                data-speed={spot.speed}
              >
                <span
                  className={`${styles.chip} ${styles[spot.tone]}`}
                  style={tiltStyle(spot)}
                  data-face
                >
                  {tool}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
