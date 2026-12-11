import Link from "next/link";
import { ProjectCard } from "@/components";
import { projects } from "@/data/projects";
import styles from "./page.module.css";

export const metadata = {
  title: "All projects",
  description:
    "AI infrastructure and production systems by Knowledge Okhakumhe: a WhatsApp-native agentic commerce platform, a dual-boundary MCP server, a voice-first companion API, and supporting backends.",
};

export default function Projects() {
  return (
    <div className={styles.page}>
      <div className="container">
        <header className={styles.header}>
          <h1 className={`hSection ${styles.title}`}>
            <span data-scroll-reveal="chars" data-font-weight-hover data-rest="700" data-near="200">
              All
            </span>{" "}
            <span
              className="alt"
              data-scroll-reveal="chars"
              data-font-weight-hover
              data-rest="300"
              data-near="800"
            >
              projects
            </span>
          </h1>
          <p className={`para ${styles.intro}`} data-scroll-reveal="lines">
            Nine systems, AI infrastructure first. Team work is labelled.
            Metrics are counted from source (endpoints, tools, tables), not
            lines of code.
          </p>
        </header>

        <ul className={styles.grid}>
          {projects.map((project) => (
            <li key={project.id} className={styles.item}>
              <ProjectCard project={project} headingAs="h2" />
            </li>
          ))}
        </ul>

        <aside className={styles.note}>
          <p className="para">
            Several of these systems are private client or commercial
            repositories, so source access is available on request during a
            technical conversation.
          </p>
          <Link href="/#contact" className={styles.cta}>
            <span data-draw-line="hover">Request a walkthrough</span>
          </Link>
        </aside>
      </div>
    </div>
  );
}
