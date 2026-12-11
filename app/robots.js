import { absolute } from "@/utils/seo";

/** /robots.txt: everything may be crawled; points crawlers at the sitemap. */
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absolute("/sitemap.xml"),
  };
}
