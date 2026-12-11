import { Button } from "@/components/ui/Button";
import {
  agencies,
  bookCallHref,
  packages,
  pilot,
  pricingNotes,
  showPrices,
} from "@/data/services";
import styles from "./Pricing.module.css";

const PRICE_HIDDEN = "Priced on a call";

/**
 * Pricing: a paid pilot as the lead-in, the three monthly packages (the
 * highlighted one in emerald), the small print, and a quiet band for
 * agencies. All figures come from data/services.js; with `showPrices` off
 * every figure reads "Priced on a call".
 */
export function Pricing() {
  return (
    <section id="pricing" className={styles.section} aria-labelledby="pricing-title">
      <div className="container">
        <header className={styles.header}>
          <p className={`eyebrowS ${styles.eyebrow}`}>
            Start with a pilot, then pick a monthly package.
          </p>
          <h2 id="pricing-title" className="hSection">
            <span data-scroll-reveal="chars" data-font-weight-hover data-rest="700" data-near="200">
              Pick a
            </span>{" "}
            <span
              className="alt"
              data-scroll-reveal="chars"
              data-font-weight-hover
              data-rest="300"
              data-near="800"
            >
              package
            </span>
          </h2>
        </header>

        <div className={styles.pilot} data-scroll-reveal="block">
          <div className={styles.pilotText}>
            <h3 className={styles.pilotName}>{pilot.name}</h3>
            <p className={styles.pilotBody}>{pilot.body}</p>
          </div>
          <p className={styles.pilotPrice}>
            <span className={showPrices ? styles.figure : styles.figureHidden}>
              {showPrices ? pilot.price : PRICE_HIDDEN}
            </span>
            <span className={styles.cadence}>{pilot.cadence}</span>
          </p>
        </div>

        <ul className={styles.packages} aria-label="Monthly packages">
          {packages.map((pkg) => (
            <li
              key={pkg.name}
              className={pkg.highlight ? `${styles.package} ${styles.featured}` : styles.package}
              data-scroll-reveal="block"
            >
              {pkg.highlight ? <p className={styles.tag}>Start here</p> : null}
              <h3 className={styles.packageName}>{pkg.name}</h3>
              <p className={styles.price}>
                <span className={showPrices ? styles.figure : styles.figureHidden}>
                  {showPrices ? pkg.price : PRICE_HIDDEN}
                </span>
                <span className={styles.cadence}>{pkg.cadence}</span>
              </p>
              <ul className={styles.includes}>
                {pkg.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className={styles.cta}>
                <Button
                  href={bookCallHref}
                  variant={pkg.highlight ? "inverse" : "primary"}
                  aria-label={`Book a call about the ${pkg.name} package`}
                >
                  Book a call
                </Button>
              </div>
            </li>
          ))}
        </ul>

        <div className={styles.notes}>
          {pricingNotes.map((note) => (
            <p key={note} className={styles.note}>
              {note}
            </p>
          ))}
        </div>

        <aside className={styles.agencies} aria-labelledby="agencies-title" data-scroll-reveal="block">
          <div>
            <h3 id="agencies-title" className={styles.agenciesTitle}>
              {agencies.title}
            </h3>
            <p className={`para ${styles.agenciesBody}`}>{agencies.body}</p>
          </div>
          <ul className={styles.points}>
            {agencies.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
