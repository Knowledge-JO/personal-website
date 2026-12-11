"use client";
import { Component } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { bookCallHref } from "@/data/services";
import { Button } from "./ui/Button";
import styles from "./Hero.module.css";

// The 3D scene only runs in the browser and loads after the text has painted.
// Its wrapper already has a fixed size and a CSS glow, so nothing shifts.
const HeroScene = dynamic(() => import("./HeroScene").then((m) => m.HeroScene), {
  ssr: false,
  loading: () => <div className={styles.placeholder} />,
});

/**
 * The scene is decoration. If WebGL is missing, the context cannot be created
 * or the chunk fails to load, R3F rethrows to the nearest boundary; catch it
 * here so the page keeps working and only the CSS glow remains.
 */
class SceneBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("Hero 3D scene disabled:", error);
    }
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const EASE = [0.16, 1, 0.3, 1];

const facts = [
  { label: "Backend", value: "NestJS · Node.js · PostgreSQL" },
  { label: "AI", value: "Assistants, RAG and MCP servers" },
  { label: "Calls", value: "3 to 5 PM Lagos · 9 AM New York" },
];

export const Hero = () => {
  const reduce = useReducedMotion();

  // The headline only slides (it stays visible, so it paints straight away);
  // the rest fades up just after it. Reduced motion: no movement at all.
  const enter = (delay, fade = true) => ({
    initial: fade ? { opacity: 0, y: 14 } : { y: 14 },
    animate: fade ? { opacity: 1, y: 0 } : { y: 0 },
    transition: reduce ? { duration: 0 } : { duration: 0.7, delay, ease: EASE },
  });

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <motion.p className={styles.pill} data-enter {...enter(0)}>
            <span className={styles.dot} aria-hidden="true" />
            Taking on new clients · working worldwide
          </motion.p>

          <motion.h1 id="hero-title" className={styles.title} data-enter {...enter(0, false)}>
            Backend and AI engineering for products that need to ship.
          </motion.h1>

          <motion.p className={styles.lead} data-enter {...enter(0.08)}>
            I&apos;m Knowledge, a backend-focused engineer in Lagos. I build the
            APIs, payments and AI features behind your product, as a monthly
            development partner.
          </motion.p>

          <motion.div className={styles.buttons} data-enter {...enter(0.16)}>
            <Button href={bookCallHref}>Book a 15-minute call</Button>
            <Button href="/#pricing" variant="secondary">
              See pricing
            </Button>
          </motion.div>

          <motion.dl className={styles.facts} data-enter {...enter(0.24)}>
            {facts.map((fact) => (
              <div key={fact.label} className={styles.fact}>
                <dt className={styles.factLabel}>{fact.label}</dt>
                <dd className={styles.factValue}>{fact.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className={styles.visual} aria-hidden="true">
          <SceneBoundary>
            <HeroScene />
          </SceneBoundary>
        </div>
      </div>
    </section>
  );
};
