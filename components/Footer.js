import Link from "next/link";
import { profile } from "@/data/profile";
import { bookCallHref } from "@/data/services";
import { Socials } from "./Socials";
import styles from "./Footer.module.css";

const city = profile.location.split(" · ")[0];

/** Night green band: name, the two ways to reach me, socials, and the small print. */
export const Footer = () => (
  <footer className={styles.footer}>
    <div className={`container ${styles.inner}`}>
      <div className={styles.top}>
        <p className={styles.name}>Knowledge</p>
        <Socials tone="dark" />
      </div>

      <ul className={styles.contact}>
        <li>
          <a href={`mailto:${profile.email}`} className={styles.contactLink}>
            <span data-draw-line="hover">{profile.email}</span>
          </a>
        </li>
        <li>
          <Link href={bookCallHref} className={styles.contactLink}>
            <span data-draw-line="hover">Book a call</span>
          </Link>
        </li>
      </ul>

      <p className={styles.small}>
        © {new Date().getFullYear()} {profile.name}. Based in {city}, working worldwide.
      </p>
    </div>
  </footer>
);
