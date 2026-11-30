import Link from "next/link";

export default function FinancerrFooter() {
  return (
    <footer className="bg-[#222b3d] pt-36 text-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 pb-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-12">
        {/* Column 1: Brand & Contact */}
        <div className="lg:col-span-4">
          <Link href="/financerr" className="inline-flex items-center gap-2.5">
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
              { label: "Home", href: "/financerr" },
              { label: "About Us", href: "/financerr/about" },
              { label: "Services", href: "/financerr#services" },
              { label: "Contact", href: "/financerr/contact" },
              { label: "Project", href: "/financerr" },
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
                <Link
                  href="/financerr"
                  className="transition-colors hover:text-[#19b974]"
                >
                  {label}
                </Link>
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
            Our Support and Sales team is available 24 /7 to answer your queries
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
  );
}
