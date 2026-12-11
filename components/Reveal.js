"use client";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];
const DURATION = 0.6;
const RISE = 18;

/**
 * Fades and lifts its children into place the first time they scroll into
 * view. With reduced motion the content is rendered as is, with no animation.
 *
 * `blur` is still accepted so older call sites keep working, but it does
 * nothing: the calmer brand uses no blur.
 */
export const Reveal = ({
  children,
  className = "",
  delay = 0,
  duration = DURATION,
  y = RISE,
  x = 0,
  once = true,
  blur: _blur,
}) => {
  const reduce = useReducedMotion();

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      data-reveal
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once, margin: "0px 0px -10% 0px" }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
};

/** Staggers its <RevealItem> children as the group scrolls into view. */
export const RevealGroup = ({
  children,
  className = "",
  stagger = 0.08,
  delay = 0,
  once = true,
}) => {
  const reduce = useReducedMotion();

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      data-reveal
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "0px 0px -8% 0px" }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {children}
    </motion.div>
  );
};

/** One child of a <RevealGroup>. */
export const RevealItem = ({ children, className = "", y = RISE }) => {
  const reduce = useReducedMotion();

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      data-reveal
      variants={{
        hidden: { opacity: 0, y },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: DURATION, ease: EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
};
