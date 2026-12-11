"use client";
import { useId, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { profile } from "@/data/profile";
import { Button } from "./ui/Button";
import { InputField } from "./Input";
import styles from "./Contact.module.css";

/**
 * The message form. ContactSection places it beside the heading and the
 * call times. `titleAs` sets the form's (visually hidden) heading level so
 * it sits one below the page's heading: "h3" under the home page's h2,
 * "h2" under the /contact page's h1.
 */
export const Contact = ({ titleAs = "h3" }) => {
  const [sending, setSending] = useState(false);
  const formTitleId = useId();
  const FormTitle = titleAs;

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
    <>
      <form className={styles.form} onSubmit={handleSubmit} aria-labelledby={formTitleId}>
        <FormTitle id={formTitleId} className="srOnly">
          Send me a message
        </FormTitle>

        <div className={styles.fields}>
          <InputField name="name" label="Name" placeholder="Jane Smith" autoComplete="name" />
          <InputField
            type="email"
            name="email"
            label="Email"
            placeholder="you@example.com"
            autoComplete="email"
            spellCheck={false}
          />
          <InputField
            textarea
            name="message"
            label="What are you building?"
            placeholder="What it is, and what's slowing it down"
            rows={5}
          />
        </div>

        <div className={styles.actions}>
          <Button type="submit" disabled={sending} aria-busy={sending} className={styles.submit}>
            {sending ? "Opening email…" : "Send message"}
          </Button>
          <p className={styles.formNote}>
            The form opens your email app with the message filled in.
          </p>
        </div>
      </form>

      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: "var(--white)",
            color: "var(--ink)",
            border: "1px solid var(--line-strong)",
            borderRadius: "0.25rem",
            boxShadow: "0 1rem 2rem -1rem rgb(22 24 27 / 0.35)",
            fontFamily: "var(--font-sans)",
            fontSize: "15px",
            padding: "12px 16px",
          },
          success: { iconTheme: { primary: "var(--emerald)", secondary: "#fff" } },
        }}
      />
    </>
  );
};
