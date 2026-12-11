import Link from "next/link";
import { HiArrowNarrowRight, HiCheck } from "react-icons/hi";
import {
  Button,
  Contact,
  Hero,
  ProjectCard,
  Reveal,
  RevealGroup,
  RevealItem,
  SectionHeader,
} from "@/components";
import { caseStudies, projects } from "@/data/projects";
import {
  agencies,
  availability,
  bookingUrl,
  packages,
  pilot,
  pricingNotes,
  services,
  showPrices,
  steps,
} from "@/data/services";
import styles from "./page.module.css";

/** On the home page, "Book a call" scrolls to the contact form until a booking link is set. */
const callHref = bookingUrl || "#contact";

const PRICED_ON_CALL = "Priced on a call";

function Price({ value, className }) {
  if (showPrices) return <p className={className}>{value}</p>;
  return <p className={`${className} ${styles.priceOnCall}`}>{PRICED_ON_CALL}</p>;
}

export default function Home() {
  return (
    <>
      <Hero />

      {/* What I do */}
      <section id="services" className={styles.section}>
        <div className="container">
          <SectionHeader
            title="What I do"
            subtitle="One engineer who owns the backend, ships the AI features and keeps the product running."
          />

          <RevealGroup className={styles.grid3}>
            {services.map((service) => (
              <RevealItem key={service.index} className={styles.cell}>
                <article className={styles.card}>
                  <span className={styles.numberTile} aria-hidden="true">
                    {Number(service.index)}
                  </span>
                  <h3 className={styles.cardTitle}>{service.title}</h3>
                  <p className={styles.cardLead}>{service.lead}</p>

                  <ul className={styles.dotList}>
                    {service.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <ul className={styles.tags} aria-label={`Tools for ${service.title}`}>
                    {service.tags.map((tag) => (
                      <li key={tag} className={styles.tag}>
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Selected work */}
      <section id="work" className={styles.section}>
        <div className="container">
          <SectionHeader
            title="Selected work"
            action={
              <Link href="/projects" className={styles.textLink}>
                See all {projects.length} projects
                <HiArrowNarrowRight className={styles.textLinkIcon} aria-hidden="true" />
              </Link>
            }
          />

          <RevealGroup className={`${styles.grid3} ${styles.workGrid}`}>
            {caseStudies.map((project) => (
              <RevealItem key={project.id} className={styles.cell}>
                <ProjectCard project={project} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className={`${styles.section} ${styles.soft}`}>
        <div className="container">
          <SectionHeader
            title="Start small, then stay"
            subtitle="A short call, a fixed-price pilot, then a monthly retainer if it works for both of us."
          />

          <Reveal>
            <ol className={styles.steps}>
              {steps.map((item) => (
                <li key={item.step} className={styles.step}>
                  <p className={styles.stepLabel}>Step {Number(item.step)}</p>
                  <h3 className={styles.stepTitle}>{item.title}</h3>
                  <p className={styles.stepBody}>{item.body}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal>
            <div className={styles.pilot}>
              <div>
                <h3 className={styles.pilotName}>{pilot.name}</h3>
                <p className={styles.pilotBody}>{pilot.body}</p>
              </div>
              <div className={styles.pilotPrice}>
                <Price value={pilot.price} className={styles.pilotFigure} />
                <p className={styles.cadence}>{pilot.cadence}</p>
              </div>
            </div>
          </Reveal>

          <RevealGroup className={styles.packages}>
            {packages.map((pkg) => (
              <RevealItem key={pkg.name} className={styles.cell}>
                <article
                  className={`${styles.package} ${pkg.highlight ? styles.packageDark : ""}`}
                >
                  {pkg.highlight ? <span className={styles.badge}>Start here</span> : null}
                  <h3 className={styles.packageName}>{pkg.name}</h3>
                  <Price value={pkg.price} className={styles.packagePrice} />
                  <p className={styles.cadence}>{pkg.cadence}</p>

                  <hr className={styles.divider} />

                  <ul className={styles.checkList}>
                    {pkg.includes.map((item) => (
                      <li key={item}>
                        <HiCheck className={styles.check} aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className={styles.packageAction}>
                    <Button
                      href={callHref}
                      variant={pkg.highlight ? "primary" : "secondary"}
                      block
                      aria-label={`Book a call about the ${pkg.name} package`}
                    >
                      Book a call
                    </Button>
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>

          <div className={styles.notes}>
            {pricingNotes.map((note) => (
              <p key={note}>{note}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Agencies */}
      <section id="agencies" className={styles.section}>
        <div className={`container ${styles.agencies}`}>
          <SectionHeader title={agencies.title} subtitle={agencies.body} />

          <Reveal delay={0.08}>
            <ul className={styles.agencyList}>
              {agencies.points.map((point) => (
                <li key={point}>
                  <span className={styles.agencyCheck} aria-hidden="true">
                    <HiCheck />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Call to action */}
      <section className={styles.cta} aria-labelledby="cta-title">
        <div className={`container ${styles.ctaInner}`}>
          <Reveal className={styles.ctaText}>
            <h2 id="cta-title" className={styles.ctaTitle}>
              Have a backlog that needs a backend engineer?
            </h2>
            <p className={styles.ctaLine}>{availability.overlap}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <Button href={callHref} variant="inverse">
              Book a 15-minute call
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className={styles.section}>
        <div className="container">
          <Contact />
        </div>
      </section>
    </>
  );
}
