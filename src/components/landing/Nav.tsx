"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ButtonLink, NaraLogo } from "@/components/ui";

const LINKS = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#examples", label: "Examples" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? "bg-card/90 shadow-[0_1px_0_var(--line)] backdrop-blur" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-[76px] max-w-[1340px] items-center justify-between px-5 sm:px-[30px]">
        <Link href="/" aria-label="Nara home">
          <NaraLogo />
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={"text-base text-navy transition-colors hover:text-primary-600"}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/login"
            className={"text-base whitespace-nowrap text-navy"}
          >
            Sign In
          </Link>
          <span className="hidden md:block">
            <ButtonLink href="/signup">Get Started</ButtonLink>
          </span>
          <button
            type="button"
            className="grid size-11 place-items-center md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="var(--navy)" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="var(--navy)" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      <div
        inert={!open}
        className={`grid overflow-hidden bg-card transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none md:hidden ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="min-h-0 border-t border-line px-5">
          <ul className="flex flex-col py-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-lg text-navy"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <ButtonLink href="/signup" className="mb-6 w-full">
            Get Started
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
