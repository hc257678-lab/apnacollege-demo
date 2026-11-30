"use client";

import Link from "next/link";
import { useState } from "react";

export default function FinancerrHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white">
      {/* Top Centered Logo Row */}
      <div className="border-b border-neutral-200 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-center px-4 sm:px-6">
          <Link href="/financerr" className="flex items-center gap-2.5">
            <svg
              width="38"
              height="32"
              viewBox="0 0 38 32"
              fill="none"
              aria-hidden="true"
            >
              <rect x="6" y="18" width="4" height="9" rx="1" fill="#4b5563" />
              <rect x="13" y="13" width="4" height="14" rx="1" fill="#4b5563" />
              <rect x="20" y="8" width="4" height="19" rx="1" fill="#4b5563" />
              <path
                d="M3 25C10 24 22 18 33 6"
                stroke="#19b974"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <ellipse
                cx="18"
                cy="16"
                rx="15"
                ry="8"
                transform="rotate(-24 18 16)"
                stroke="#19b974"
                strokeWidth="1.8"
              />
            </svg>
            <span className="text-3xl font-bold tracking-tight text-slate-600">
              Financerr
            </span>
          </Link>
        </div>
      </div>

      {/* Bottom Nav & Consultation Row */}
      <div className="border-b border-neutral-200">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          {/* Green Hamburger Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-12 items-center justify-center rounded border border-[#19b974] bg-[#19b974] text-white transition-all duration-300 hover:bg-white hover:text-[#19b974]"
          >
            {menuOpen ? (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>

          {/* Free Consultation Contact */}
          <a
            href="tel:0212312870"
            className="group flex items-center gap-3 text-right"
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="#19b974"
              className="shrink-0 transition-transform duration-300 group-hover:scale-110"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <div className="text-left leading-tight">
              <p className="text-sm font-medium text-neutral-900">
                Free Consultation
              </p>
              <p className="mt-0.5 text-sm text-neutral-500">
                (021) 231 - 2870
              </p>
            </div>
          </a>
        </div>

        {/* Collapsible Navigation Menu */}
        {menuOpen && (
          <nav
            aria-label="Financerr navigation"
            className="border-t border-neutral-100 bg-neutral-50 px-6 py-4"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
              {[
                { label: "Home", href: "/financerr" },
                { label: "About Us", href: "/financerr/about" },
                { label: "Services", href: "/financerr#services" },
                { label: "Contact", href: "/financerr/contact" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium text-neutral-700 transition-colors hover:text-[#19b974]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
