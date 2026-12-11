import { Contact } from "@/components";
import styles from "./page.module.css";

export const metadata = {
  title: "Contact",
  description:
    "Send a message about your project. Knowledge Okhakumhe works with startups and agencies worldwide on backend, AI integration and full-stack work.",
};

export default function Page() {
  return (
    <section id="contact" className={styles.page} aria-labelledby="contact-page-title">
      <h1 id="contact-page-title" className="srOnly">
        Contact
      </h1>
      <div className="container">
        <Contact />
      </div>
    </section>
  );
}
