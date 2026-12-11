import Link from "next/link";
import { HiArrowNarrowRight } from "react-icons/hi";
import {
  Hero,
  ProjectCard,
  Reveal,
  RevealGroup,
  RevealItem,
  SectionHeader,
  TechMarquee,
} from "@/components";
import { profile } from "@/data/profile";
import { accentMap, caseStudies, projects } from "@/data/projects";
import {
  agencies,
  bookCallHref,
  packages,
  pilot,
  pricingNotes,
  steps,
  services,
  showPrices,
} from "@/data/services";

const SECTION = "relative mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 lg:py-32";

const spec = [
  { key: "Role", value: "Backend & AI development partner" },
  { key: "Base", value: "Lagos, Nigeria · remote worldwide" },
  { key: "Engagement", value: "Paid pilot, then monthly retainer" },
  { key: "Shipped", value: "7 production systems · solo and team" },
];

export default function Home() {
  return (
    <>
      <Hero />

      <TechMarquee />

      {/* ── Profile ─────────────────────────────────────────────────── */}
      <section id="profile" className={SECTION}>
        <SectionHeader
          id="01"
          eyebrow="profile"
          title="Who you'll work with"
          lede="One engineer who owns the backend, ships the AI features and keeps the product running, so your team can keep moving without a new hire."
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div className="grid gap-6">
            {profile.bio.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="text-sm leading-[1.85] text-slate-400 sm:text-[0.95rem]">
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.14} y={40}>
            <div className="panel brackets clip-hud relative overflow-hidden p-7">
              <div className="grid-fine pointer-events-none absolute inset-0 opacity-30" />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <p className="hud-label">At a glance</p>
                  <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-neon-lime" />
                </div>

                <div className="rule-neon my-6" />

                <dl className="grid gap-5">
                  {spec.map((row) => (
                    <div key={row.key}>
                      <dt className="font-mono text-[0.55rem] uppercase tracking-[0.24em] text-slate-600">
                        {row.key}
                      </dt>
                      <dd className="mt-1.5 font-display text-[0.82rem] font-bold uppercase tracking-wider text-slate-200">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="rule-neon my-6" />

                <Link
                  href={bookCallHref}
                  className="group flex items-center justify-between font-mono text-[0.62rem] uppercase tracking-[0.24em] text-neon-cyan/80 transition-colors hover:text-neon-cyan"
                >
                  Book a call
                  <HiArrowNarrowRight className="text-base transition-transform duration-500 group-hover:translate-x-1.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Services ────────────────────────────────────────────────── */}
      <section id="services" className={SECTION}>
        <SectionHeader
          id="02"
          eyebrow="services"
          title="What I can do for you"
          lede="Three service lines, one engineer. I lead with the backend and add AI features and front-end work on top, so you don't need three people for one feature."
        />

        <RevealGroup className="mt-14 grid gap-5 lg:grid-cols-3">
          {services.map((service) => {
            const accent = accentMap[service.accent];

            return (
              <RevealItem key={service.index}>
                <article className="group panel panel-hover brackets clip-notch relative flex h-full flex-col overflow-hidden p-7">
                  <div
                    className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent ${accent.from} to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100`}
                  />

                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-[0.62rem] tracking-[0.3em] text-slate-600">
                      {service.index}
                    </span>
                    <span
                      className={`h-2 w-2 rotate-45 ${accent.bg} opacity-50 transition-opacity duration-500 group-hover:opacity-100`}
                    />
                  </div>

                  <h3 className="mt-5 font-display text-xl font-black uppercase tracking-wide text-white">
                    {service.title}
                  </h3>

                  <p className={`mt-2 text-[0.9rem] ${accent.text}`}>
                    {service.lead}
                  </p>

                  <p className="mt-3.5 text-[0.84rem] leading-relaxed text-slate-400">
                    {service.body}
                  </p>

                  <ul className="mt-5 grid gap-2">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2.5 text-[0.84rem] leading-snug text-slate-300"
                      >
                        <span className={`mt-[0.45rem] h-1 w-1 shrink-0 ${accent.bg}`} />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                    {service.tags.map((tag) => (
                      <span key={tag} className="chip clip-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </section>

      {/* ── Case studies ────────────────────────────────────────────── */}
      <section id="work" className={SECTION}>
        <SectionHeader
          id="03"
          eyebrow="case studies"
          title="Work I've shipped"
          lede="One case study for each service line. Each one covers the problem, what I built, the stack and the decisions behind it. Team work is labelled as such."
        />

        <RevealGroup className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {caseStudies.map((project) => (
            <RevealItem key={project.id}>
              <ProjectCard project={project} />
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1}>
          <div className="mt-12 flex justify-center">
            <Link
              href="/projects"
              className="btn-neon clip-tag group flex items-center gap-3 px-8 py-4"
            >
              See all {projects.length} projects
              <HiArrowNarrowRight className="text-base transition-transform duration-500 group-hover:translate-x-1.5" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* ── How I work and pricing ──────────────────────────────────── */}
      <section id="pricing" className={SECTION}>
        <SectionHeader
          id="04"
          eyebrow="how I work · pricing"
          title="Start small, then stay"
          lede="Every engagement starts with a small paid pilot, so you can see how I work before you commit. If it goes well, I stay on as your monthly development partner."
        />

        <RevealGroup className="mt-14 grid gap-px border border-white/[0.06] md:grid-cols-3">
          {steps.map((item) => (
            <RevealItem key={item.step}>
              <div className="h-full bg-void-900/70 p-7">
                <span className="font-mono text-[0.58rem] tracking-[0.24em] text-neon-magenta/60">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-base font-bold uppercase tracking-wider text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-[0.84rem] leading-relaxed text-slate-400">
                  {item.body}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.08}>
          <div className="panel brackets clip-hud relative mt-10 flex flex-col gap-5 overflow-hidden p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div className="grid-fine pointer-events-none absolute inset-0 opacity-30" />
            <div className="relative">
              <p className="hud-label">Step one</p>
              <h3 className="mt-3 font-display text-2xl font-black uppercase tracking-wide text-white">
                {pilot.name}
              </h3>
              <p className="mt-2 max-w-xl text-[0.9rem] leading-relaxed text-slate-400">
                {pilot.body}
              </p>
            </div>
            <div className="relative sm:text-right">
              <p className="font-display text-3xl font-black tabular-nums text-neon-cyan">
                {showPrices ? pilot.price : "Priced on a call"}
              </p>
              <p className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-slate-500">
                {pilot.cadence}
              </p>
            </div>
          </div>
        </Reveal>

        <RevealGroup className="mt-5 grid gap-5 lg:grid-cols-3">
          {packages.map((pkg) => (
            <RevealItem key={pkg.name}>
              <article
                className={`panel brackets clip-notch relative flex h-full flex-col overflow-hidden p-7 ${
                  pkg.highlight ? "border-neon-cyan/40" : ""
                }`}
              >
                {pkg.highlight && (
                  <span className="chip clip-tag absolute right-5 top-5 border-neon-cyan/40 text-neon-cyan">
                    Start here
                  </span>
                )}
                <p className="hud-label">Monthly retainer</p>
                <h3 className="mt-3 pr-24 font-display text-lg font-black uppercase leading-tight tracking-wide text-white">
                  {pkg.name}
                </h3>
                <p className="mt-5 font-display text-3xl font-black tabular-nums text-white">
                  {showPrices ? pkg.price : "Priced on a call"}
                </p>
                <p className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-slate-500">
                  {pkg.cadence}
                </p>
                <div className="rule-neon my-6" />
                <ul className="grid gap-2.5">
                  {pkg.includes.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-[0.86rem] leading-snug text-slate-300"
                    >
                      <span className="mt-[0.45rem] h-1 w-1 shrink-0 bg-neon-cyan" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1}>
          <div className="mt-8 grid gap-2">
            {pricingNotes.map((note) => (
              <p key={note} className="text-[0.82rem] leading-relaxed text-slate-500">
                {note}
              </p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={bookCallHref}
              className="btn-neon clip-tag group flex items-center gap-3 px-8 py-4"
            >
              Book a 15-minute call
              <HiArrowNarrowRight className="text-base transition-transform duration-500 group-hover:translate-x-1.5" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* ── Agencies ────────────────────────────────────────────────── */}
      <section id="agencies" className={SECTION}>
        <Reveal y={40}>
          <div className="panel brackets clip-hud relative grid gap-10 overflow-hidden p-8 sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            <div className="grid-fine pointer-events-none absolute inset-0 opacity-30" />
            <div className="relative">
              <p className="hud-label">05 · for agencies</p>
              <h2 className="mt-5 font-display text-3xl font-black uppercase leading-[1.05] tracking-wide text-white sm:text-4xl">
                {agencies.title}
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-slate-400 sm:text-base">
                {agencies.body}
              </p>
            </div>
            <ul className="relative grid content-center gap-4">
              {agencies.points.map((point) => (
                <li
                  key={point}
                  className="flex gap-3 border-l border-neon-violet/40 pl-4 text-[0.92rem] leading-relaxed text-slate-300"
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* ── Principles ──────────────────────────────────────────────── */}
      <section id="principles" className={SECTION}>
        <SectionHeader
          id="06"
          eyebrow="engineering principles"
          title="How I make decisions"
          lede="The rules I apply before anyone asks me to."
        />

        <RevealGroup className="mt-14 grid gap-px border border-white/[0.06] sm:grid-cols-2">
          {profile.principles.map((principle, i) => (
            <RevealItem key={principle.title}>
              <div className="h-full bg-void-900/70 p-7 transition-colors duration-500 hover:bg-void-800/80">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[0.58rem] tracking-[0.24em] text-neon-magenta/60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-base font-bold uppercase tracking-wider text-white">
                    {principle.title}
                  </h3>
                </div>
                <p className="mt-3 pl-7 text-[0.84rem] leading-relaxed text-slate-400">
                  {principle.body}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* ── Stack ───────────────────────────────────────────────────── */}
      <section id="stack" className={SECTION}>
        <SectionHeader
          id="07"
          eyebrow="technology"
          title="Working stack"
          lede="Tools I have used in production, grouped by where they sit in the system."
        />

        <RevealGroup className="mt-14 grid gap-9 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(profile.stack).map(([group, items]) => (
            <RevealItem key={group}>
              <div className="group">
                <div className="flex items-center gap-3">
                  <span className="h-[1px] w-6 bg-neon-cyan/40 transition-all duration-500 group-hover:w-10" />
                  <p className="hud-label">{group}</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {items.map((item) => (
                    <span key={item} className="chip clip-tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <TechMarquee reverse />

      {/* ── Closing call to action ──────────────────────────────────── */}
      <section className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <Reveal y={40}>
          <div className="panel brackets clip-hud relative overflow-hidden p-9 text-center sm:p-14">
            <div className="grid-fine pointer-events-none absolute inset-0 opacity-30" />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(60% 80% at 50% 0%, rgba(0,229,255,0.09), transparent 70%)",
              }}
            />

            <div className="relative">
              <p className="hud-label">next step</p>

              <h2 className="mx-auto mt-6 max-w-3xl font-display text-3xl font-black uppercase leading-[1.06] tracking-wide text-white sm:text-4xl lg:text-5xl">
                Have a backlog that needs a{" "}
                <span className="text-neon-cyan text-glow-cyan">
                  backend engineer
                </span>
                ?
              </h2>

              <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-slate-400">
                Book a 15-minute call and tell me what you&apos;re building.
                Calls run from 3 to 5 PM Lagos time, which is morning in New
                York and afternoon in London.
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href={bookCallHref}
                  className="btn-neon clip-tag group flex items-center gap-3 px-8 py-4"
                >
                  Book a 15-minute call
                  <HiArrowNarrowRight className="text-base transition-transform duration-500 group-hover:translate-x-1.5" />
                </Link>
                <Link
                  href={`mailto:${profile.email}`}
                  className="btn-ghost clip-tag px-8 py-4"
                >
                  {profile.email}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
