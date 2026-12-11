"use client";
import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AiFillGithub } from "react-icons/ai";
import { BiLinkExternal } from "react-icons/bi";
import { HiArrowNarrowRight } from "react-icons/hi";
import { IoClose } from "react-icons/io5";
import { Button } from "./ui/Button";
import { useSmoothScroll } from "./SmoothScroll";
import styles from "./ProjectCard.module.css";

/** Pale tints for cards without a screenshot, keyed by service line. */
const TINTS = ["tintCobalt", "tintTeal", "tintViolet"];
const TINT_BY_SERVICE = {
  "Backend engineering": "tintCobalt",
  "AI integration": "tintTeal",
  "Full-stack product": "tintViolet",
};

function tintFor(project) {
  if (project.serviceLine && TINT_BY_SERVICE[project.serviceLine]) {
    return TINT_BY_SERVICE[project.serviceLine];
  }
  const n = parseInt(project.index, 10);
  return TINTS[(Number.isNaN(n) ? 0 : n - 1) % TINTS.length];
}

function chipLabel(project) {
  return project.serviceLine ?? project.domain?.split("·")[0].trim();
}

/** Abstract stacked bars, drawn in CSS, for projects with no screenshot. */
function Placeholder() {
  return (
    <div className={styles.placeholder} aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
      <span />
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────────────── */
/* Card                                                                      */
/* ────────────────────────────────────────────────────────────────────────── */

/**
 * A case-study card. `headingAs` sets the name's heading level: "h3" under a
 * section's h2 (default), "h2" on a page whose only other heading is the h1.
 * "Read the case study" opens the full write-up in a
 * dialog. Visiting a page with #<project id> in the address opens that
 * project's dialog on load, so /projects#amani links shared before the
 * redesign still land on the right project.
 */
export const ProjectCard = ({ project, headingAs: Heading = "h3" }) => {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const chip = chipLabel(project);

  useEffect(() => {
    if (window.location.hash !== `#${project.id}`) return;
    // Deferred a frame so the dialog opens after hydration, not during it.
    const frame = requestAnimationFrame(() => setOpen(true));
    return () => cancelAnimationFrame(frame);
  }, [project.id]);

  const close = useCallback(() => {
    setOpen(false);
    if (window.location.hash === `#${project.id}`) {
      const { pathname, search } = window.location;
      window.history.replaceState(window.history.state, "", pathname + search);
    }
  }, [project.id]);

  return (
    <>
      <article id={project.id} className={styles.card} aria-labelledby={titleId}>
        <div className={`${styles.thumb} ${styles[tintFor(project)]}`}>
          {project.imageSrc ? (
            <Image
              src={project.imageSrc}
              alt=""
              fill
              sizes="(min-width: 1000px) 380px, (min-width: 620px) 50vw, 100vw"
              className={styles.thumbImage}
            />
          ) : (
            <Placeholder />
          )}
          {chip ? <span className={styles.chip}>{chip}</span> : null}
        </div>

        <div className={styles.body}>
          <Heading id={titleId} className={styles.name}>
            {project.name}
          </Heading>
          <p className={styles.subtitle}>{project.subtitle}</p>
          <p className={styles.summary}>{project.summary}</p>

          {project.outcome ? (
            <p className={styles.outcome}>
              <span className={styles.outcomeLabel}>Result</span>
              {project.outcome}
            </p>
          ) : null}

          <p className={styles.meta}>
            {project.role} · {project.kind}
          </p>

          <button
            type="button"
            className={styles.open}
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
          >
            Read the case study
            <span className="srOnly">: {project.name}</span>
            <HiArrowNarrowRight className={styles.openIcon} aria-hidden="true" />
          </button>
        </div>
      </article>

      <ProjectDossier project={project} open={open} onClose={close} />
    </>
  );
};

/* ────────────────────────────────────────────────────────────────────────── */
/* Dossier dialog                                                            */
/* ────────────────────────────────────────────────────────────────────────── */

/**
 * The full write-up for one project in a native modal <dialog>: the browser
 * traps focus, Escape closes it and focus returns to the button that opened
 * it. Controlled: pass `open`, and an `onClose` that sets it back to false.
 */
export const ProjectDossier = ({ project, open = false, onClose }) => {
  const ref = useRef(null);
  const lenisRef = useSmoothScroll();
  const titleId = useId();
  const summaryId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (!open) {
      if (dialog.open) dialog.close();
      return;
    }

    if (!dialog.open) dialog.showModal();
    // Lenis drives the page scroll; keep the page behind the dialog still.
    // The dialog itself carries data-lenis-prevent, so it scrolls natively.
    const lenis = lenisRef.current;
    lenis?.stop();
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
      lenis?.start();
    };
  }, [open, lenisRef]);

  // Native close (Escape, the close button, a backdrop click) reports back.
  const handleClose = () => onClose?.();

  // The dialog fills the viewport; a click on it outside the panel closes it.
  const handleClick = (event) => {
    if (event.target === ref.current) ref.current.close();
  };

  const metrics = project.metrics ?? [];
  const highlights = project.highlights ?? [];
  const stack = Object.entries(project.stack ?? {});
  const links = project.links ?? [];

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby={titleId}
      aria-describedby={summaryId}
      onClose={handleClose}
      onClick={handleClick}
      data-lenis-prevent
    >
      {open ? (
        <div className={styles.panel}>
          <div className={styles.panelBar}>
            <span className={styles.panelKind}>{chipLabel(project)}</span>
            <button
              type="button"
              className={styles.close}
              onClick={() => ref.current?.close()}
              aria-label={`Close the ${project.name} case study`}
            >
              <IoClose aria-hidden="true" />
            </button>
          </div>

          <header className={styles.head}>
            <h2 id={titleId} className={styles.dossierName}>
              {project.name}
            </h2>
            <p className={styles.dossierSubtitle}>{project.subtitle}</p>

            <dl className={styles.facts}>
              <div>
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>Period</dt>
                <dd>{project.period}</dd>
              </div>
              <div>
                <dt>Scope</dt>
                <dd>{project.kind}</dd>
              </div>
              {project.domain ? (
                <div>
                  <dt>Domain</dt>
                  <dd>{project.domain}</dd>
                </div>
              ) : null}
            </dl>
          </header>

          {project.imageSrc ? (
            <div className={styles.dossierImage}>
              <Image
                src={project.imageSrc}
                alt={`${project.name} interface`}
                width={1200}
                height={675}
                sizes="(min-width: 880px) 800px, 100vw"
              />
            </div>
          ) : null}

          <p id={summaryId} className={styles.lead}>
            {project.summary}
          </p>

          {project.outcome ? (
            <p className={styles.outcome}>
              <span className={styles.outcomeLabel}>Result</span>
              {project.outcome}
            </p>
          ) : null}

          {metrics.length ? (
            <section className={styles.block}>
              <h3 className={styles.blockTitle}>By the numbers</h3>
              <ul className={styles.metrics}>
                {metrics.map((m) => (
                  <li key={m.label}>
                    <span className={styles.metricValue}>{m.value}</span>
                    <span className={styles.metricLabel}>{m.label}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {project.problem || project.approach ? (
            <div className={styles.twoUp}>
              {project.problem ? (
                <section className={styles.block}>
                  <h3 className={styles.blockTitle}>The problem</h3>
                  <p className={styles.prose}>{project.problem}</p>
                </section>
              ) : null}
              {project.approach ? (
                <section className={styles.block}>
                  <h3 className={styles.blockTitle}>The approach</h3>
                  <p className={styles.prose}>{project.approach}</p>
                </section>
              ) : null}
            </div>
          ) : null}

          {highlights.length ? (
            <section className={styles.block}>
              <h3 className={styles.blockTitle}>Engineering highlights</h3>
              <ul className={styles.highlights}>
                {highlights.map((h) => (
                  <li key={h.title}>
                    <h4 className={styles.highlightTitle}>{h.title}</h4>
                    <p className={styles.prose}>{h.body}</p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {stack.length ? (
            <section className={styles.block}>
              <h3 className={styles.blockTitle}>Stack</h3>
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

          <div className={styles.foot}>
            {links.length ? (
              <div className={styles.links}>
                {links.map((l, i) => (
                  <Button
                    key={l.href}
                    href={l.href}
                    size="small"
                    variant={i === 0 ? "primary" : "secondary"}
                    icon={l.type === "github" ? <AiFillGithub /> : <BiLinkExternal />}
                    aria-label={`${l.label}: ${project.name} (opens in a new tab)`}
                  >
                    {l.label}
                  </Button>
                ))}
              </div>
            ) : (
              <p className={styles.private}>
                No public links for this one. Source access is available on
                request during a technical conversation.
              </p>
            )}
          </div>
        </div>
      ) : null}
    </dialog>
  );
};
