import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AiFillGithub } from "react-icons/ai";
import { BiLinkExternal } from "react-icons/bi";
import { HiArrowNarrowLeft, HiArrowNarrowRight } from "react-icons/hi";
import { Button } from "@/components/ui/Button";
import { projects, workStack } from "@/data/projects";
import { bookCallHref } from "@/data/services";
import { JsonLd } from "@/components/JsonLd";
import { SITE_NAME, absolute, clip, personSchema } from "@/utils/seo";
import styles from "./page.module.css";

const TONES = ["emerald", "brass", "ink", "mint", "sand"];

/** Tone of the case's colour panel: its home-page tile colour, or one from the palette. */
function toneFor(project) {
  const tile = workStack.find((item) => item.id === project.id);
  if (tile) return tile.tone;
  return TONES[projects.indexOf(project) % TONES.length];
}

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  if (!project) return {};
  // Search results show about 60 characters, and the template adds 22.
  const full = `${project.name}: ${project.subtitle}`;
  const title = full.length <= 42 ? full : `${project.name} case study`;
  const description = clip(project.summary);
  return {
    title,
    description,
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: {
      title: full,
      description,
      url: `/projects/${project.id}`,
      siteName: SITE_NAME,
      type: "article",
    },
    twitter: { card: "summary_large_image", title: full, description },
  };
}

/** schema.org data for one case: the work itself and where it sits on the site. */
function caseSchema(project) {
  const url = absolute(`/projects/${project.id}`);
  return {
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#case`,
        name: project.name,
        headline: `${project.name}: ${project.subtitle}`,
        description: project.summary,
        url,
        author: { "@id": absolute("/#person") },
        about: project.domain,
        keywords: Object.values(project.stack ?? {}).flat().join(", "),
        ...(project.imageSrc ? { image: absolute(project.imageSrc) } : {}),
        ...(project.links?.length ? { sameAs: project.links.map((link) => link.href) } : {}),
      },
      personSchema(),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absolute("/") },
          { "@type": "ListItem", position: 2, name: "Projects", item: absolute("/projects") },
          { "@type": "ListItem", position: 3, name: project.name, item: url },
        ],
      },
    ],
  };
}

/**
 * One case study per project, built from data/projects.js: the brief, the
 * facts, the numbers, problem and approach, highlights, stack and links,
 * then the next case and a way to get in touch. Sections without data are
 * left out rather than filled with placeholders.
 */
