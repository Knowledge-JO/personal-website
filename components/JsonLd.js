/**
 * Writes schema.org structured data into the page for search engines.
 * "<" is escaped so text inside the data can never close the script tag.
 */
export function JsonLd({ data }) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data }).replace(
    /</g,
    "\\u003c"
  );
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
