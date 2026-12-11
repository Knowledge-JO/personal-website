import Link from "next/link";
import styles from "./Button.module.css";

/**
 * The site's one button. Renders a Next.js link for internal paths,
 * a plain anchor for external ones, and a <button> when there is no href.
 *
 * variant: "primary" (emerald) | "secondary" (ink outline on stone)
 *          | "inverse" (stone, for night or emerald backgrounds)
 * size: "default" | "small"
 */
export function Button({
  href,
  variant = "primary",
  size = "default",
  block = false,
  icon = null,
  className = "",
  children,
  ...rest
}) {
  const cls = [
    styles.button,
    styles[variant] || styles.primary,
    size === "small" ? styles.small : "",
    block ? styles.block : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span className={styles.label}>{children}</span>
      {icon ? <span className={styles.icon} aria-hidden="true">{icon}</span> : null}
    </>
  );

  if (!href) {
    return (
      <button className={cls} type="button" {...rest}>
        {content}
      </button>
    );
  }

  const external = /^https?:\/\//.test(href);
  if (external) {
    return (
      <a className={cls} href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {content}
      </a>
    );
  }

  return (
    <Link className={cls} href={href} {...rest}>
      {content}
    </Link>
  );
}
