import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us — Financerr",
  description:
    "Discover Financerr's mission, 20+ years of financial advisory experience, core values, and expert leadership team.",
};

const CORE_VALUES = [
  {
    title: "Client-First Transparency",
    description:
      "Clear fee structures, honest projections, and straightforward guidance with zero hidden agendas.",
  },
  {
    title: "Data-Driven Strategy",
    description:
      "Every tax, audit, and investment recommendation is backed by rigorous market research and real-time analytics.",
  },
  {
    title: "Long-Term Partnership",
    description:
      "We grow alongside your business—adapting financial plans as your team, revenue, and goals evolve.",
  },
];

const STATS = [
  { value: "20+", label: "Years of Experience" },
  { value: "45+", label: "Certified Advisors" },
  { value: "1,200+", label: "Businesses Served" },
  { value: "98%", label: "Client Retention" },
];

export default function FinancerrAboutPage() {
  return (
    <div className="bg-white">
      {/* Page Hero Banner */}
      <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="relative flex min-h-[320px] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#222b3d] sm:min-h-[360px]">
          <Image
            src="https://picsum.photos/seed/financerr-about-hero/1800/800"
            alt="Financerr leadership office"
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
              / About Us
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
              About Financerr
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
              Empowering ambitious businesses with clarity, compliance, and
              sustainable financial growth for over two decades.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story & Framed Image */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#19b974]">Our Story</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
              Trusted Financial Guidance Built For Modern Businesses
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-neutral-500 sm:text-base">
              <p>
                Founded with a simple belief—that every growing company deserves
                institutional-grade financial advice—Financerr has helped over
                1,200 organizations streamline accounting, optimize taxation,
                and plan confident capital investments.
              </p>
              <p>
                Our multidisciplinary team of chartered accountants, tax
                strategists, and wealth planners works as an extension of your
                leadership team, turning complex numbers into clear decisions.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-neutral-200 pt-8 sm:grid-cols-4">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-[#19b974] sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-neutral-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pb-6 pr-6 lg:col-span-6">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -bottom-6 -right-6 left-10 top-10 rounded-br-3xl bg-[#00a86b]"
              />
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-tl-3xl rounded-br-3xl bg-neutral-200 shadow-lg">
                <Image
                  src="https://picsum.photos/seed/financerr-story-meeting/1200/825"
                  alt="Financerr advisors in a strategy session"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[#effcf7] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium text-[#19b974]">Our Values</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              What Guides Every Decision
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
            {CORE_VALUES.map((val, idx) => (
              <div
                key={val.title}
                className="group cursor-pointer rounded-xl border border-neutral-100 border-b-[5px] border-b-[#19b974] bg-white p-8 shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-b-[#222b3d] hover:shadow-[0_18px_40px_rgba(0,0,0,0.09)]"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-tl-xl rounded-br-xl bg-[#effcf7] text-sm font-bold text-[#19b974] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#19b974] group-hover:text-white">
                  0{idx + 1}
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-900 transition-colors duration-300 group-hover:text-[#19b974]">
                  {val.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-500">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Card Overlapping Footer */}
      <section className="relative z-10 bg-white pt-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="-mb-20 flex flex-col items-start justify-between gap-6 rounded-xl bg-white p-8 shadow-[0_12px_36px_rgba(0,0,0,0.08)] sm:flex-row sm:items-center sm:p-12">
            <div>
              <p className="text-sm font-medium text-[#19b974]">
                Free Consultation
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                Ready to plan your next financial milestone?
              </h2>
            </div>
            <Link
              href="/financerr/contact"
              className="shrink-0 rounded border border-[#19b974] bg-[#19b974] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:border-[#222b3d] hover:bg-[#222b3d]"
            >
              Schedule a Call
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
