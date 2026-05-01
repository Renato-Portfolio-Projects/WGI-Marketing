"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-brand-deep text-white shadow-md">
      <nav className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-xl font-bold tracking-tight hover:opacity-90 transition-opacity"
        >
          WGI Marketing
        </Link>

        {/* Desktop nav */}
        <ul className="hidden sm:flex gap-8 text-sm font-medium">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`transition-colors hover:text-blue-200 ${
                  pathname === href ? "text-blue-200" : "text-white"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="sm:hidden p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-300"
          aria-label="Toggle menu"
        >
          <span className="block w-5 h-0.5 bg-white mb-1" />
          <span className="block w-5 h-0.5 bg-white mb-1" />
          <span className="block w-5 h-0.5 bg-white" />
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <ul className="sm:hidden px-6 pb-4 flex flex-col gap-4 text-sm font-medium border-t border-blue-800">
          {links.map(({ href, label }) => (
            <li key={href} className="pt-2">
              <Link
                href={href}
                onClick={() => setOpen(false)}
                className={`transition-colors hover:text-blue-200 ${
                  pathname === href ? "text-blue-200" : "text-white"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
