"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { captain } from "@/lib/data";
import { cn, scrollToId } from "@/lib/utils";
import { useLenis } from "@/components/providers/SmoothScroll";
import { useEscape, useFocusTrap, useScrollLock } from "@/lib/hooks";
import {
  ArrowUpRight,
  CloseIcon,
  GitHubIcon,
  JollyRoger,
  MailIcon,
  MenuIcon,
} from "@/components/ui/Icons";

const LINKS = [
  { href: "#captain", label: "Captain" },
  { href: "#powers", label: "Powers" },
  { href: "#islands", label: "Islands" },
  { href: "#journey", label: "Journey" },
  { href: "#haki", label: "Haki" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isSoundPlaying, setIsSoundPlaying] = useState(false);
  const [controlError, setControlError] = useState("");
  const menuRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const lenis = useLenis();

  useScrollLock(open);
  useEscape(open, () => setOpen(false));
  useFocusTrap(menuRef, open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const syncFullscreen = () => {
      setIsFullscreen(document.fullscreenElement === document.documentElement);
    };
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => document.removeEventListener("fullscreenchange", syncFullscreen);
  }, []);

  const toggleFullscreen = async () => {
    setControlError("");
    if (!document.fullscreenEnabled) {
      setControlError("Fullscreen is not available in this browser.");
      return;
    }

    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch (error) {
      setControlError(
        error instanceof DOMException && error.name === "NotAllowedError"
          ? "Your browser blocked fullscreen. Please try again."
          : "Fullscreen could not be changed.",
      );
    }
  };

  const toggleSound = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    setControlError("");

    if (!audio.paused) {
      audio.pause();
      return;
    }

    try {
      await audio.play();
    } catch {
      setControlError("Intro music could not be played. Please try again.");
    }
  };

  const go = (href: string) => {
    const wasOpen = open;
    setOpen(false);
    window.setTimeout(() => scrollToId(href, lenis), wasOpen ? 240 : 0);
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/sound/brahim.mp3"
        preload="none"
        loop
        aria-hidden="true"
        onPlay={() => setIsSoundPlaying(true)}
        onPause={() => setIsSoundPlaying(false)}
        onError={() => setControlError("Intro music could not be loaded.")}
      />

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[70] transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled
            ? "border-b border-gold/15 bg-[#04101d]/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="shell flex h-[68px] items-center justify-between md:h-[78px]">
          <button
            type="button"
            onClick={() => go("#top")}
            className="group flex items-center gap-2.5"
          >
            <JollyRoger className="h-9 w-9 transition-transform duration-500 group-hover:rotate-[-8deg]" />
            <span className="font-display text-xl uppercase tracking-[0.08em] text-foam">BEH</span>
            <span className="sr-only">— Brahim El Habchi, back to the top</span>
          </button>

          <nav
            aria-label="Primary"
            className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-6 lg:flex xl:gap-8"
          >
            {LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => go(link.href)}
                className="py-2 text-[11px] font-bold uppercase tracking-[0.22em] text-foam/80 transition-colors hover:text-gold"
              >
                <span className="link-underline">{link.label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <a
              href={captain.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Brahim El Habchi on GitHub"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-foam/20 text-foam transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-ink"
            >
              <GitHubIcon className="h-[18px] w-[18px]" />
            </a>

            <button
              type="button"
              onClick={toggleSound}
              aria-label={isSoundPlaying ? "Pause intro music" : "Play intro music"}
              aria-pressed={isSoundPlaying}
              title={isSoundPlaying ? "Pause intro music" : "Play intro music"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-foam/20 text-foam transition-colors hover:border-gold hover:text-gold lg:hidden"
            >
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 10v4h3l5 4V6l-5 4H4Z" />
                {isSoundPlaying ? (
                  <path d="M16 9a5 5 0 0 1 0 6m2.5-8.5a9 9 0 0 1 0 11" />
                ) : (
                  <path d="m17 9 5 6m0-6-5 6" />
                )}
              </svg>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              aria-pressed={isFullscreen}
              title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-foam/20 text-foam transition-colors hover:border-gold hover:text-gold lg:hidden"
            >
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 9V3h6m12 6V3h-6M3 15v6h6m12-6v6h-6" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => go("#contact")}
              className="hidden items-center gap-2.5 rounded-full bg-gold py-1.5 pl-5 pr-1.5 text-[10.5px] font-bold uppercase tracking-[0.2em] text-ink transition-colors duration-500 hover:bg-foam md:inline-flex"
            >
              Set Sail
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-gold">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="voyage-menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-foam/20 text-foam transition-colors hover:border-gold hover:text-gold lg:hidden"
            >
              <MenuIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
        {controlError && (
          <p
            role="alert"
            className="absolute right-5 top-[calc(100%+0.5rem)] z-[80] max-w-[calc(100vw-2.5rem)] rounded-lg bg-red-950/90 px-3 py-2 text-xs text-red-100"
          >
            {controlError}
          </p>
        )}
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="voyage-menu"
            id="voyage-menu"
            ref={menuRef}
            tabIndex={-1}
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[90] flex flex-col bg-[#04101d] text-foam outline-none lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_80%_0%,rgba(242,182,50,0.18)_0%,rgba(4,16,29,0)_65%)]" />

            <div className="shell relative flex h-[68px] shrink-0 items-center justify-between md:h-[78px]">
              <span className="flex items-center gap-2.5">
                <JollyRoger className="h-9 w-9" />
                <span className="font-display text-xl uppercase tracking-[0.08em]">BEH</span>
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-foam/25 text-foam transition-colors hover:bg-gold hover:text-ink"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <nav
              aria-label="Mobile"
              className="shell relative flex flex-1 flex-col justify-center gap-0.5 overflow-y-auto py-6"
              data-lenis-prevent
            >
              {LINKS.map((link, index) => (
                <motion.button
                  key={link.href}
                  type="button"
                  onClick={() => go(link.href)}
                  initial={{ opacity: 0, y: 34 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.2 + index * 0.05 }}
                  className="group flex items-baseline gap-4 border-b border-foam/10 py-2 text-left"
                >
                  <span className="w-6 shrink-0 text-[10px] font-bold tracking-[0.2em] text-gold">
                    0{index + 1}
                  </span>
                  <span className="font-display text-[12vw] uppercase leading-[0.95] transition-colors group-hover:text-gold min-[480px]:text-[3.2rem]">
                    {link.label}
                  </span>
                  <ArrowUpRight className="ml-auto h-6 w-6 shrink-0 self-center text-foam/35 transition-all duration-500 group-hover:translate-x-1 group-hover:text-gold" />
                </motion.button>
              ))}
            </nav>

            <div className="shell relative flex shrink-0 flex-wrap items-end justify-between gap-4 border-t border-foam/10 py-6">
              <div className="space-y-1.5 text-sm text-foam/80">
                <a href={`mailto:${captain.email}`} className="link-underline flex items-center gap-2">
                  <MailIcon className="h-4 w-4 text-gold" />
                  {captain.email}
                </a>
                <a
                  href={captain.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="link-underline flex items-center gap-2"
                >
                  <GitHubIcon className="h-4 w-4 text-gold" />
                  {captain.githubHandle}
                </a>
              </div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-foam/45">
                {captain.location} · {captain.education}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
