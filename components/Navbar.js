"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { HiMenuAlt4, HiX } from "react-icons/hi";
import { bookCallHref } from "@/data/services";
import { lockScroll } from "@/utils/scrollLock";
import { Button } from "./ui/Button";
import { useSmoothScroll } from "./SmoothScroll";
import styles from "./Navbar.module.css";

const links = [
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Contact", href: "/#contact" },
];

const DESKTOP = "(min-width: 900px)";

export const Navbar = () => {
  const pathname = usePathname();
  const lenisRef = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  const panelRef = useRef(null);

  // Close the menu on navigation. Adjusting during render rather than from an
  // effect avoids committing a frame with the panel still open.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // One scroll read per frame at most.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 8);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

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

  // While open: lock the page, stop Lenis, make the covered page inert so Tab
  // stays in the bar and the panel, focus the first link, close on Escape and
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
      <header className={`${styles.bar} ${scrolled || open ? styles.scrolled : ""}`}>
        <div className={`container ${styles.inner}`}>
          <Link href="/" className={styles.brand} onClick={onBrandClick}>
            Knowledge Okhakumhe
          </Link>

          <nav aria-label="Main" className={styles.desktopNav}>
            <ul className={styles.list}>
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.link}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.actions}>
            <Button href={bookCallHref} size="small" className={styles.cta}>
              Book a call
            </Button>

            <button
              ref={toggleRef}
              type="button"
              className={styles.toggle}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => (open ? close() : setOpen(true))}
            >
              {open ? <HiX aria-hidden="true" /> : <HiMenuAlt4 aria-hidden="true" />}
              <span className="srOnly">Menu</span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={panelRef}
        className={`${styles.panel} ${open ? styles.panelOpen : ""}`}
        data-lenis-prevent
      >
        <nav aria-label="Menu" className="container">
          <ul className={styles.panelList}>
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={styles.panelLink} onClick={() => close()}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button href={bookCallHref} block onClick={() => close()} className={styles.panelCta}>
            Book a call
          </Button>
        </nav>
      </div>
    </>
  );
};
