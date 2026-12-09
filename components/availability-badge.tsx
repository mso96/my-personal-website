"use client";

import {
  memo,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type AnimationEvent as ReactAnimationEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ChevronDown, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AvailabilityBadgeProps } from "@/types";

const SOLO_BUILDERS_URL =
  "https://chat.whatsapp.com/GGiTNTrPmKoJVik8eoUHCR?mode=gi_t";

const WHAT_I_DO = [
  "I run go-to-market for developer and AI products: launches, positioning, content and distribution.",
  "I build and orchestrate AI agent teams that do real GTM and ops work.",
  "I do developer marketing: technical content, community and demos.",
] as const;

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const BACKDROP_FADE_MS = 160;

const HINT_STORAGE_KEY = "availability-badge-hint-seen";

const inlineLink =
  "underline decoration-foreground/20 underline-offset-4 transition hover:decoration-foreground/60";

export const AvailabilityBadge = memo(function AvailabilityBadge({
  className,
}: AvailabilityBadgeProps) {
  const [open, setOpen] = useState(false);
  const [backdropPresent, setBackdropPresent] = useState(false);
  const [backdropShown, setBackdropShown] = useState(false);
  const [hint, setHint] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const titleId = useId();

  // Keep the backdrop mounted through its fade-out. Open starts at opacity 0
  // for one frame so the CSS transition can run.
  useEffect(() => {
    if (open) {
      setBackdropPresent(true);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        setBackdropShown(true);
        return;
      }
      const frame = requestAnimationFrame(() => setBackdropShown(true));
      return () => cancelAnimationFrame(frame);
    }

    setBackdropShown(false);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setBackdropPresent(false);
      return;
    }
    const timeout = window.setTimeout(
      () => setBackdropPresent(false),
      BACKDROP_FADE_MS
    );
    return () => window.clearTimeout(timeout);
  }, [open]);

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  // Nudge the chevron once so first-time visitors notice the control.
  // Skipped when the visitor prefers reduced motion, and not repeated.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (localStorage.getItem(HINT_STORAGE_KEY) === "1") return;
    } catch {
      return;
    }
    setHint(true);
  }, []);

  // Move focus into the panel when it opens.
  useEffect(() => {
    if (open) panelRef.current?.focus();
  }, [open]);

  // Close on click/tap outside and on Escape anywhere.
  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close(true);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  // Keep Tab / Shift+Tab cycling inside the panel while it is open.
  const onPanelKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab" || !panelRef.current) return;
    const items = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)
    );
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;

    if (event.shiftKey && (active === first || active === panelRef.current)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const onHintAnimationEnd = (event: ReactAnimationEvent<HTMLSpanElement>) => {
    if (event.animationName !== "availability-chevron-hint") return;
    setHint(false);
    try {
      localStorage.setItem(HINT_STORAGE_KEY, "1");
    } catch {
      // Storage can be blocked; the control still works without the hint.
    }
  };

  return (
    <div
      ref={rootRef}
      className={cn("relative", backdropPresent && "z-50", className)}
    >
      {backdropPresent &&
        createPortal(
          <div
            className="availability-backdrop"
            data-state={backdropShown ? "open" : "closed"}
            aria-hidden="true"
            onPointerDown={() => close(false)}
          />,
          document.body
        )}
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        className={cn(
          "group inline-flex max-w-full cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md",
          "border border-foreground/25 bg-foreground/[0.03] px-2.5 py-1.5",
          "text-xs font-medium tracking-tight",
          "transition-[background-color,border-color,transform] duration-150",
          "hover:border-foreground/45 hover:bg-foreground/[0.07]",
          "active:border-foreground/50 active:bg-foreground/[0.11]",
          "motion-safe:active:scale-[0.98]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2",
          open && "border-foreground/45 bg-foreground/[0.07]"
        )}
      >
        <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-50 animate-ping"></span>
          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-30 animate-pulse"></span>
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-600"></span>
        </span>
        <span className="opacity-90 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 group-aria-expanded:opacity-100">
          Open to new opportunities
        </span>
        <span
          aria-hidden="true"
          onAnimationEnd={onHintAnimationEnd}
          className={cn("inline-flex", hint && "availability-chevron-hint")}
        >
          <ChevronDown
            className={cn(
              "size-3.5 shrink-0 opacity-60 transition-[transform,opacity] duration-200",
              "group-hover:opacity-100 group-focus-visible:opacity-100",
              "motion-reduce:transition-none",
              open && "rotate-180 opacity-100"
            )}
            strokeWidth={2.25}
          />
        </span>
      </button>

      <div
        ref={panelRef}
        id={panelId}
        role="dialog"
        aria-modal="false"
        aria-labelledby={titleId}
        tabIndex={-1}
        hidden={!open}
        onKeyDown={onPanelKeyDown}
        data-open={open ? "true" : "false"}
        className={cn(
          "availability-panel absolute top-full z-50 mt-2",
          // On mobile, line the panel up with the profile photo so it fits the viewport.
          "-left-[76px] w-[calc(100vw-3rem)] sm:left-0 sm:w-[22rem]",
          "max-h-[min(70vh,32rem)] overflow-y-auto overscroll-contain",
          "rounded-md border border-foreground/10 bg-background p-4 shadow-[0_12px_40px_rgba(0,0,0,0.08)]",
          "text-left focus-visible:outline-none"
        )}
      >
        <p
          id={titleId}
          className="text-[13px] font-medium tracking-tight opacity-90"
        >
          Open to new opportunities
        </p>

        <ul className="mt-3 space-y-2 text-[13px] leading-relaxed opacity-80">
          {WHAT_I_DO.map((line) => (
            <li key={line} className="flex gap-2">
              <span aria-hidden="true" className="opacity-50">
                –
              </span>
              <span>{line}</span>
            </li>
          ))}
        </ul>

        <p className="mt-3 text-[13px] leading-relaxed opacity-65">
          I&apos;ve built and shipped hardware and web{" "}
          <Link
            href="/side-projects"
            onClick={() => close(false)}
            className={inlineLink}
          >
            side projects
          </Link>
          , and I run{" "}
          <Link
            href={SOLO_BUILDERS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={inlineLink}
          >
            Solo Builders London
          </Link>
          , a community of 130 London-based solo founders.
        </p>

        <hr className="my-3 border-foreground/10" />

        <p className="text-[13px] font-medium leading-relaxed tracking-tight opacity-90">
          Open to full-time roles (remote, hybrid or in London) and freelance
          projects.
        </p>

        <div className="mt-3 flex gap-2">
          <Link
            href="https://cal.com/mso96"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 flex-1 items-center justify-center rounded-md bg-foreground px-3 text-xs font-medium tracking-tight text-background transition-all hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/30 focus-visible:ring-offset-1"
          >
            Let&apos;s connect
          </Link>
          <Link
            href="mailto:sefa9620@gmail.com"
            className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-md border border-foreground/10 bg-background px-3 text-xs font-medium tracking-tight transition-all hover:bg-foreground/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20"
          >
            <Mail size={14} aria-hidden="true" />
            <span>Email</span>
          </Link>
        </div>
      </div>
    </div>
  );
});
