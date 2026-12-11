import { profile } from "@/data/profile";
import styles from "./Footer.module.css";

const links = [
  { label: "GitHub", href: profile.socials.github, external: true },
  { label: "LinkedIn", href: profile.socials.linkedin, external: true },
  { label: "Email", href: `mailto:${profile.email}`, external: false },
];

export const Footer = () => (
  <footer className={styles.footer}>
    <div className={`container ${styles.inner}`}>
      <div className={styles.row}>
        <p className={styles.place}>
          {profile.name} · Lagos, Nigeria · working worldwide
        </p>

        <ul className={styles.links}>
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={styles.link}
                {...(link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {link.label}
                {link.external ? <span className="srOnly"> (opens in a new tab)</span> : null}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <p className={styles.copyright}>
        © {new Date().getFullYear()} {profile.name}
      </p>
    </div>
  </footer>
);
