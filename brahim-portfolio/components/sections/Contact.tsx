"use client";

import { useEffect, useRef, useState, type FormEvent, type PointerEvent } from "react";
import { captain } from "@/lib/data";
import { scrollToId } from "@/lib/utils";
import { useLenis } from "@/components/providers/SmoothScroll";
import CompassDial from "@/components/ui/CompassDial";
import OceanBackdrop from "@/components/ui/OceanBackdrop";
import SectionBlend from "@/components/ui/SectionBlend";
import {
  ArrowUpRight,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  Sparkle,
} from "@/components/ui/Icons";

/**
 * Eternal Pose. The needle keeps turning toward the contact links, and the
 * dial tilts in 3D under the pointer. Activating it jumps to the links.
 */
function EternalPose() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const needleRef = useRef<SVGGElement>(null);
  const angleRef = useRef(0);
  const lenis = useLenis();

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const button = buttonRef.current;
      const target = document.getElementById("contact-links");
      const needle = needleRef.current;
      if (button && target && needle) {
        const a = button.getBoundingClientRect();
        const b = target.getBoundingClientRect();
        const dx = b.left + b.width / 2 - (a.left + a.width / 2);
        const dy = b.top + b.height / 2 - (a.top + a.height / 2);
        const desired = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
        const delta = ((desired - angleRef.current + 540) % 360) - 180;
        angleRef.current += delta * 0.07;
        needle.style.transform = `rotate(${angleRef.current.toFixed(2)}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const tilt = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== "mouse") return;
    const inner = event.currentTarget.querySelector<HTMLElement>("[data-compass]");
    if (!inner) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    inner.style.transform = `perspective(700px) rotateX(${(-py * 16).toFixed(2)}deg) rotateY(${(px * 18).toFixed(2)}deg)`;
  };

  const resetTilt = (event: PointerEvent<HTMLButtonElement>) => {
    const inner = event.currentTarget.querySelector<HTMLElement>("[data-compass]");
    if (inner) inner.style.transform = "perspective(700px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={() => scrollToId("#contact-links", lenis)}
      onPointerMove={tilt}
      onPointerLeave={resetTilt}
      aria-label="NSEW compass — Eternal Pose. It always points to the contact links. Activate to jump to them."
      className="group rounded-full transition-transform duration-300 hover:scale-[1.03]"
    >
      <span className="relative block rounded-full">
        <span
          aria-hidden="true"
          className="absolute -inset-4 rounded-full bg-gold/30 opacity-70 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
        />
        <span className="relative block">
          <span
            aria-hidden="true"
            className="absolute inset-x-4 -bottom-3 h-5 rounded-full bg-black/45 blur-lg"
          />
          <span
            data-compass
            className="relative block rounded-full transition-transform duration-200 [transform-style:preserve-3d]"
          >
            <CompassDial
              angle={0}
              size={196}
              needleRef={needleRef}
              className="relative drop-shadow-[0_18px_40px_rgba(0,0,0,0.55)]"
            />
          </span>
        </span>
      </span>
    </button>
  );
}

/** Web3Forms delivers the message to the inbox linked to this public access key. */
const FORM_ENDPOINT = "https://api.web3forms.com/submit";
const FORM_KEY = (process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "").trim();

type FormStatus = "idle" | "sending" | "sent" | "error" | "opened";

/** Closing scene: the next adventure starts here. */
export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const lenis = useLenis();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(captain.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${captain.email}`;
    }
  };

  /** Plain Web3Forms email. Used when the designed-mail route has no key yet. */
  const sendViaWeb3Forms = async (form: HTMLFormElement, name: string, email: string, message: string) => {
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: FORM_KEY,
          subject: `Portfolio message from ${name}`,
          from_name: "Grand Line Portfolio",
          name,
          email,
          message,
        }),
      });
      const result = (await response.json().catch(() => null)) as { success?: boolean; message?: string } | null;
      if (response.ok && result?.success) {
        setStatus("sent");
        form.reset();
        return;
      }
      setErrorMessage(result?.message || "The form service refused the message.");
      setStatus("error");
    } catch {
      setErrorMessage("The network did not answer. Check your connection and try again.");
      setStatus("error");
    }
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    // Honeypot: real visitors never tick this hidden checkbox, bots often do.
    if (data.get("botcheck")) return;
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    setErrorMessage("");
    setStatus("sending");

    // 1. Designed HTML mail: the bottle illustration and the portfolio colours.
    //    The route needs RESEND_API_KEY on the server. Without it, or on a host
    //    without API routes, it answers 503 / 404 and we use the plain fallbacks.
    let designedMailOff = false;
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const result = (await response.json().catch(() => null)) as
        | { ok?: boolean; code?: string; message?: string }
        | null;
      if (response.ok && result?.ok) {
        setStatus("sent");
        form.reset();
        return;
      }
      if (response.status === 503 && result?.code === "designed_mail_off") designedMailOff = true;
      else if (response.status === 404 || response.status === 405) designedMailOff = true;
      else {
        setErrorMessage(result?.message || "The mail service refused the message.");
        setStatus("error");
        return;
      }
    } catch {
      setErrorMessage("The network did not answer. Check your connection and try again.");
      setStatus("error");
      return;
    }

    if (!designedMailOff) return;

    // 2. Plain Web3Forms mail when the designed-mail key is missing.
    if (FORM_KEY) {
      await sendViaWeb3Forms(form, name, email, message);
      return;
    }

    // 3. No mail service at all: open the visitor's mail app, ready to send.
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${captain.email}?subject=${subject}&body=${body}`;
    setStatus("opened");
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#04101d]"
    >
      {/* Final ocean scene at dawn */}
      <OceanBackdrop ship />
      {/* Soft seam: the night above dissolves into the dawn sky */}
      <SectionBlend preset="contact-top" />

      <div className="shell relative z-10 flex flex-1 flex-col pb-7 pt-28 md:pt-36">
        <p className="eyebrow flex items-center gap-3 text-gold">
          <Sparkle className="h-3.5 w-3.5" />
          Contact — The Next Adventure
        </p>
        <h2
          id="contact-heading"
          className="mt-4 max-w-6xl font-display text-[15.5vw] uppercase leading-[0.84] text-foam [text-shadow:0_8px_40px_rgba(0,0,0,0.65)] sm:text-[7.4rem] lg:text-[8.4rem] xl:text-[9.4rem]"
        >
          The Next <span className="text-gold">Adventure</span> Starts Here.
        </h2>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-start lg:gap-14">
          {/* Eternal Pose */}
          <div className="flex flex-col items-center gap-4 lg:sticky lg:top-28 lg:items-start">
            <div className="rounded-[2rem] border border-gold/25 bg-[#04101d]/60 p-5 backdrop-blur-md">
              <EternalPose />
            </div>
            <p className="max-w-[240px] text-center font-marine text-[9px] font-bold uppercase leading-relaxed tracking-[0.24em] text-foam/60 lg:text-left">
              Eternal Pose · always points to the next crewmate
            </p>
          </div>

          {/* Links and form */}
          <div id="contact-links" className="grid scroll-mt-28 gap-5 md:grid-cols-2">
            <div className="rounded-3xl border border-foam/15 bg-[#04101d]/75 p-6 backdrop-blur-md md:p-7">
              <h3 className="font-display text-3xl uppercase leading-none text-foam">Raise a flag</h3>
              <p className="mt-2 text-sm leading-relaxed text-foam/65">
                Find Brahim on GitHub, write an email, or copy the address for later.
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href={captain.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-center gap-3 rounded-xl border border-foam/10 bg-foam/[0.04] px-4 py-3.5 transition-colors hover:border-gold hover:bg-gold/10"
                >
                  <GitHubIcon className="h-5 w-5 shrink-0 text-gold" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-foam/50">
                      GitHub
                    </span>
                    <span className="block truncate text-sm font-semibold text-foam">
                      {captain.githubHandle}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-foam/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
                </a>

                <div className="flex items-stretch gap-2">
                  <a
                    href={`mailto:${captain.email}`}
                    className="group flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-foam/10 bg-foam/[0.04] px-4 py-3.5 transition-colors hover:border-gold hover:bg-gold/10"
                  >
                    <MailIcon className="h-5 w-5 shrink-0 text-gold" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-foam/50">
                        Email
                      </span>
                      <span className="block truncate text-sm font-semibold text-foam">
                        {captain.email}
                      </span>
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label={copied ? "Email address copied" : "Copy email address"}
                    className="flex w-[52px] shrink-0 items-center justify-center rounded-xl border border-foam/10 bg-foam/[0.04] text-foam/70 transition-colors hover:border-gold hover:text-gold"
                  >
                    {copied ? (
                      <CheckIcon className="h-5 w-5 text-emerald-300" />
                    ) : (
                      <CopyIcon className="h-5 w-5" />
                    )}
                  </button>
                </div>

                {captain.linkedin && (
                  <a
                    href={captain.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center gap-3 rounded-xl border border-foam/10 bg-foam/[0.04] px-4 py-3.5 transition-colors hover:border-gold hover:bg-gold/10"
                  >
                    <LinkedInIcon className="h-5 w-5 shrink-0 text-gold" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-foam/50">
                        LinkedIn
                      </span>
                      <span className="block truncate text-sm font-semibold text-foam">
                        Brahim El Habchi
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-foam/50" />
                  </a>
                )}
              </div>

              <p role="status" aria-live="polite" className="mt-3 min-h-5 text-xs font-semibold text-emerald-300">
                {copied ? "Email address copied to your clipboard." : ""}
              </p>
              <p className="mt-1 text-[10px] font-bold uppercase leading-relaxed tracking-[0.2em] text-foam/45">
                {captain.location} · {captain.education} · Full Stack, AI &amp; ML
              </p>
            </div>

            <form
              onSubmit={submit}
              className="rounded-3xl border border-foam/15 bg-[#04101d]/75 p-6 backdrop-blur-md md:p-7"
            >
              <h3 className="font-display text-3xl uppercase leading-none text-foam">Send a bottle</h3>
              <p className="mt-2 text-sm leading-relaxed text-foam/65">
                Write a message here. It goes straight to Brahim&apos;s inbox, and your email is
                set as the reply address.
              </p>
              <div className="mt-5 space-y-3">
                {/* Web3Forms honeypot. Hidden from people and from assistive tech. */}
                <input
                  type="checkbox"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />
                <label className="block">
                  <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.22em] text-foam/55">
                    Name
                  </span>
                  <input
                    required
                    name="name"
                    autoComplete="name"
                    placeholder="Your name"
                    className="field-dark"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.22em] text-foam/55">
                    Email
                  </span>
                  <input
                    required
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="field-dark"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.22em] text-foam/55">
                    Message
                  </span>
                  <textarea
                    required
                    name="message"
                    rows={4}
                    placeholder="Tell Brahim about your island…"
                    className="field-dark resize-none"
                  />
                </label>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gold px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.22em] text-ink transition-colors hover:bg-foam disabled:cursor-wait disabled:opacity-70"
                >
                  {status === "sending" ? "Sending…" : status === "sent" ? "Message sent" : "Send message"}
                  {status === "sent" ? (
                    <CheckIcon className="h-4 w-4" />
                  ) : (
                    <ArrowUpRight className="h-4 w-4" />
                  )}
                </button>
                <p role="status" aria-live="polite" className="min-h-5 text-xs font-semibold text-emerald-300">
                  {status === "sent" ? "Message sent. Thank you — Brahim will reply to your email." : ""}
                  {status === "opened" ? (
                    <>
                      The form is not connected yet, so your email app opens with the message ready to
                      send. If nothing opens, write to{" "}
                      <a href={`mailto:${captain.email}`} className="underline underline-offset-2 hover:text-white">
                        {captain.email}
                      </a>
                      .
                    </>
                  ) : (
                    ""
                  )}
                </p>
                {status === "error" && (
                  <p role="alert" className="rounded-lg border border-red-400/40 bg-red-500/10 px-3 py-2 text-xs font-semibold leading-relaxed text-red-200">
                    {errorMessage.replace(/[.!?]+$/, "")}. You can also write to{" "}
                    <a href={`mailto:${captain.email}`} className="underline underline-offset-2 hover:text-white">
                      {captain.email}
                    </a>
                    .
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-14 flex flex-col gap-4 border-t border-foam/15 pt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-foam/55 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {new Date().getFullYear()} {captain.name} · Grand Line Portfolio
          </p>
          <p className="max-w-md normal-case leading-relaxed tracking-normal text-foam/40">
            Unofficial fan project inspired by One Piece. Original design, code and artwork. One
            Piece belongs to its creator and rights holders.
          </p>
          <button
            type="button"
            onClick={() => scrollToId("#top", lenis)}
            className="inline-flex items-center gap-2 uppercase tracking-[0.2em] text-foam/70 transition-colors hover:text-gold"
          >
            Back to the ship
            <ArrowUpRight className="h-4 w-4 -rotate-45" />
          </button>
        </footer>
      </div>
    </section>
  );
}
