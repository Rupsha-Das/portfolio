"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/lib/content";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    // Move focus into the menu for keyboard/screen-reader users.
    panelRef.current?.querySelector("a")?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="site-header sticky top-0 z-50">
      <div className="wrap flex h-14 items-center justify-between gap-4 md:h-16">
        <Link
          href="/"
          className="flex min-h-11 items-center gap-3"
          aria-label="Rupsha Das — home"
        >
          <span aria-hidden className="logo-block">RD</span>
          <span className="leading-none">
            <span className="block font-display text-[1.02rem] tracking-tight">
              RUPSHA DAS
            </span>
            <span className="mono-meta mt-1 hidden sm:block">
              PORTFOLIO — VOL. 2026
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href + l.label}
              href={l.href}
              className="nav-link"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link href="/#contact" className="btn btn-solid hidden md:inline-flex">
            LET&apos;S TALK
          </Link>
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center border border-ink/25 lg:hidden"
          >
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </div>

      {/* Mobile menu — full sheet */}
      {open ? (
        <div
          id="mobile-menu"
          ref={panelRef}
          data-menu-panel
          className="sheet-black border-t border-paper/20 px-5 pb-10 pt-6 lg:hidden"
        >
          <nav aria-label="Mobile">
            <ul>
              {NAV_LINKS.map((l, i) => (
                <li key={l.href + l.label} className="border-b border-paper/20">
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 py-4 text-paper"
                  >
                    <span className="mono-meta text-red">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-cond text-[2.6rem] uppercase leading-none">
                      {l.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link
            href="/#contact"
            onClick={() => setOpen(false)}
            className="btn btn-solid mt-6 w-full justify-center"
          >
            LET&apos;S TALK
          </Link>
          <p className="mono-meta mt-5 text-faint">{PROFILE.email}</p>
        </div>
      ) : null}
    </header>
  );
}
