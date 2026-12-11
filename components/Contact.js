"use client";
import Link from "next/link";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { BiSolidPaperPlane } from "react-icons/bi";
import { ImSpinner9 } from "react-icons/im";
import { profile } from "@/data/profile";
import { availability, bookingUrl } from "@/data/services";
import { InputField } from "./Input";
import { Socials } from "./Socials";
import { Reveal } from "./Reveal";
import { ScrambleText } from "./ScrambleText";

export const Contact = () => {
  const [sending, setSending] = useState(false);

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
    <div className="mx-auto grid max-w-7xl gap-14 px-5 pb-24 pt-32 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-20 lg:pt-40">
      {/* Left column */}
      <div>
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-8 bg-neon-cyan/50" />
            <span className="hud-label">start a project</span>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="mt-6 font-display text-4xl font-black uppercase leading-[0.95] tracking-wide text-white sm:text-5xl lg:text-6xl">
            <ScrambleText text="Get in" tickMs={26} charsPerTick={1} />
            <br />
            <span className="text-neon-cyan text-glow-cyan">
              <ScrambleText text="touch" tickMs={26} charsPerTick={1} delay={220} />
            </span>
          </h1>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-slate-400">
            Tell me what you&apos;re building and what&apos;s slowing it down.
            I&apos;ll reply by email, and if it sounds like a fit we&apos;ll
            book a 15-minute call. You don&apos;t need a full spec, just
            what you have in mind.
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-10 grid gap-px border border-white/[0.06]">
            <div className="bg-void-900/70 p-5">
              <p className="hud-label">Email me</p>
              <Link
                href={`mailto:${profile.email}`}
                className="mt-2 block break-all font-mono text-sm tracking-wide text-slate-200 transition-colors hover:text-neon-cyan"
              >
                {profile.email}
              </Link>
            </div>
            <div className="bg-void-900/70 p-5">
              <p className="hud-label">Time zone</p>
              <p className="mt-2 font-mono text-sm tracking-wide text-slate-200">
                {availability.timezone}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-500">
                {availability.overlap}
              </p>
            </div>
            <div className="bg-void-900/70 p-5">
              <p className="hud-label">Availability</p>
              <p className="mt-2 flex items-center gap-2.5 font-mono text-sm tracking-wide text-slate-200">
                <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-neon-lime" />
                Taking on new clients
              </p>
              {bookingUrl && (
                <Link
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block font-mono text-xs uppercase tracking-[0.2em] text-neon-cyan/80 underline-offset-4 hover:text-neon-cyan hover:underline"
                >
                  Book a 15-minute call
                </Link>
              )}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.32}>
          <div className="mt-10">
            <p className="hud-label mb-4">Find me online</p>
            <Socials size="lg" />
          </div>
        </Reveal>
      </div>

      {/* Form */}
      <Reveal delay={0.2} y={40}>
        <form
          onSubmit={handleSubmit}
          className="panel brackets clip-hud relative p-7 sm:p-10"
        >
          <div className="grid-fine pointer-events-none absolute inset-0 opacity-40" />

          <div className="relative">
            <div className="flex items-center justify-between">
              <p className="hud-label">Send me a message</p>
              <div className="flex gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-neon-magenta/60" />
                <span className="h-1.5 w-1.5 rounded-full bg-neon-amber/60" />
                <span className="h-1.5 w-1.5 rounded-full bg-neon-lime/60" />
              </div>
            </div>

            <div className="rule-neon my-6" />

            <div className="grid gap-6">
              <InputField name="name" label="Your name" placeholder="e.g. Jane Smith" />
              <InputField
                type="email"
                name="email"
                label="Your email"
                placeholder="you@example.com"
              />
              <InputField
                textarea
                name="message"
                label="Your message"
                placeholder="How can I help?"
                rows={6}
              />

              <button
                type="submit"
                disabled={sending}
                className="btn-neon clip-tag mt-2 flex items-center justify-center gap-3 px-8 py-4 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span>{sending ? "Opening email…" : "Send message"}</span>
                {sending ? (
                  <ImSpinner9 className="animate-spin text-base" />
                ) : (
                  <BiSolidPaperPlane className="text-base" />
                )}
              </button>
            </div>
          </div>
        </form>
      </Reveal>

      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: "#0c1020",
            color: "#dbe4f0",
            border: "1px solid rgba(0,229,255,0.25)",
            borderRadius: 0,
            fontSize: "0.8rem",
            fontFamily: "var(--font-mono), monospace",
            letterSpacing: "0.04em",
          },
        }}
      />
    </div>
  );
};
