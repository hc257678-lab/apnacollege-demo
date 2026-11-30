"use client";

import { useState } from "react";

export default function SecugerContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div>
      {/* Page Banner */}
      <section className="bg-[#162783] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#209cee]">
            GET IN TOUCH
          </p>
          <h1 className="mt-3 text-4xl font-light sm:text-5xl">
            Contact <span className="font-extrabold">Secuger</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            Have questions about home security plans or CCTV installation? Reach
            out and our team will call you back.
          </p>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Info Cards */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-lg border border-neutral-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#209cee]">
                Phone
              </p>
              <p className="mt-2 text-lg font-bold text-[#162783]">
                +1-206-156 2849
              </p>
            </div>
            <div className="rounded-lg border border-neutral-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#209cee]">
                Email
              </p>
              <p className="mt-2 text-lg font-bold text-[#162783]">
                support@secuger.com
              </p>
            </div>
            <div className="rounded-lg border border-neutral-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#209cee]">
                Office
              </p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                1200 Westlake Ave N, Seattle, WA 98109
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-lg border border-neutral-200 bg-white p-8 shadow-sm lg:col-span-7">
            <h2 className="text-2xl font-bold text-[#162783]">
              Send Us a Message
            </h2>

            {submitted ? (
              <div className="mt-6 rounded-md bg-[#eff7ff] p-5 text-sm font-medium text-[#162783]">
                Thank you! Your message has been received. Our security team
                will contact you shortly.
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="mt-6 space-y-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    className="w-full rounded-md border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-[#209cee]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your Email"
                    className="w-full rounded-md border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-[#209cee]"
                  />
                </div>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full rounded-md border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-[#209cee]"
                />
                <textarea
                  rows={5}
                  required
                  placeholder="How can we help protect your home?"
                  className="w-full rounded-md border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-[#209cee]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full border border-[#209cee] bg-[#209cee] px-9 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white transition-transform duration-300 hover:scale-90"
                >
                  SEND MESSAGE
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
