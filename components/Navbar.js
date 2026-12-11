"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { bookCallHref } from "@/data/services";
import { lockScroll } from "@/utils/scrollLock";
import { useSmoothScroll } from "./motion";
import styles from "./Navbar.module.css";

const links = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Pricing", href: "/#pricing" },
];

const DESKTOP = "(min-width: 992px)";

export const Navbar = () => {
  const pathname = usePathname();
  const lenisRef = useSmoothScroll();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);
  const panelRef = useRef(null);

  // Close the menu on navigation. Adjusting during render rather than from an
  // effect avoids committing a frame with the panel still open.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  const close = useCallback(
    (returnFocus = false) => {
      // Restart Lenis straight away so a link's smooth scroll, which runs
      // later in this same click, is not swallowed by a stopped instance.
      lenisRef.current?.start();
      setOpen(false);
      if (returnFocus) toggleRef.current?.focus();
    },
    [lenisRef]
  );

  // Once the page has moved, the bar gets a backing so the name and buttons
  // never sit on top of headlines, card text or form fields.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While open: lock the page, stop Lenis, make the covered page inert so Tab
  // stays in the bar and the menu, focus the first link, close on Escape and
  // when the window grows to the desktop layout.
  useEffect(() => {
    if (!open) return;

    const release = lockScroll();
    const lenis = lenisRef.current;
    lenis?.stop();
    const covered = [document.getElementById("main"), document.querySelector("body > footer")]
      .filter(Boolean);
    covered.forEach((el) => {
      el.inert = true;
    });
    panelRef.current?.querySelector("a")?.focus();

    const onKey = (event) => {
      if (event.key === "Escape") close(true);
    };
    const media = window.matchMedia(DESKTOP);
    const onMedia = () => {
      if (media.matches) close();
    };

    document.addEventListener("keydown", onKey);
    media.addEventListener("change", onMedia);
    return () => {
      document.removeEventListener("keydown", onKey);
      media.removeEventListener("change", onMedia);
      covered.forEach((el) => {
        el.inert = false;
      });
      release();
      lenis?.start();
    };
  }, [open, close, lenisRef]);

  // A menu link closes the menu. Without Lenis (reduced motion) nothing else
  // moves focus, so on a same-page link it goes to the section, not the body.
  const onPanelLink = (event) => {
    close();
    if (lenisRef.current) return;
    const url = new URL(event.currentTarget.href);
    if (url.pathname !== window.location.pathname || !url.hash) return;
    requestAnimationFrame(() => {
      const section = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!section) return;
      if (!section.hasAttribute("tabindex")) section.setAttribute("tabindex", "-1");
      section.focus({ preventScroll: true });
    });
  };

  // Clicking the name while already on the home page glides back to the top.
  const onBrandClick = (event) => {
    if (open) close();
    const lenis = lenisRef.current;
    if (pathname !== "/" || !lenis) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (window.location.hash) window.history.pushState(null, "", "/");
    lenis.scrollTo(0);
  };

  return (
    <>
      <header
        className={`${styles.bar} ${open ? styles.barOpen : ""} ${scrolled ? styles.barScrolled : ""}`}
      >
        <div className={styles.inner}>
          <Link href="/" className={styles.brand} onClick={onBrandClick}>
            Knowledge
          </Link>

          <nav aria-label="Main" className={styles.desktopNav}>
            <ul className={styles.pill}>
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link}>
                    <span data-draw-line="hover">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.actions}>
            <Link href={bookCallHref} className={styles.cta} onClick={() => open && close()}>
              <span className={styles.ctaDot} aria-hidden="true" />
              Book a call
            </Link>

            <button
              ref={toggleRef}
              type="button"
              className={styles.toggle}
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => (open ? close() : setOpen(true))}
            >
              <span className={styles.toggleLines} aria-hidden="true" />
              <span className="srOnly">Menu</span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="site-menu"
        ref={panelRef}
        className={`${styles.panel} ${open ? styles.panelOpen : ""}`}
        data-lenis-prevent
      >
        <nav aria-label="Menu" className={styles.panelNav}>
          <ul className={styles.panelList}>
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={styles.panelLink} onClick={onPanelLink}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href={bookCallHref} className={styles.panelCta} onClick={onPanelLink}>
            Book a 15-minute call
          </Link>
        </nav>
      </div>
    </>
  );
};
