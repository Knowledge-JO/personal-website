"use client";
import { useId, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { HiArrowNarrowRight } from "react-icons/hi";
import { profile } from "@/data/profile";
import { availability, bookingUrl } from "@/data/services";
import { Button } from "./ui/Button";
import { InputField } from "./Input";
import { Socials } from "./Socials";
import styles from "./Contact.module.css";

/**
 * The contact block: details on the left, a message form on the right.
 * It renders no outer section or page padding; the page places it.
 */
export const Contact = () => {
  const [sending, setSending] = useState(false);
  const formTitleId = useId();

  /**
   * There is no backend behind this site, so rather than swallow the message
   * the form hands off to the visitor's mail client with everything prefilled.
   */
  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get("name")?.trim();
    const email = data.get("email")?.trim();
    const message = data.get("message")?.trim();

    if (!name || !email || !message) {
      toast.error("Please fill in your name, email and message.");
      return;
    }

    setSending(true);

    const subject = encodeURIComponent(`New message from ${name}`);
    const body = encodeURIComponent(`${message}\n\n—\n${name}\n${email}`);

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      setSending(false);
      toast.success("Opening your email app. Just press send there.");
    }, 700);
  };

  return (
    <div className={styles.grid}>
      <div className={styles.info}>
        <h2 className={styles.title}>Start a project</h2>
        <p className={styles.intro}>
          Tell me what you&apos;re building and what&apos;s slowing it down.
          I&apos;ll reply by email, and if it sounds like a fit we&apos;ll book
          a 15-minute call. You don&apos;t need a full spec, just what you have
          in mind.
        </p>

        <dl className={styles.details}>
          <div className={styles.detail}>
            <dt className={styles.detailLabel}>Email</dt>
            <dd>
              <a className={styles.email} href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </dd>
          </div>

          <div className={styles.detail}>
            <dt className={styles.detailLabel}>Time zone</dt>
            <dd className={styles.detailValue}>{availability.timezone}</dd>
            <dd className={styles.detailNote}>{availability.overlap}</dd>
          </div>

          <div className={styles.detail}>
            <dt className={styles.detailLabel}>Availability</dt>
            <dd className={styles.detailValue}>
              <span className={styles.liveDot} aria-hidden="true" />
              Taking on new clients
            </dd>
            {bookingUrl ? (
              <dd className={styles.booking}>
                <Button
                  href={bookingUrl}
                  variant="secondary"
                  size="small"
                  icon={<HiArrowNarrowRight />}
                >
                  Book a 15-minute call
                </Button>
              </dd>
            ) : null}
          </div>
        </dl>

        <div className={styles.socials}>
          <p className={styles.socialsLabel}>Find me online</p>
          <Socials />
        </div>
      </div>

      <form
        className={styles.form}
        onSubmit={handleSubmit}
        aria-labelledby={formTitleId}
      >
        <h3 id={formTitleId} className={styles.formTitle}>
          Send me a message
        </h3>
        <p className={styles.formNote}>
          The form opens your email app with the message filled in.
        </p>

        <div className={styles.fields}>
          <InputField
            name="name"
            label="Your name"
            placeholder="e.g. Jane Smith"
            autoComplete="name"
          />
          <InputField
            type="email"
            name="email"
            label="Your email"
            placeholder="you@example.com"
            autoComplete="email"
          />
          <InputField
            textarea
            name="message"
            label="Your message"
            placeholder="How can I help?"
            rows={6}
          />

          <Button
            type="submit"
            block
            disabled={sending}
            aria-busy={sending}
            className={styles.submit}
            icon={sending ? null : <HiArrowNarrowRight />}
          >
            {sending ? "Opening email…" : "Send message"}
          </Button>
        </div>
      </form>

      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: "var(--bg)",
            color: "var(--ink)",
            border: "1px solid var(--line)",
            borderRadius: "var(--radius-sm)",
            boxShadow: "var(--shadow-card)",
            fontFamily: "var(--font-body)",
            fontSize: "var(--text-small)",
            padding: "12px 16px",
          },
          success: { iconTheme: { primary: "var(--live)", secondary: "#fff" } },
        }}
      />
    </div>
  );
};
