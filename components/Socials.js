import { AiFillGithub, AiFillLinkedin } from "react-icons/ai";
import { FaXTwitter } from "react-icons/fa6";
import { MdAlternateEmail } from "react-icons/md";
import { profile } from "@/data/profile";
import styles from "./Socials.module.css";

const items = [
  { label: "GitHub", href: profile.socials.github, Icon: AiFillGithub },
  { label: "LinkedIn", href: profile.socials.linkedin, Icon: AiFillLinkedin },
  { label: "X", href: profile.socials.x, Icon: FaXTwitter },
  { label: "Email", href: `mailto:${profile.email}`, Icon: MdAlternateEmail },
];

/**
 * Row of icon links to GitHub, LinkedIn, X and email.
 * size: "md" (44px) | "lg" (52px)
 * tone: "light" (on stone) | "dark" (on night green)
 */
export const Socials = ({ className = "", size = "md", tone = "light" }) => (
  <ul className={[styles.list, tone === "dark" ? styles.dark : "", className].filter(Boolean).join(" ")}>
    {items.map(({ label, href, Icon }) => {
      const external = !href.startsWith("mailto:");
      return (
        <li key={label}>
          <a
            href={href}
            className={`${styles.link} ${size === "lg" ? styles.lg : ""}`}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            <Icon aria-hidden="true" />
            <span className="srOnly">
              {label}
              {external ? " (opens in a new tab)" : ""}
            </span>
          </a>
        </li>
      );
    })}
  </ul>
);
