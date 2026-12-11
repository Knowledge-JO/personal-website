import { HiArrowNarrowRight } from "react-icons/hi";
import { Contact } from "@/components/Contact";
import { profile } from "@/data/profile";
import { availability, bookingUrl } from "@/data/services";
import styles from "./ContactSection.module.css";

/**
 * Contact: "Let's talk", when calls happen, a plain email link and the
 * message form. The /contact page renders the same block with as="h1"; it
 * is then at the top of the page, so the headline reveals on load instead
 * of on scroll.
 */
export function ContactSection({ as = "h2", className = "" }) {
  const Heading = as;
  const isPageTitle = as === "h1";
  const reveal = isPageTitle ? { "data-text-reveal": "chars" } : { "data-scroll-reveal": "chars" };
  const titleId = isPageTitle ? "contact-page-title" : "contact-title";

  return (
    <section
      id="contact"
      className={[styles.section, isPageTitle ? "" : styles.ruled, className]
        .filter(Boolean)
        .join(" ")}
      aria-labelledby={titleId}
    >
      <div className={`container ${styles.grid}`}>
        <div className={styles.info}>
          <Heading id={titleId} className={`hSection ${styles.title}`}>
            <span
              className={styles.part}
              {...reveal}
              data-font-weight-hover
              data-rest="700"
              data-near="200"
            >
              Let&apos;s
            </span>{" "}
            <span
              className={`alt ${styles.part}`}
              {...reveal}
              data-font-weight-hover
              data-rest="300"
              data-near="800"
            >
              talk
            </span>
          </Heading>

          <p className={`para ${styles.hours}`}>{availability.overlap}</p>
          <p className={styles.zone}>{availability.timezone}</p>

          <ul className={styles.links}>
            {bookingUrl ? (
              <li>
                <a
                  className={styles.bigLink}
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span data-draw-line="hover">Book a 15-minute call</span>
                  <span className={styles.arrow} aria-hidden="true">
                    <HiArrowNarrowRight />
                  </span>
                  <span className="srOnly"> (opens in a new tab)</span>
                </a>
              </li>
            ) : null}
            <li>
              <span className={styles.linkLabel}>Or email me directly</span>
              <a className={styles.mail} href={`mailto:${profile.email}`}>
                <span data-draw-line="hover">{profile.email}</span>
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.formCol}>
          <Contact titleAs={isPageTitle ? "h2" : "h3"} />
        </div>
      </div>
    </section>
  );
}
