"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/portfolio", label: "Archive" },
  { href: "/new-template", label: "New Template" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHeroOverlay = pathname === "/" || pathname === "/new-template";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (
    pathname === "/new-templete" ||
    pathname.startsWith("/financerr") ||
    pathname.startsWith("/secuger")
  ) {
    return null;
  }

  const isTransparent = isHeroOverlay && !scrolled && !menuOpen;

  return (
    <header
      className={`${
        isHeroOverlay ? "fixed" : "sticky"
      } inset-x-0 top-0 z-50 transition-all duration-300 ${
        isTransparent
          ? "border-b border-white/10 bg-black/20 backdrop-blur-md"
          : "border-b border-neutral-200/80 bg-[#faf9f6]/95 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-10">
        {/* Brand */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className={`font-serif text-lg tracking-[0.2em] uppercase transition-colors ${
            isTransparent ? "text-white" : "text-neutral-900"
          }`}
        >
          Alex Mercer
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-xs uppercase tracking-[0.18em] transition-colors ${
                isTransparent
                  ? "text-white/80 hover:text-white"
                  : "text-neutral-500 hover:text-neutral-900"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className={`px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition-all duration-300 ${
              isTransparent
                ? "border border-white/50 text-white hover:bg-white hover:text-neutral-900"
                : "border border-neutral-900 bg-neutral-900 text-white hover:bg-white hover:text-neutral-900"
            }`}
          >
            Book a Session
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className={`p-2 md:hidden ${
            isTransparent ? "text-white" : "text-neutral-900"
          }`}
        >
          {menuOpen ? (
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-neutral-200 bg-[#faf9f6] px-6 py-6 md:hidden"
        >
          <div className="flex flex-col space-y-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-xs uppercase tracking-[0.2em] text-neutral-700 transition-colors hover:text-neutral-900"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-block w-fit border border-neutral-900 bg-neutral-900 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-white hover:text-neutral-900"
            >
              Book a Session
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
