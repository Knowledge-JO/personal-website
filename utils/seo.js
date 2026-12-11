import { profile } from "@/data/profile";

/**
 * The site's public address. Every canonical link, sitemap entry and
 * structured-data URL is built from it, so a custom domain later is a
 * one-line change here.
 */
export const SITE_URL = "https://knowledge-okhakumhe.vercel.app";

export const SITE_NAME = profile.name;

/** Absolute URL for a path on this site. */
export function absolute(path = "/") {
  return new URL(path, SITE_URL).toString();
}

/** Shortens text to at most `max` characters on a word boundary, for meta descriptions. */
export function clip(text = "", max = 155) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:·—-]+$/, "")}…`;
}

/** The person behind the site, as schema.org data. */
export function personSchema() {
  return {
    "@type": "Person",
    "@id": absolute("/#person"),
    name: profile.name,
    url: SITE_URL,
    jobTitle: "Backend and AI Engineer",
    description: profile.tagline,
    email: `mailto:${profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lagos",
      addressCountry: "NG",
    },
    sameAs: Object.values(profile.socials),
    knowsAbout: [
      "Backend engineering",
      "AI integration",
      "Model Context Protocol",
      "Retrieval-augmented generation",
      "NestJS",
      "PostgreSQL",
      "Next.js",
      "TypeScript",
      "Payment integrations",
    ],
  };
}

/**
 * Fonts for the generated link-preview images, fetched as static TrueType
 * instances when the image is built. If the fetch fails, the image still
 * renders in the default font.
 */
export async function previewFonts() {
  const families = [
    { query: "Archivo:wdth,wght@75,700", name: "Archivo", weight: 700 },
    { query: "Playfair:opsz,wght@60,300", name: "Playfair", weight: 300 },
  ];
  const loaded = await Promise.all(
    families.map(async ({ query, name, weight }) => {
      try {
        const css = await fetch(`https://fonts.googleapis.com/css2?family=${query}`, {
          signal: AbortSignal.timeout(5000),
        }).then((res) => res.text());
        const src = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
        if (!src) return null;
        const data = await fetch(src, { signal: AbortSignal.timeout(5000) }).then((res) =>
          res.arrayBuffer()
        );
        return { name, data, weight, style: "normal" };
      } catch {
        return null;
      }
    })
  );
  return loaded.filter(Boolean);
}
