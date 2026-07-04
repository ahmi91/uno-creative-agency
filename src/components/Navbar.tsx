"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";
import { brand } from "@/content/site";

const links = [
  { href: "/our-work", label: "Portfolio" },
  { href: "/how-we-work", label: "How We Work" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[var(--ink)]/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 md:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Logo size={28} />
          <span className="font-display text-lg font-semibold tracking-tight">
            {brand.name}
            <span className="ml-1.5 hidden text-sm font-normal text-[var(--text-dim)] sm:inline">
              Creative Agency
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-[var(--text-dim)] transition hover:text-[var(--text)]"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="rounded-md bg-[var(--crimson)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--crimson-deep)]"
          >
            Start a project
          </Link>
        </nav>

        <button
          className="text-2xl text-[var(--text)] md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="text-sm font-medium" onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              className="w-full rounded-md bg-[var(--crimson)] px-4 py-2 text-center text-sm font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              Start a project
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
