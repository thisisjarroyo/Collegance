"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "~/lib/utils";

const navItems = [
  {
    label: "Colleges",
    links: [
      { href: "/colleges/search", label: "Search" },
      { href: "/colleges/find", label: "Find My College" },
      { href: "/colleges/matchup", label: "College Matchup" },
      { href: "/colleges/quiz", label: "Quiz" },
    ],
  },
  {
    label: "Match Up",
    links: [
      { href: "/matchup/compare", label: "Compare Colleges" },
    ],
  },
  {
    label: "Scholarships",
    links: [
      { href: "/scholarships/essay", label: "Essay" },
      { href: "/scholarships/no-essay", label: "No Essay" },
    ],
  },
  {
    label: "Stats",
    links: [
      { href: "/stats/calculator", label: "Stats Calculator" },
    ],
  },
];

function NavDropdown({ label, links }: { label: string; links: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className="flex items-center gap-1.5 px-4 py-1.5 text-sm font-medium text-white/80 transition-colors hover:text-white"
        aria-expanded={open}
      >
        {label}
        <svg
          width="10"
          height="6"
          viewBox="0 0 10 6"
          fill="currentColor"
          className={cn("transition-transform duration-150", open && "rotate-180")}
        >
          <path d="M0 0l5 6 5-6H0z" />
        </svg>
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 min-w-40 rounded-lg border border-border bg-popover py-1 shadow-sm">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block px-4 py-2 text-sm text-popover-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function Navbar() {
  return (
    <nav className="border-b border-[#3b2570] bg-[#4c328a]">
      <div className="mx-auto flex h-14 max-w-5xl items-center px-4">
        <Link href="/" className="text-sm font-bold tracking-tight text-white">
          Collegance
        </Link>
        <div className="flex flex-1 items-center gap-px pl-4">
          {navItems.map((item, i) => (
            <div key={item.label} className="flex items-center">
              {i > 0 && <span className="mx-1 h-4 w-px bg-white/25" />}
              <NavDropdown label={item.label} links={item.links} />
            </div>
          ))}
        </div>
        <Link
          href="/login"
          className="text-sm text-white/70 transition-colors hover:text-white"
        >
          Log in
        </Link>
      </div>
    </nav>
  );
}
