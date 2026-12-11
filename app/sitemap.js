import { projects } from "@/data/projects";
import { absolute } from "@/utils/seo";

/** /sitemap.xml: the home page, the project index, each case page and contact. */
export default function sitemap() {
  return [
    { url: absolute("/"), changeFrequency: "monthly", priority: 1 },
    { url: absolute("/projects"), changeFrequency: "monthly", priority: 0.8 },
    ...projects.map((project) => ({
      url: absolute(`/projects/${project.id}`),
      changeFrequency: "yearly",
      priority: 0.6,
    })),
    { url: absolute("/contact"), changeFrequency: "yearly", priority: 0.4 },
  ];
}
