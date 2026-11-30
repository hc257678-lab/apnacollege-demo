"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";

export default function NewTempletePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [newsletterSent, setNewsletterSent] = useState(false);

  function handleNewsletter(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setNewsletterSent(true);
    e.currentTarget.reset();
  }

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      {/* Financerr Header */}
      <header className="w-full bg-white">
        {/* Top Centered Logo Row */}
        <div className="border-b border-neutral-200 py-4">
          <div className="mx-auto flex max-w-6xl items-center justify-center px-4 sm:px-6">
            <Link href="/new-templete" className="flex items-center gap-2.5">
              {/* Green Bar Chart + Swoosh Logo */}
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
                  { label: "Home", href: "/new-templete" },
                  { label: "About", href: "/about" },
                  { label: "Services", href: "#services" },
                  { label: "Contact", href: "/contact" },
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

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="relative flex min-h-[540px] w-full items-center justify-center overflow-hidden rounded-2xl bg-neutral-900 sm:min-h-[600px]">
          <Image
            src="https://picsum.photos/seed/financerr-business-team/1800/1100"
            alt="Financial advisors and business team"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-0 bg-black/50" />

          <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-white">
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Financial Solutions To Advance
              <br />
              Your Business Grow
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
              Consectetur adipiscing elit sed do eiusmod tempor incididunt ut
              labore et dolore magna aliqua. Utenim ad minim veniam nostrud
              exercitation laboris.
            </p>

            <div className="mt-8">
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded border border-[#19b974] bg-[#19b974] px-9 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:bg-white hover:text-neutral-950 sm:text-sm"
              >
                GET STARTED
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: 4 Feature Cards */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
          {[
            {
              title: "Professional Advice",
              description:
                "Consectetur adipiscing elit sed do eiusmod tempor incididunt.",
              icon: (
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="6" r="2.5" />
                  <path d="M8.5 13a3.5 3.5 0 0 1 7 0" />
                  <path d="m12 15 1.1 2.2 2.4.3-1.7 1.7.4 2.3-2.2-1.1-2.2 1.1.4-2.3-1.7-1.7 2.4-.3L12 15z" />
                  <path d="M5.5 17.5 6.2 19l1.6.2-1.1 1.1.3 1.5-1.5-.8-1.5.8.3-1.5-1.1-1.1 1.6-.2.7-1.5z" />
                  <path d="M18.5 17.5 19.2 19l1.6.2-1.1 1.1.3 1.5-1.5-.8-1.5.8.3-1.5-1.1-1.1 1.6-.2.7-1.5z" />
                </svg>
              ),
            },
            {
              title: "Fully Independent",
              description:
                "Consectetur adipiscing elit sed do eiusmod tempor incididunt.",
              icon: (
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="12" cy="10.5" r="1.5" />
                  <path d="M9.5 14.5a2.8 2.8 0 0 1 5 0" />
                  <path d="M4 4l3.5 3.5M4 4h3M4 4v3" />
                  <path d="M20 4l-3.5 3.5M20 4h-3M20 4v3" />
                  <path d="M4 20l3.5-3.5M4 20h3M4 20v-3" />
                  <path d="M20 20l-3.5-3.5M20 20h-3M20 20v-3" />
                </svg>
              ),
            },
            {
              title: "Transparant",
              description:
                "Consectetur adipiscing elit sed do eiusmod tempor incididunt.",
              icon: (
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="6" r="2.8" />
                  <path d="M12 4.8v2.4" />
                  <path d="M3 12h3l2.5 2.5a2 2 0 0 0 2.8 0L14 12h7" />
                  <path d="M3 12v5h3l3 2.5a2 2 0 0 0 2.6 0l5.4-4.5" />
                  <path d="M21 12v5h-3" />
                </svg>
              ),
            },
            {
              title: "Great Support",
              description:
                "Consectetur adipiscing elit sed do eiusmod tempor incididunt.",
              icon: (
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="6" r="2.5" />
                  <path d="M8.5 13a3.5 3.5 0 0 1 7 0" />
                  <path d="m12 15 1.1 2.2 2.4.3-1.7 1.7.4 2.3-2.2-1.1-2.2 1.1.4-2.3-1.7-1.7 2.4-.3L12 15z" />
                  <path d="M5.5 17.5 6.2 19l1.6.2-1.1 1.1.3 1.5-1.5-.8-1.5.8.3-1.5-1.1-1.1 1.6-.2.7-1.5z" />
                  <path d="M18.5 17.5 19.2 19l1.6.2-1.1 1.1.3 1.5-1.5-.8-1.5.8.3-1.5-1.1-1.1 1.6-.2.7-1.5z" />
                </svg>
              ),
            },
          ].map((card) => (
            <div
              key={card.title}
              className="group rounded-xl border border-neutral-100 border-b-[6px] border-b-[#19b974] bg-white p-8 shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-b-transparent sm:p-10"
            >
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-tl-2xl rounded-br-2xl bg-neutral-100 text-[#19b974]">
                {card.icon}
              </div>

              <h3 className="mt-6 text-xl font-bold tracking-tight text-slate-900">
                {card.title}
              </h3>

              <p className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-500">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: About Us */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#19b974]">About Us</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            Transform Your Financial Future
            <br />
            Effortlessly
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-neutral-500 sm:text-base">
            Consectetur adipiscing elit sed do eiusmod tempor incididunt ut
            labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex ea commodo
            consequat. Duis aute irure dolor in reprehenderit.
          </p>

          {/* 2 Stats */}
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
            {/* Stat 1 */}
            <div className="group flex cursor-pointer items-center gap-5">
              <div className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-tl-2xl rounded-br-2xl bg-neutral-100 text-[#19b974] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#19b974] group-hover:text-white">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="9" r="6" />
                  <path d="M9.5 14.5 8 21l4-2 4 2-1.5-6.5" />
                  <path d="M10 9.5h1.5v-2a1 1 0 0 1 1-1h.2a.8.8 0 0 1 .8.8v1.2h1a.8.8 0 0 1 .8.9l-.3 1.8a.8.8 0 0 1-.8.7H10V9.5z" />
                </svg>
              </div>
              <div>
                <p className="text-3xl font-bold tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-[#19b974]">
                  20
                </p>
                <p className="mt-0.5 text-sm text-neutral-500">
                  Years of Experience
                </p>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="group flex cursor-pointer items-center gap-5">
              <div className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-tl-2xl rounded-br-2xl bg-neutral-100 text-[#19b974] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#19b974] group-hover:text-white">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="7" r="2.5" />
                  <path d="M8.5 19v-2.5a3.5 3.5 0 0 1 7 0V19" />
                  <circle cx="5.5" cy="9.5" r="2" />
                  <path d="M3 19v-2a2.5 2.5 0 0 1 4-2" />
                  <circle cx="18.5" cy="9.5" r="2" />
                  <path d="M21 19v-2a2.5 2.5 0 0 0-4-2" />
                </svg>
              </div>
              <div>
                <p className="text-3xl font-bold tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-[#19b974]">
                  45
                </p>
                <p className="mt-0.5 text-sm text-neutral-500">Team Members</p>
              </div>
            </div>
          </div>
        </div>

        {/* Framed Image with Offset Emerald Backdrop */}
        <div className="mx-auto mt-14 max-w-2xl pr-5 pb-5 sm:pr-7 sm:pb-7">
          <div className="relative">
            {/* Green Offset Backing */}
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -right-5 left-10 top-10 rounded-br-3xl bg-[#00a86b] sm:-bottom-7 sm:-right-7"
            />
            {/* Main Photo */}
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-tl-3xl rounded-br-3xl bg-neutral-200 shadow-lg">
              <Image
                src="https://picsum.photos/seed/financerr-about-office/1200/825"
                alt="Financial advisory team collaborating in office"
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Services (Explore What We Offer) */}
      <section id="services" className="bg-[#effcf7] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Header */}
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#19b974]">Services</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
              Explore What We Offer
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-500 sm:text-base">
              Consectetur adipiscing elit sed do eiusmod tempor incididunt ut
              labore et dolore magna aliqua doloream aliqya eismod.
            </p>

            <div className="mt-7">
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded border border-[#19b974] bg-[#19b974] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:bg-white hover:text-neutral-950"
              >
                VIEW ALL
              </a>
            </div>
          </div>

          {/* 2x2 Service Cards */}
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {[
              {
                title: "Investment Planning",
                icon: (
                  <svg
                    width="42"
                    height="42"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <ellipse cx="9" cy="6" rx="5" ry="2" />
                    <path d="M4 6v4c0 1.1 2.2 2 5 2s5-.9 5-2V6" />
                    <path d="M4 10v4c0 1.1 2.2 2 5 2" />
                    <path d="M4 14v4c0 1.1 2.2 2 5 2" />
                    <circle cx="16" cy="16" r="5" />
                    <path d="M16 13.5v5" />
                    <path d="M17.5 14.8c0-.7-.7-1.1-1.5-1.1s-1.5.4-1.5 1.1c0 .7.7 1 1.5 1.2.8.2 1.5.5 1.5 1.2s-.7 1.1-1.5 1.1-1.5-.4-1.5-1.1" />
                  </svg>
                ),
              },
              {
                title: "Audit & Asurance",
                icon: (
                  <svg
                    width="42"
                    height="42"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="8" y="4" width="13" height="10" rx="1.5" />
                    <path d="M11 11V9" />
                    <path d="M14.5 11V7" />
                    <path d="M18 11V8" />
                    <circle cx="6.5" cy="13.5" r="2" />
                    <path d="M3 20v-1.5a3.5 3.5 0 0 1 7 0V20" />
                  </svg>
                ),
              },
              {
                title: "Business Taxation",
                icon: (
                  <svg
                    width="42"
                    height="42"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="6" width="18" height="12" rx="2" />
                    <path d="M8 21h8" />
                    <path d="M12 18v3" />
                    <circle cx="12" cy="10" r="3.5" fill="white" />
                    <path d="M12 8.2v3.6" />
                    <path d="M13 9.2c0-.5-.4-.8-1-.8s-1 .3-1 .8.4.7 1 .8c.6.1 1 .4 1 .9s-.4.8-1 .8-1-.3-1-.8" />
                  </svg>
                ),
              },
              {
                title: "Accounts Outsourcing",
                icon: (
                  <svg
                    width="42"
                    height="42"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 19V5" />
                    <path d="M4 19h16" />
                    <path d="M7 19v-4h2.5v4" />
                    <path d="M11.5 19v-7H14v7" />
                    <path d="M7 11l4-3 3 2 5-5" />
                    <path d="M16 5h3v3" />
                    <circle cx="18" cy="16" r="3" fill="white" />
                    <path d="M18 14.7v2.6" />
                  </svg>
                ),
              },
            ].map((service) => (
              <div
                key={service.title}
                className="flex items-start gap-5 rounded-md bg-white p-8 shadow-[0_8px_24px_rgba(0,0,0,0.04)] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="shrink-0 text-[#19b974]">{service.icon}</div>
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-500">
                    Consectetur adipiscing elit sed do eiusmod tempor incididunt
                    ut labore et dolore magna.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Who We Are (Framed Image + Progress Bars) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Framed Image with Top-Left Emerald Accent */}
          <div className="pl-6 pt-6 sm:pl-9 sm:pt-9 lg:col-span-5">
            <div className="relative">
              {/* Top-Left Emerald Offset Backing */}
              <div
                aria-hidden="true"
                className="absolute -left-6 -top-6 bottom-10 right-10 rounded-tl-3xl bg-[#00a86b] sm:-left-9 sm:-top-9"
              />
              {/* Main Photo */}
              <div className="relative aspect-[4/4.8] w-full overflow-hidden rounded-tl-3xl rounded-br-3xl bg-neutral-200 shadow-lg">
                <Image
                  src="https://picsum.photos/seed/financerr-team-review/900/1080"
                  alt="Advisors reviewing financial strategy plans together"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Who We Are Content */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#19b974]">Who We Are</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-slate-800 sm:text-4xl md:text-5xl">
              Get Expert Advice And
              <br />
              Start Saving
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-neutral-500 sm:text-base">
              Consectetur adipiscing elit sed do eiusmod tempor incididunt ut
              labore et dolore magna aliqua. Ut enim ad minim veniam, quis
              nostrud exercitation ullamco laboris nisi ut aliquip exea
            </p>

            {/* Progress Bars */}
            <div className="mt-8 space-y-6">
              {[
                { label: "Investment Planning", percent: 88 },
                { label: "Payroll & Salary", percent: 92 },
              ].map((skill) => (
                <div key={skill.label}>
                  <div className="flex items-center justify-between text-sm font-semibold text-slate-900 sm:text-base">
                    <span>{skill.label}</span>
                    <span className="font-normal text-neutral-500">
                      {skill.percent}%
                    </span>
                  </div>
                  <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#e8faf2]">
                    <div
                      className="h-full rounded-full bg-[#19b974]"
                      style={{ width: `${skill.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Contact + About Us CTA */}
            <div className="mt-10 flex flex-wrap items-center gap-6 sm:gap-8">
              <div className="flex items-center gap-4 border-neutral-200 sm:border-r sm:pr-8">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-neutral-200">
                  <Image
                    src="https://picsum.photos/seed/financerr-advisor-avatar/160/160"
                    alt="Contact our team"
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Contact our team
                  </p>
                  <p className="mt-0.5 text-sm text-neutral-500">
                    (+021) 231 2870
                  </p>
                </div>
              </div>

              <a
                href="/about"
                className="inline-flex items-center justify-center rounded border border-[#222b3d] bg-[#222b3d] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:border-[#19b974] hover:bg-[#19b974]"
              >
                ABOUT US
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Partner Logos Strip */}
      <section className="bg-[#effcf7] py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-2 items-center justify-items-center gap-10 px-4 text-neutral-500 sm:px-6 md:grid-cols-4">
          {/* Logo 1: METRICS */}
          <div className="group flex cursor-pointer items-center gap-3 opacity-80 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:text-[#19b974] hover:opacity-100">
            <svg width="42" height="42" viewBox="0 0 42 42" fill="currentColor">
              <polygon points="21,12 28,16 28,26 21,30 14,26 14,16" />
              <circle cx="21" cy="6" r="2" />
              <circle cx="28" cy="9" r="2" />
              <circle cx="34" cy="14" r="2" />
              <circle cx="34" cy="21" r="2" />
              <circle cx="34" cy="28" r="2" />
              <circle cx="28" cy="33" r="2" />
              <circle cx="21" cy="36" r="2" />
              <circle cx="14" cy="33" r="2" />
              <circle cx="8" cy="28" r="2" />
              <circle cx="8" cy="21" r="2" />
              <circle cx="8" cy="14" r="2" />
              <circle cx="14" cy="9" r="2" />
            </svg>
            <div className="leading-none">
              <p className="text-lg font-medium tracking-wider text-neutral-600 transition-colors duration-300 group-hover:text-[#19b974]">
                METRICS
              </p>
              <p className="mt-1 text-[8px] tracking-[0.2em] text-neutral-400 transition-colors duration-300 group-hover:text-[#19b974]/80">
                TAGLINE GOES HERE
              </p>
            </div>
          </div>

          {/* Logo 2: NEW JERSEY OLD OAK FOUNDATION */}
          <div className="group flex cursor-pointer items-center gap-3 opacity-80 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:text-[#19b974] hover:opacity-100">
            <svg
              width="38"
              height="44"
              viewBox="0 0 38 44"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            >
              <rect x="6" y="3" width="26" height="38" />
              <path
                d="M19 33V22M19 26l-5-4M19 25l5-4"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="19" cy="16" r="6" fill="currentColor" stroke="none" />
              <circle cx="13" cy="19" r="4.5" fill="currentColor" stroke="none" />
              <circle cx="25" cy="19" r="4.5" fill="currentColor" stroke="none" />
              <path d="M13 35c2-2 10-2 12 0" strokeLinecap="round" />
            </svg>
            <div className="text-[10px] font-medium leading-tight tracking-[0.14em] text-neutral-600 transition-colors duration-300 group-hover:text-[#19b974]">
              <p>NEW JERSEY</p>
              <p>OLD OAK</p>
              <p>FOUNDATION</p>
            </div>
          </div>

          {/* Logo 3: Graphstats */}
          <div className="group flex cursor-pointer items-center gap-3 opacity-80 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:text-[#19b974] hover:opacity-100">
            <svg
              width="38"
              height="42"
              viewBox="0 0 38 42"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            >
              <polygon points="19,3 34,11.5 34,30.5 19,39 4,30.5 4,11.5" />
              <path d="M11 26v-5M16 26v-8M21 26v-6M26 26v-10" strokeLinecap="round" />
              <path d="M10 18l6-3 5 2 6-4" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <div className="leading-none">
              <p className="text-lg font-medium tracking-tight text-neutral-600 transition-colors duration-300 group-hover:text-[#19b974]">
                Graphstats
              </p>
              <p className="mt-1 text-[8px] tracking-[0.18em] text-neutral-400 transition-colors duration-300 group-hover:text-[#19b974]/80">
                TAGLINE GOES HERE
              </p>
            </div>
          </div>

          {/* Logo 4: Home Deal */}
          <div className="group flex cursor-pointer items-center gap-3 opacity-80 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:text-[#19b974] hover:opacity-100">
            <svg
              width="42"
              height="38"
              viewBox="0 0 42 38"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 18L21 5l16 13" />
              <path d="M9 15v17h24V15" />
              <path d="M14 23l4 3 6-4 4 2" strokeWidth="2" />
            </svg>
            <div className="leading-none">
              <p className="text-lg font-medium tracking-tight text-neutral-600 transition-colors duration-300 group-hover:text-[#19b974]">
                Home Deal
              </p>
              <p className="mt-1 text-[8px] tracking-[0.18em] text-neutral-400 transition-colors duration-300 group-hover:text-[#19b974]/80">
                TAGLINE GOES HERE
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Our Team (Meet The Expert) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Centered Header */}
          <div className="text-center">
            <p className="text-sm font-medium text-[#19b974]">Our Team</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#475569] sm:text-4xl md:text-5xl">
              Meet The Expert
            </h2>
          </div>

          {/* 3 Expert Cards */}
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                name: "Jennifer Christine",
                role: "Financial Advisor",
                src: "https://picsum.photos/seed/expert-jennifer/800/860",
              },
              {
                name: "Regina Clover",
                role: "Finance Head",
                src: "https://picsum.photos/seed/expert-regina/800/860",
              },
              {
                name: "Barry Adams",
                role: "Head Office Manager",
                src: "https://picsum.photos/seed/expert-barry/800/860",
              },
            ].map((member) => (
              <article
                key={member.name}
                className="group overflow-hidden rounded-tl-3xl rounded-br-3xl bg-white shadow-[0_12px_32px_rgba(0,0,0,0.07)]"
              >
                <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-neutral-200">
                  <Image
                    src={member.src}
                    alt={member.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Hover Dark Overlay + 3 Emerald Social Circles (Slide Up from Bottom) */}
                  <div className="absolute inset-0 flex translate-y-full items-center justify-center gap-3 bg-[#232f46]/70 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${member.name} on Facebook`}
                      className="inline-flex h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-[#19b974] text-white transition-all duration-300 hover:bg-white hover:text-[#19b974] group-hover:translate-y-0"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                      </svg>
                    </a>
                    <a
                      href="https://twitter.com"
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${member.name} on Twitter`}
                      className="inline-flex h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-[#19b974] text-white transition-all delay-75 duration-300 hover:bg-white hover:text-[#19b974] group-hover:translate-y-0"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.38 8.59 8.59 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.29 3.9A12.14 12.14 0 0 1 3.15 4.9a4.28 4.28 0 0 0 1.32 5.71 4.24 4.24 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.2 4.3 4.3 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.97A8.58 8.58 0 0 1 2 19.54a12.1 12.1 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.72 8.72 0 0 0 22.46 6z" />
                      </svg>
                    </a>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${member.name} on LinkedIn`}
                      className="inline-flex h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-[#19b974] text-white transition-all delay-150 duration-300 hover:bg-white hover:text-[#19b974] group-hover:translate-y-0"
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
                      </svg>
                    </a>
                  </div>
                </div>
                <div className="px-6 py-7 text-center">
                  <h3 className="text-lg font-semibold tracking-tight text-[#475569]">
                    {member.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-neutral-500">
                    {member.role}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Newsletter Card (Overlapping Footer Top) */}
      <section className="relative z-10 bg-white pt-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="-mb-20 rounded-md bg-white px-8 py-12 shadow-[0_12px_36px_rgba(0,0,0,0.08)] sm:px-14 sm:py-16">
            <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12">
              {/* Left: Envelope Icon + Copy */}
              <div className="flex items-start gap-5 md:col-span-6">
                <div className="mt-1 shrink-0 text-[#19b974]">
                  <svg
                    width="34"
                    height="34"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                    Newsletter
                  </h2>
                  <p className="mt-2.5 max-w-md text-sm leading-relaxed text-neutral-500">
                    Consectetur adipiscing elit sed do eiusmod tempor incididunt
                    ut labore et dolore magna aliqua.
                  </p>
                </div>
              </div>

              {/* Right: Email Input & SEND Button */}
              <div className="md:col-span-6 md:pl-8">
                <form onSubmit={handleNewsletter} className="max-w-md">
                  <input
                    type="email"
                    required
                    placeholder="Your Email Address"
                    aria-label="Your Email Address"
                    className="block w-full rounded-t border border-neutral-200 bg-white px-4 py-3.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#19b974] focus:outline-none"
                  />
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center rounded-b border border-[#19b974] bg-[#19b974] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:border-[#222b3d] hover:bg-[#222b3d] hover:text-white"
                    >
                      SEND
                    </button>
                    {newsletterSent && (
                      <p className="text-xs font-medium text-[#19b974]">
                        Thank you for subscribing!
                      </p>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Financerr Footer */}
      <footer className="bg-[#222b3d] pt-36 text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 pb-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-12">
          {/* Column 1: Brand & Contact */}
          <div className="lg:col-span-4">
            <Link href="/new-templete" className="inline-flex items-center gap-2.5">
              <svg
                width="36"
                height="30"
                viewBox="0 0 38 32"
                fill="none"
                aria-hidden="true"
              >
                <rect x="6" y="18" width="4" height="9" rx="1" fill="#ffffff" />
                <rect x="13" y="13" width="4" height="14" rx="1" fill="#ffffff" />
                <rect x="20" y="8" width="4" height="19" rx="1" fill="#ffffff" />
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
              <span className="text-2xl font-bold tracking-tight text-white">
                Financerr
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-300">
              Consectetur adipiscing elit sed do eiusmod tempor incididunt ut
              labore et dolore magna aliqua. Utenim ad minim veniam nostrud.
            </p>

            <div className="mt-6 space-y-3 text-sm text-slate-200">
              <a
                href="tel:0212312870"
                className="flex items-center gap-3 transition-colors hover:text-[#19b974]"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="#19b974"
                  className="shrink-0"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>(021) 231 - 2870</span>
              </a>

              <div className="flex items-start gap-3">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="#19b974"
                  className="mt-0.5 shrink-0"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z" />
                </svg>
                <span>Jl. Sunset Road No.815, Kuta, Bali 80361</span>
              </div>
            </div>
          </div>

          {/* Column 2: Other Pages */}
          <div className="lg:col-span-2">
            <h3 className="text-base font-semibold text-white">Other Pages</h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-300">
              {[
                { label: "Home", href: "/new-templete" },
                { label: "About Us", href: "/about" },
                { label: "Services", href: "#services" },
                { label: "Contact", href: "/contact" },
                { label: "Project", href: "/portfolio" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#19b974]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-base font-semibold text-white">Quick Links</h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-300">
              {[
                "Privacy Policy",
                "Term Of Service",
                "Disclaimer",
                "Credits",
                "FAQ",
              ].map((label) => (
                <li key={label}>
                  <a
                    href="/new-templete"
                    className="transition-colors hover:text-[#19b974]"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Work Hours */}
          <div className="lg:col-span-4">
            <h3 className="text-base font-semibold text-white">Work Hours</h3>
            <div className="mt-5 flex items-center gap-2.5 text-sm text-slate-200">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#19b974"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <span>8 AM - 7 PM , Monday - Saturday</span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Our Support and Sales team is available 24 /7 to answer your
              queries
            </p>

            <div className="mt-6">
              <a
                href="tel:0212312870"
                className="inline-flex items-center justify-center rounded border border-[#19b974] bg-[#19b974] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:bg-white hover:text-neutral-950"
              >
                CALL US TODAY
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-slate-400 sm:flex-row sm:px-6">
            <p>Finance Template Kit by Jegtheme</p>
            <p>Copyright &copy; 2020. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
