import { ContactSection } from "@/components/sections/ContactSection";
import styles from "./page.module.css";

export const metadata = {
  title: "Contact",
  description:
    "Send a message about your project. Knowledge Okhakumhe works with startups and agencies worldwide on backend, AI integration and full-stack work.",
};

/** The same contact block as the home page, with "Let's talk" as the page's h1. */
export default function Page() {
  return <ContactSection as="h1" className={styles.page} />;
}
