"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CTA, NAV } from "./nav-items";

/**
 * Three chunky bars, to match the pixel type rather than a hairline icon.
 * Open, they fold into a cross so the control reads as "close" rather than
 * leaving the viewer to guess.
 */
function Bars({ open }: { open: boolean }) {
  const bar = "absolute left-0 block h-[4px] w-full bg-ink transition-all duration-200";
  return (
    <span className="relative block h-[18px] w-[22px]">
      <span
        className={`${bar} ${open ? "top-[7px] rotate-45" : "top-0"}`}
      />
      <span
        className={`${bar} top-[7px] ${open ? "opacity-0" : "opacity-100"}`}
      />
      <span
        className={`${bar} ${open ? "top-[7px] -rotate-45" : "top-[14px]"}`}
      />
    </span>
  );
}

export function MobileNav({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState(false);

  // Close on Escape, and stop the page behind the menu from scrolling.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="relative z-[60] flex size-11 items-center justify-center rounded-[3px] border-2 border-accent bg-white"
      >
        <Bars open={open} />
      </button>

      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-50 flex flex-col bg-glow px-6 pt-28 pb-10"
          style={{
            backgroundImage:
              "radial-gradient(rgba(0,0,0,0.3) 1px, transparent 1px)",
            backgroundSize: "var(--spacing-dot) var(--spacing-dot)",
          }}
        >
          <nav className="flex flex-col gap-6">
            {NAV.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-[28px] leading-[36px] font-bold text-ink no-underline"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href={CTA.href}
            onClick={() => setOpen(false)}
            className="mt-10 inline-flex w-fit items-center justify-center rounded-[3px] border-2 border-accent bg-white px-6 py-3 text-[15px] leading-[18px] font-bold tracking-[0.01em] text-accent shadow-[4px_4px_0_0_var(--color-accent-shadow)]"
          >
            {CTA.label}
          </Link>
        </div>
      ) : null}
    </div>
  );
}
