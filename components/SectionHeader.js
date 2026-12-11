import { Reveal } from "./Reveal";
import styles from "./SectionHeader.module.css";

/**
 * Heading block used at the top of each section.
 *
 * title:    the heading text
 * subtitle: optional muted line under the heading
 * action:   optional node shown on the right, e.g. a "See all projects" link
 * as:       heading element, "h2" by default ("h1" on a page's own header)
 * align:    "left" (default) or "center"
 */
export const SectionHeader = ({
  title,
  subtitle,
  action = null,
  as = "h2",
  align = "left",
  className = "",
}) => {
  const Heading = as;
  const cls = [styles.header, align === "center" ? styles.center : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <Reveal className={cls}>
      <div className={styles.text}>
        <Heading className={styles.title}>{title}</Heading>
        {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
      </div>
      {action ? <div className={styles.action}>{action}</div> : null}
    </Reveal>
  );
};
