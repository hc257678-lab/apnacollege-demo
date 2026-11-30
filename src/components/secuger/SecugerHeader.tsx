"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV_ITEMS = [
  { label: "Home", href: "/secuger" },
  { label: "Services", href: "/secuger#services" },
  { label: "About", href: "/secuger/about" },
  { label: "Blog", href: "/secuger#blog" },
  { label: "Contacts", href: "/secuger/contact" },
];

export default function SecugerHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Blue Shield "S" Logo + Brand Name */}
        <Link href="/secuger" className="flex items-center gap-2.5">
          <svg
            width="36"
            height="40"
            viewBox="0 0 36 40"
            fill="none"
            aria-label="Secuger logo"
          >
            <defs>
              <linearGradient
                id="secugerShieldHeader"
                x1="0"
                y1="0"
                x2="36"
                y2="40"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#209cee" />
                <stop offset="1" stopColor="#1b3b8c" />
              </linearGradient>
            </defs>
            <path
              d="M18 2L4 7.5V19.5C4 28.8 10 35.8 18 38.5C26 35.8 32 28.8 32 19.5V7.5L18 2Z"
              fill="url(#secugerShieldHeader)"
            />
            <path
              d="M12.5 14.5C12.5 12.2 14.8 11 18 11C21.2 11 23.2 12.2 23.5 14.2M12.5 14.5C12.5 17 15.5 17.8 18.2 18.5C21 19.2 23.8 20.2 23.8 23C23.8 25.5 21.3 27 18 27C14.7 27 12.5 25.6 12.2 23.5"
              stroke="white"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-xl font-extrabold tracking-tight text-[#14204b]">
            Secuger
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Secuger navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/secuger"
                ? pathname === "/secuger"
                : pathname === item.href;

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-[#209cee]"
                    : "text-slate-900 hover:text-[#209cee]"
                }`}
              >
                <span>{item.label}</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Quick CTA */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="tel:+12061562849"
            className="text-xs font-bold tracking-wide text-[#14204b] transition-colors hover:text-[#209cee]"
          >
            +1-206-156 2849
          </a>
          <Link
            href="/secuger/contact"
            className="inline-flex items-center justify-center rounded-full border border-[#209cee] bg-[#209cee] px-6 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white transition-transform duration-300 hover:scale-90"
          >
            GET QUOTE
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-md p-2 text-slate-800 hover:bg-neutral-100 md:hidden"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          >
            {mobileOpen ? (
              <path d="M18 6 6 18M6 6l12 12" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-neutral-100 bg-white px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/secuger"
                  ? pathname === "/secuger"
                  : pathname === item.href;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-1.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-[#209cee]"
                      : "text-slate-800 hover:text-[#209cee]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
