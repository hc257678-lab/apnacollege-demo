"use client";

import Link from "next/link";

const COMPANY_LINKS = [
  { label: "About", href: "/secuger/about" },
  { label: "Team", href: "/secuger/about#team" },
  { label: "Blog", href: "/secuger#blog" },
  { label: "Projects", href: "/secuger#services" },
  { label: "Contacts", href: "/secuger/contact" },
];

const SERVICE_LINKS = [
  "Smart Home",
  "Smart Security",
  "Use Eco Energy",
  "Control Lighting",
  "Repair & Service",
  "CCTV Installation",
  "Interactive Security",
  "Fire Safety",
];

export default function SecugerFooter() {
  return (
    <footer id="contact" className="w-full">
      {/* Top Royal-Blue CTA Banner */}
      <div className="w-full bg-[#162783]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 py-16 md:flex-row md:items-center md:py-20">
          <h2 className="text-3xl font-light leading-tight text-white sm:text-4xl lg:text-[44px]">
            Ready to Get Protected
            <br />
            <span className="font-extrabold">by Secuger?</span>
          </h2>

          <div className="flex flex-wrap items-center gap-6 sm:gap-8">
            <a
              href="tel:+12061562849"
              className="group flex items-center gap-4 text-white"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#209cee] shadow-sm transition-transform duration-300 group-hover:scale-105">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
                </svg>
              </span>
              <span className="text-lg font-bold tracking-wide transition-colors group-hover:text-[#209cee] sm:text-xl">
                +1-206-156 2849
              </span>
            </a>

            <Link
              href="/secuger/contact"
              className="inline-flex items-center justify-center rounded-full border border-[#209cee] bg-[#209cee] px-8 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white transition-transform duration-300 hover:scale-90"
            >
              CALL BACK
            </Link>
          </div>
        </div>
      </div>

      {/* Main Deep-Navy Footer */}
      <div className="w-full bg-[#0f1b4c] text-white">
        <div className="mx-auto max-w-6xl px-6 pb-12 pt-20">
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Column 1: Brand */}
            <div className="lg:col-span-4">
              <Link href="/secuger" className="inline-flex items-center gap-2.5">
                <svg
                  width="30"
                  height="34"
                  viewBox="0 0 32 36"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M16 1.5L3 6.2V17.4C3 25.4 8.5 31.8 16 34.5C23.5 31.8 29 25.4 29 17.4V6.2L16 1.5Z"
                    fill="#209cee"
                  />
                  <path
                    d="M16 1.5L29 6.2V17.4C29 25.4 23.5 31.8 16 34.5V1.5Z"
                    fill="#162783"
                  />
                  <path
                    d="M21 12.2C19.6 10.7 17.7 10 15.6 10C12.5 10 10.6 11.7 10.6 13.9C10.6 16.5 13 17.4 15.8 18.1C18.2 18.7 19.6 19.3 19.6 20.9C19.6 22.3 18.2 23.3 16 23.3C13.9 23.3 12 22.4 10.7 20.9L8.8 23.2C10.5 25.1 13 26.2 15.9 26.2C19.7 26.2 22.6 24.1 22.6 20.7C22.6 17.8 20.4 16.4 16.8 15.5C14.7 15 13.6 14.5 13.6 13.6C13.6 12.7 14.5 12.1 15.8 12.1C17.2 12.1 18.6 12.7 19.5 13.8L21 12.2Z"
                    fill="white"
                  />
                </svg>
                <span className="text-2xl font-bold tracking-tight text-white">
                  Secuger
                </span>
              </Link>

              <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/75">
                Traditional CCTV system comprises: One or more cameras (analog
                digital), each with a lens equipped with an image sensor.
              </p>

              <div className="mt-7">
                <Link
                  href="/secuger/contact"
                  className="inline-flex items-center justify-center rounded-full border border-[#209cee] bg-[#209cee] px-8 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white transition-transform duration-300 hover:scale-90"
                >
                  GET STARTED
                </Link>
              </div>
            </div>

            {/* Column 2: Company */}
            <div className="lg:col-span-2">
              <h3 className="text-base font-bold text-white">Company</h3>
              <ul className="mt-5 space-y-3 text-sm text-white/80">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-2 transition-colors hover:text-[#209cee]"
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#209cee"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Services */}
            <div className="lg:col-span-3">
              <h3 className="text-base font-bold text-white">Services</h3>
              <ul className="mt-5 space-y-3 text-sm text-white/80">
                {SERVICE_LINKS.map((service) => (
                  <li key={service}>
                    <Link
                      href="/secuger#services"
                      className="group inline-flex items-center gap-2 transition-colors hover:text-[#209cee]"
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#209cee"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                      <span>{service}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Newsletter */}
            <div className="lg:col-span-3">
              <h3 className="text-base font-bold text-white">Newsletter</h3>
              <p className="mt-5 text-sm leading-relaxed text-white/75">
                Sign up today for hints, tips &amp; the latest service news
              </p>

              <form
                onSubmit={(e) => e.preventDefault()}
                className="mt-6 flex items-center gap-3"
              >
                <input
                  type="email"
                  placeholder="Email"
                  aria-label="Email address"
                  className="w-full border-b border-white/40 bg-transparent pb-2.5 text-sm text-white placeholder-white/60 outline-none transition-colors focus:border-[#209cee]"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#209cee] bg-[#209cee] text-white transition-transform duration-300 hover:scale-90"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </button>
              </form>

              {/* Social Icons */}
              <div className="mt-7 flex items-center gap-3">
                <a
                  href="#contact"
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#209cee] transition-transform duration-300 hover:scale-90"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                  </svg>
                </a>
                <a
                  href="#contact"
                  aria-label="Twitter"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#209cee] transition-transform duration-300 hover:scale-90"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                  </svg>
                </a>
                <a
                  href="#contact"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#209cee] transition-transform duration-300 hover:scale-90"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="#contact"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#209cee] transition-transform duration-300 hover:scale-90"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/65 sm:flex-row">
            <p>Merkulove &copy; 2022 Secuger Template All Rights Reserved</p>
            <div className="flex items-center gap-2 text-white/85">
              <Link href="/secuger/contact" className="transition-colors hover:text-[#209cee]">
                Privacy Policy
              </Link>
              <span className="text-white/40">|</span>
              <Link href="/secuger/contact" className="transition-colors hover:text-[#209cee]">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
