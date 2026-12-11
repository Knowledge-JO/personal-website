import Link from "next/link";
import { ProjectCard } from "@/components";
import { projects } from "@/data/projects";
import { JsonLd } from "@/components/JsonLd";
import { absolute } from "@/utils/seo";
import styles from "./page.module.css";

const description =
  "Nine systems by Knowledge Okhakumhe: a WhatsApp-native AI commerce platform, an MCP agent tool server, a WhatsApp payments bot, billing and property platforms, and more.";

export const metadata = {
  title: "Projects and case studies",
  description,
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects and case studies | Knowledge Okhakumhe",
    description,
    url: "/projects",
    siteName: "Knowledge Okhakumhe",
    type: "website",
  },
};

const structuredData = {
  "@type": "CollectionPage",
  name: "Projects and case studies",
  url: absolute("/projects"),
  author: { "@id": absolute("/#person") },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: projects.map((project, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: absolute(`/projects/${project.id}`),
      name: project.name,
    })),
  },
};

export default function Projects() {
  return (
    <div className={styles.page}>
      <JsonLd data={structuredData} />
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
