"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/materi", label: "Materi" },
  { href: "/latihan-soal", label: "Latihan Soal" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="w-full top-0 sticky z-50 bg-[var(--background)] border-b-4 border-[var(--on-background)] neobrutal-shadow">
      <nav className="flex items-center justify-between px-4 md:px-16 py-4 max-w-[1440px] mx-auto">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex items-center justify-center w-10 h-10 border-4 border-[var(--on-background)] bg-[var(--surface)] neobrutal-shadow-sm active-press"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
          </button>
          <Link href="/" className="font-['Space_Grotesk'] text-3xl font-bold tracking-tighter text-[var(--on-background)]">
            MATH
          </Link>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-['Space_Grotesk'] text-xl font-semibold transition-colors ${
                  isActive
                    ? "text-[var(--secondary)] font-bold underline decoration-4 underline-offset-4"
                    : "text-[var(--on-surface)] hover:text-[var(--secondary)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t-4 border-[var(--on-background)] bg-[var(--background)]">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-6 py-4 font-['Space_Grotesk'] text-lg font-semibold border-b-2 border-[var(--outline-variant)] transition-colors ${
                  isActive
                    ? "bg-[var(--secondary-container)] text-white"
                    : "hover:bg-[var(--surface-container)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
