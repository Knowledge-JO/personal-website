import { ContactSection } from "@/components/sections/ContactSection";
import styles from "./page.module.css";

const description =
  "Send a message about your project. Knowledge Okhakumhe works with startups and agencies worldwide on backend, AI integration and full-stack work.";

export const metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | Knowledge Okhakumhe",
    description,
    url: "/contact",
    siteName: "Knowledge Okhakumhe",
    type: "website",
  },
};

/** The same contact block as the home page, with "Let's talk" as the page's h1. */
export default function Page() {
  return <ContactSection as="h1" className={styles.page} />;
}
