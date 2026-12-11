import { Button, ProjectCard } from "@/components";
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
          <h1 className={styles.title}>All projects</h1>
          <p className={styles.intro}>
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
          <p>
            Several of these systems are private client or commercial
            repositories, so source access is available on request during a
            technical conversation.
          </p>
          <Button href="/#contact" variant="secondary">
            Request a walkthrough
          </Button>
        </aside>
      </div>
    </div>
  );
}
