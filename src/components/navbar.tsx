"use client";

import Link from "next/link";
import { useState } from "react";
import { signOut } from "~/app/login/actions";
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
  {
    label: "AI",
    links: [
      { href: "/ai/advice", label: "Ask AI for Advice" },
    ],
  },
  {
    label: "Pricing",
    links: [
      { href: "/pricing", label: "Find Out Options" },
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
        suppressHydrationWarning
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
        <div className="absolute left-0 top-full z-50 flex min-w-max flex-row border border-zinc-700 bg-zinc-900 shadow-lg">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-5 py-3 text-sm font-medium text-zinc-200 transition-colors hover:bg-zinc-800 hover:text-white whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function Navbar({ userEmail, isAdmin }: { userEmail?: string | null; isAdmin?: boolean }) {
  return (
    <nav className="border-b border-[#3b2570] bg-[#4c328a]">
      <div className="mx-auto flex h-14 max-w-6xl items-center px-6">
        <Link href="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-white mr-8">
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-6 w-6 shrink-0"
            aria-hidden="true"
          >
            <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 11-6-11-6z" />
          </svg>
          Collegance
        </Link>
        <div className="flex flex-1 items-center gap-2">
          {navItems.map((item) => (
            <NavDropdown key={item.label} label={item.label} links={item.links} />
          ))}
        </div>
        {userEmail ? (
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="px-4 py-1.5 text-sm font-medium text-white/80 transition-colors hover:text-white"
            >
              Dashboard
            </Link>
            {isAdmin && (
              <Link
                href="/admin"
                className="px-4 py-1.5 text-sm font-medium text-white/80 transition-colors hover:text-white"
              >
                Admin
              </Link>
            )}
            <form action={signOut}>
              <button
                type="submit"
                className="rounded-md bg-black px-4 py-1.5 text-sm font-medium text-white transition-opacity hover:opacity-80"
              >
                Sign out
              </button>
            </form>
          </div>
        ) : (
          <Link
            href="/login"
            className="rounded-md bg-black px-4 py-1.5 text-sm font-medium text-white transition-opacity hover:opacity-80"
          >
            Log in
          </Link>
        )}
      </div>
    </nav>
  );
}
