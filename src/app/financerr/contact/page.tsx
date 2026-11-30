"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";

export default function FinancerrContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
  }

  return (
    <div className="bg-white">
      {/* Page Hero Banner */}
      <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="relative flex min-h-[300px] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#222b3d] sm:min-h-[340px]">
          <Image
            src="https://picsum.photos/seed/financerr-contact-hero/1800/800"
            alt="Contact Financerr advisory team"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-40"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#222b3d]/60 to-[#222b3d]/85" />

          <div className="relative z-10 mx-auto max-w-2xl px-6 text-center text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#19b974]">
              <Link href="/financerr" className="hover:underline">
                Home
              </Link>{" "}
              / Contact Us
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
              Get In Touch
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
              Book a free consultation with our financial advisors. Our team
              responds to all inquiries within one business day.
            </p>
          </div>
        </div>
      </section>

      {/* 3 Contact Info Cards */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              title: "Phone Consultation",
              line1: "(021) 231 - 2870",
              line2: "Mon – Sat, 8 AM – 7 PM",
              icon: (
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              ),
            },
            {
              title: "Email Support",
              line1: "hello@financerr.com",
              line2: "24/7 Support & Sales",
              icon: (
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              ),
            },
            {
              title: "Office Location",
              line1: "Jl. Sunset Road No.815",
              line2: "Kuta, Bali 80361",
              icon: (
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
              ),
            },
          ].map((item) => (
            <div
              key={item.title}
              className="group flex cursor-pointer items-start gap-4 rounded-xl border border-neutral-100 border-b-[5px] border-b-[#19b974] bg-white p-7 shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-b-[#222b3d] hover:shadow-[0_18px_40px_rgba(0,0,0,0.09)]"
            >
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-tl-xl rounded-br-xl bg-[#effcf7] text-[#19b974] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#19b974] group-hover:text-white">
                {item.icon}
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 transition-colors duration-300 group-hover:text-[#19b974]">
                  {item.title}
                </h2>
                <p className="mt-1 text-sm font-medium text-neutral-700">
                  {item.line1}
                </p>
                <p className="mt-0.5 text-xs text-neutral-500">{item.line2}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form & Consultation Info */}
      <section className="relative z-10 mx-auto max-w-6xl px-4 pb-8 pt-8 sm:px-6">
        <div className="-mb-20 grid grid-cols-1 overflow-hidden rounded-xl bg-white shadow-[0_12px_36px_rgba(0,0,0,0.08)] lg:grid-cols-12">
          {/* Left: Form */}
          <div className="p-8 sm:p-12 lg:col-span-7">
            <p className="text-sm font-medium text-[#19b974]">Send A Message</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              Request Your Free Consultation
            </h2>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your Full Name"
                  className="block w-full rounded border border-neutral-200 px-4 py-3.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#19b974] focus:outline-none"
                />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Your Email Address"
                  className="block w-full rounded border border-neutral-200 px-4 py-3.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#19b974] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  className="block w-full rounded border border-neutral-200 px-4 py-3.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#19b974] focus:outline-none"
                />
                <select
                  name="service"
                  defaultValue=""
                  className="block w-full rounded border border-neutral-200 bg-white px-4 py-3.5 text-sm text-neutral-700 focus:border-[#19b974] focus:outline-none"
                >
                  <option value="" disabled>
                    Select Service
                  </option>
                  <option value="investment">Investment Planning</option>
                  <option value="audit">Audit &amp; Assurance</option>
                  <option value="taxation">Business Taxation</option>
                  <option value="outsourcing">Accounts Outsourcing</option>
                </select>
              </div>

              <textarea
                name="message"
                rows={5}
                required
                placeholder="Tell us about your business goals..."
                className="block w-full rounded border border-neutral-200 px-4 py-3.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#19b974] focus:outline-none"
              />

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded border border-[#19b974] bg-[#19b974] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:border-[#222b3d] hover:bg-[#222b3d]"
                >
                  SEND MESSAGE
                </button>
                {submitted && (
                  <p className="text-sm font-medium text-[#19b974]">
                    Thank you! Our advisor will contact you shortly.
                  </p>
                )}
              </div>
            </form>
          </div>

          {/* Right: Soft Mint Info Panel */}
          <div className="flex flex-col justify-between bg-[#effcf7] p-8 sm:p-12 lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-[#19b974]">
                Why Consult With Us
              </p>
              <h3 className="mt-2 text-2xl font-bold text-slate-900">
                Personalized Financial Roadmap
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600">
                In your complimentary 30-minute session, we review your current
                financial structure, highlight immediate tax or cash-flow
                opportunities, and outline a tailored action plan.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-800">
                {[
                  "No-obligation initial assessment",
                  "Dedicated senior financial advisor",
                  "Confidential & NDA-protected review",
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2.5">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#19b974] text-xs font-bold text-white">
                      ✓
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 border-t border-emerald-200/70 pt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Direct Advisory Desk
              </p>
              <p className="mt-1 text-lg font-bold text-slate-900">
                (021) 231 - 2870
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