export default async function CaseStudy({ params }) {
  const { id } = await params;
  const index = projects.findIndex((item) => item.id === id);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const tone = toneFor(project);
  const metrics = project.metrics ?? [];
  const highlights = project.highlights ?? [];
  const stack = Object.entries(project.stack ?? {});
  const links = project.links ?? [];
  const label = project.serviceLine ?? project.domain?.split("·")[0].trim();

  const facts = [
    ["Role", project.role],
    ["Period", project.period],
    ["Scope", project.kind],
    ["Domain", project.domain],
  ].filter(([, value]) => value);

  return (
    <article className={styles.page} aria-labelledby="case-title">
      <JsonLd data={caseSchema(project)} />
      <div className="container">
        <Link href="/projects" className={styles.back}>
          <HiArrowNarrowLeft aria-hidden="true" />
          <span data-draw-line="hover">All projects</span>
        </Link>

        <header className={styles.header}>
          <p className={styles.kicker} data-scroll-reveal="lines">
            Case {project.index}
            {label ? <span className={styles.kickerLabel}>{label}</span> : null}
          </p>
          <h1 id="case-title" className={`hSection ${styles.title}`}>
            <span data-scroll-reveal="chars">{project.name}</span>
          </h1>
          <p className={`alt ${styles.subtitle}`} data-scroll-reveal="lines">
            {project.subtitle}
          </p>
        </header>

        <section className={`${styles.panel} ${styles[tone] ?? ""}`} aria-label="Overview">
          <span className={styles.rings} aria-hidden="true" />
          <p className={styles.lead}>{project.summary}</p>
          {facts.length ? (
            <dl className={styles.facts}>
              {facts.map(([term, value]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </section>

        {project.imageSrc ? (
          <figure className={styles.image}>
            <Image
              src={project.imageSrc}
              alt={`${project.name} interface`}
              width={1200}
              height={675}
              sizes="(min-width: 1200px) 1100px, 100vw"
            />
          </figure>
        ) : null}

        {project.outcome ? (
          <p className={styles.outcome} data-scroll-reveal="lines">
            <span className={styles.outcomeLabel}>Result</span>
            {project.outcome}
          </p>
        ) : null}

        {metrics.length ? (
          <section className={styles.section} aria-labelledby="case-numbers">
            <h2 id="case-numbers" className={styles.sectionTitle}>
              By the numbers
            </h2>
            <ul className={styles.metrics}>
              {metrics.map((metric) => (
                <li key={metric.label} data-scroll-reveal="block">
                  <span className={styles.metricValue}>{metric.value}</span>
                  <span className={styles.metricLabel}>{metric.label}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {project.problem || project.approach ? (
          <div className={styles.twoUp}>
            {project.problem ? (
              <section className={styles.section} aria-labelledby="case-problem">
                <h2 id="case-problem" className={styles.sectionTitle}>
                  The problem
                </h2>
                <p className={`para ${styles.prose}`} data-scroll-reveal="lines">
                  {project.problem}
                </p>
              </section>
            ) : null}
            {project.approach ? (
              <section className={styles.section} aria-labelledby="case-approach">
                <h2 id="case-approach" className={styles.sectionTitle}>
                  The approach
                </h2>
                <p className={`para ${styles.prose}`} data-scroll-reveal="lines">
                  {project.approach}
                </p>
              </section>
            ) : null}
          </div>
        ) : null}

        {highlights.length ? (
          <section className={styles.section} aria-labelledby="case-highlights">
            <h2 id="case-highlights" className={styles.sectionTitle}>
              Engineering highlights
            </h2>
            <ol className={styles.highlights}>
              {highlights.map((item, i) => (
                <li key={item.title} data-scroll-reveal="block">
                  <span className={styles.highlightNo} aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className={styles.highlightTitle}>{item.title}</h3>
                  <p className={styles.highlightBody}>{item.body}</p>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {stack.length ? (
          <section className={styles.section} aria-labelledby="case-stack">
            <h2 id="case-stack" className={styles.sectionTitle}>
              Stack
            </h2>
            <dl className={styles.stack}>
              {stack.map(([group, items]) => (
                <div key={group} className={styles.stackGroup}>
                  <dt>{group}</dt>
                  <dd>
                    <ul className={styles.tags}>
                      {items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}

        <section className={styles.section} aria-label="Links">
          {links.length ? (
            <div className={styles.links}>
              {links.map((link, i) => (
                <Button
                  key={link.href}
                  href={link.href}
                  variant={i === 0 ? "primary" : "secondary"}
                  aria-label={`${link.label}: ${project.name} (opens in a new tab)`}
                  icon={link.type === "github" ? <AiFillGithub /> : <BiLinkExternal />}
                >
                  {link.label}
                </Button>
              ))}
            </div>
          ) : (
            <p className={styles.private}>
              No public links for this one. Source access is available on request during a
              technical conversation.
            </p>
          )}
        </section>

        <nav className={styles.next} aria-label="Next case">
          <Link href={`/projects/${next.id}`} className={styles.nextLink}>
            <span className={styles.nextLabel}>Next case</span>
            <span className={styles.nextName}>{next.name}</span>
            <span className={styles.nextSub}>{next.subtitle}</span>
            <HiArrowNarrowRight className={styles.nextIcon} aria-hidden="true" />
          </Link>
        </nav>

        <aside className={styles.cta}>
          <p className={`para ${styles.ctaText}`}>
            Need a backend, payments or AI feature built like this one?
          </p>
          <div className={styles.ctaActions}>
            <Button href={bookCallHref} variant="primary">
              Book a 15-minute call
            </Button>
            <Button href="/#pricing" variant="secondary">
              See pilot and pricing
            </Button>
          </div>
        </aside>
      </div>
    </article>
  );
}
