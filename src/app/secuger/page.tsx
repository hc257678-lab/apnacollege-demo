"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

const HERO_SLIDES = [
  {
    id: 1,
    titleLine1: "Secuger Home",
    titleLine2: "Security Service",
    description:
      "Dictum varius duis at consectetur lorem donec massa sapien faucibus. Nisl nisi scelerisque eu ultrices vitae auctor eu. Purus semper eget duis at tellus at urna. Tortor at risus viverra adipiscing at in tellus integer.",
    src: "/images/secuger-keypad.png",
    alt: "Modern home security keypad panel",
  },
  {
    id: 2,
    titleLine1: "Provide Secure",
    titleLine2: "Your Office & Home",
    description:
      "Libero id faucibus nisl tincidunt eget. Volutpat blandit aliquam etiam erat velit scelerisque in dictum. Faucibus interdum posuere lorem ipsum dolor sit amet consectetur. Eget egestas purus viverra accumsan in nisl nisi.",
    src: "/images/secuger-door-lock.png",
    alt: "Smart home and office door lock security",
  },
  {
    id: 3,
    titleLine1: "CCTV & Reliable",
    titleLine2: "Security Solutions",
    description:
      "Quis hendrerit dolor magna eget. Lectus nulla at volutpat diam ut venenatis. Elementum curabitur vitae nunc sed velit dignissim. Augue interdum velit euismod in pellentesque massa.",
    src: "/images/secuger-cctv-camera.jpg",
    alt: "CCTV and reliable security solutions",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    name: "Gary Roberts",
    role: "Manager",
    avatar: "https://picsum.photos/seed/secuger-gary/160/160",
  },
  {
    quote:
      "Installation was effortless and the mobile live-view app gives our entire family complete peace of mind whether we are at work or traveling abroad.",
    name: "Rachel Bennett",
    role: "Homeowner",
    avatar: "https://picsum.photos/seed/secuger-rachel/160/160",
  },
  {
    quote:
      "Their 24/7 monitoring team responded within seconds during a false alarm test. Truly the most dependable security partner we have worked with.",
    name: "David Morales",
    role: "Property Director",
    avatar: "https://picsum.photos/seed/secuger-david/160/160",
  },
  {
    quote:
      "From smart door sensors to crystal-clear night vision CCTV cameras, Secuger modernized our home protection without clutter or complicated controls.",
    name: "Hannah Brooks",
    role: "Architect",
    avatar: "https://picsum.photos/seed/secuger-hannah/160/160",
  },
];

export default function SecugerPage() {
  const [current, setCurrent] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 6500);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const activeSlide = HERO_SLIDES[current];

  return (
    <div className="bg-white text-slate-900">
      {/* Hero Slider Section */}
      <section
        id="hero"
        className="relative flex min-h-[82vh] w-full items-center overflow-hidden bg-[#1a2856] text-white"
      >
        {/* Background Slides */}
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === current;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                unoptimized
                priority={index === 0}
                sizes="100vw"
                className="object-cover object-center opacity-35"
              />
            </div>
          );
        })}

        {/* Deep Royal Navy Blue Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#14204b]/90 via-[#1d2e66]/75 to-[#182657]/80" />

        {/* Left Arrow */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 z-20 -translate-y-1/2 p-2.5 text-white/80 transition-colors hover:text-white sm:left-6"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        {/* Right Arrow */}
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 z-20 -translate-y-1/2 p-2.5 text-white/80 transition-colors hover:text-white sm:right-6"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>

        {/* Centered Hero Copy */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-12 py-20 text-center sm:px-16">
          <div className="mx-auto max-w-2xl">
            <h1 className="text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl md:text-7xl">
              {activeSlide.titleLine1}
              <br />
              {activeSlide.titleLine2}
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
              {activeSlide.description}
            </p>

            <div className="mt-10 flex justify-center">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-[#209cee] bg-[#209cee] px-10 py-4 text-xs font-extrabold uppercase tracking-[0.14em] text-white shadow-lg transition-transform duration-300 hover:scale-90"
              >
                GET STARTED
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Key Stats Bar */}
      <section className="w-full border-b border-neutral-200 bg-[#f4f7fc]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4 md:py-12">
          {[
            { value: "15,000+", label: "Protected Homes" },
            { value: "24/7", label: "Live Monitoring" },
            { value: "99.9%", label: "Uptime Reliability" },
            { value: "12+", label: "Years Experience" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-extrabold tracking-tight text-[#162783] sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#209cee]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Sections 2, 3, 4: Seamless 50/50 Alternating Checkerboard Grid */}
      <section id="services" className="w-full">
        {/* Row 1 (Section 2): Left Photo | Right Royal Blue */}
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative min-h-[380px] w-full bg-neutral-200 lg:min-h-[540px]">
            <Image
              src="/images/secuger-keypad.png"
              alt="Home security alarm keypad panel"
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="flex items-center bg-[#162783] px-8 py-16 text-white sm:px-14 sm:py-20 lg:px-16">
            <div className="max-w-lg">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#209cee]">
                TOTAL SECURITY SERVICES
              </p>

              <h2 className="mt-4 text-4xl leading-[1.12] tracking-tight text-white sm:text-5xl">
                <span className="block font-light">Providing</span>
                <span className="block font-black">Best Security</span>
              </h2>

              <p className="mt-6 text-sm leading-relaxed text-white/90 sm:text-base">
                Blandit cursus risus at ultrices. Lorem dolor sed viverra ipsum
                nunc aliquet. Metus aliquam eleifend mi in nulla posuere
                sollicitudin aliquam ultrices.
              </p>

              <div className="mt-10">
                <a
                  href="#services"
                  className="inline-flex items-center justify-center rounded-full border border-[#209cee] bg-[#209cee] px-10 py-4 text-xs font-extrabold uppercase tracking-[0.14em] text-white transition-transform duration-300 hover:scale-90"
                >
                  OUR SERVICES
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2 (Section 3): Left Royal Blue | Right Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="order-2 flex items-center bg-[#162783] px-8 py-16 text-white sm:px-14 sm:py-20 lg:order-1 lg:px-16">
            <div className="max-w-lg">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#209cee]">
                TRUSTED ANALYTICS FOR ALL SECURITY DATA
              </p>

              <h2 className="mt-4 text-3xl leading-[1.15] tracking-tight text-white sm:text-5xl">
                <span className="font-light">Reliable Home </span>
                <span className="font-black">Safety Analytics</span>
              </h2>

              <p className="mt-6 text-sm leading-relaxed text-white/90 sm:text-base">
                Nibh nisl condimentum id venenatis a. Diam volutpat commodo sed
                egestas egestas fringilla phasellus faucibus.
              </p>

              <ul className="mt-8 space-y-4">
                {[
                  "Live Stream from Any Mobile and Guarantee",
                  "Alerts, Schedules, Automations and All Controls",
                  "Protection and Alarm Monitoring 24/7",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-4 text-sm font-bold text-white sm:text-base"
                  >
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#209cee] text-white">
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative order-1 min-h-[380px] w-full bg-neutral-200 lg:order-2 lg:min-h-[540px]">
            <Image
              src="/images/secuger-door-lock.png"
              alt="Technician installing smart door lock security"
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Row 3 (Section 4): Left Photo | Right Royal Blue */}
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative min-h-[380px] w-full bg-neutral-200 lg:min-h-[540px]">
            <Image
              src="/images/secuger-cctv-camera.jpg"
              alt="Home CCTV camera and door security sensors"
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="flex items-center bg-[#162783] px-8 py-16 text-white sm:px-14 sm:py-20 lg:px-16">
            <div className="max-w-lg">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#209cee]">
                KEEP AN EYE ON EVERYTHING
              </p>

              <h2 className="mt-4 text-3xl leading-[1.15] tracking-tight text-white sm:text-5xl">
                <span className="font-light">From Door Sensors </span>
                <span className="font-black">to CCTV</span>
                <br />
                <span className="font-black">Cameras</span>
              </h2>

              <div className="mt-10 space-y-7">
                {[
                  {
                    title: "Easy to Setup & Use",
                    desc: "Orci dapibus ultrices in iaculis nunc sed",
                    icon: (
                      <svg
                        width="40"
                        height="40"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5z" />
                        <path d="M9 21v-6l-2-2" />
                        <path d="M15 21v-6l2-2" />
                        <circle cx="7" cy="12" r="1" fill="currentColor" />
                        <circle cx="17" cy="12" r="1" fill="currentColor" />
                      </svg>
                    ),
                  },
                  {
                    title: "Faster Emergency Dispatch",
                    desc: "Commodo quis imperdiet massa tincidunt nunc",
                    icon: (
                      <svg
                        width="40"
                        height="40"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect width="14" height="11" x="5" y="10" rx="2" />
                        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                        <circle cx="12" cy="15.5" r="1.2" fill="currentColor" />
                      </svg>
                    ),
                  },
                  {
                    title: "Reliable Customer Support",
                    desc: "Quam quisque id diam vel quam elementum",
                    icon: (
                      <svg
                        width="40"
                        height="40"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 3 4 6.5v5.8c0 4.8 3.4 8.7 8 9.7 4.6-1 8-4.9 8-9.7V6.5L12 3z" />
                        <circle cx="10" cy="14" r="3.5" />
                        <path d="M10 12.6v1.5" />
                        <circle cx="10" cy="15.7" r="0.4" fill="currentColor" />
                      </svg>
                    ),
                  },
                ].map((feature) => (
                  <div
                    key={feature.title}
                    className="group flex cursor-pointer items-start gap-5"
                  >
                    <div className="shrink-0 text-[#209cee] transition-transform duration-300 ease-out group-hover:scale-75">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white sm:text-lg">
                        {feature.title}
                      </h3>
                      <p className="mt-1 text-sm text-white/80">
                        {feature.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full border border-[#209cee] bg-[#209cee] px-10 py-4 text-xs font-extrabold uppercase tracking-[0.14em] text-white transition-transform duration-300 hover:scale-90"
                >
                  LEARN MORE
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Special Price & Plans */}
      <section className="bg-[#f4f7fc] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Centered Header */}
          <div className="text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#209cee]">
              BEST PRICING FOR ALL
            </p>
            <h2 className="mt-3 text-4xl tracking-tight text-[#14204b] sm:text-5xl">
              <span className="font-light">Special </span>
              <span className="font-black">Price &amp; Plans</span>
            </h2>
          </div>

          {/* 3 Pricing Cards */}
          <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3">
            {[
              {
                name: "Basic Service",
                badge: "15% OFF",
                price: "$25",
                featured: false,
                includedCount: 3,
              },
              {
                name: "Popular Service",
                badge: "25% OFF",
                price: "$70",
                featured: true,
                includedCount: 4,
              },
              {
                name: "Full Service",
                badge: "10% OFF",
                price: "$99",
                featured: false,
                includedCount: 5,
              },
            ].map((plan) => {
              const features = [
                "Monthly Inspection",
                "Maintenance",
                "General Repair",
                "Fixing Faulty Ring",
                "Electrical Repair",
              ];

              return (
                <div
                  key={plan.name}
                  className={`flex flex-col justify-between p-9 transition-transform duration-300 hover:-translate-y-1 sm:p-10 ${
                    plan.featured
                      ? "bg-[#162783] text-white shadow-2xl"
                      : "border border-neutral-200 bg-white text-[#14204b]"
                  }`}
                >
                  <div>
                    {/* Top Row */}
                    <div className="flex items-center justify-between gap-4">
                      <h3
                        className={`text-xl font-bold ${
                          plan.featured ? "text-white" : "text-[#14204b]"
                        }`}
                      >
                        {plan.name}
                      </h3>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[#209cee]">
                        {plan.badge}
                      </span>
                    </div>

                    {/* Price */}
                    <div className="mt-6 flex items-baseline gap-1 text-[#209cee]">
                      <span className="text-5xl font-black tracking-tight">
                        {plan.price}
                      </span>
                      <span className="text-sm font-bold">/m*</span>
                    </div>

                    <p
                      className={`mt-3 text-sm ${
                        plan.featured ? "text-white/80" : "text-neutral-500"
                      }`}
                    >
                      Special home security plan
                    </p>

                    <div
                      className={`my-7 border-t ${
                        plan.featured
                          ? "border-white/20"
                          : "border-neutral-200"
                      }`}
                    />

                    {/* Feature List */}
                    <ul className="space-y-3.5 text-sm">
                      {features.map((feat, idx) => {
                        const included = idx < plan.includedCount;
                        return (
                          <li
                            key={feat}
                            className={`flex items-center gap-3 ${
                              included
                                ? plan.featured
                                  ? "text-white/95"
                                  : "text-slate-700"
                                : plan.featured
                                  ? "text-white/45"
                                  : "text-neutral-400"
                            }`}
                          >
                            {included ? (
                              <svg
                                width="15"
                                height="15"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#209cee"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="shrink-0"
                              >
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                            ) : (
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                className="shrink-0 opacity-70"
                              >
                                <path d="M18 6 6 18M6 6l12 12" />
                              </svg>
                            )}
                            <span>{feat}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <div className="mt-10">
                    <a
                      href="#contact"
                      className={`inline-flex items-center justify-center rounded-full px-9 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] transition-transform duration-300 hover:scale-90 ${
                        plan.featured
                          ? "border border-[#209cee] bg-[#209cee] text-white"
                          : "border border-[#14204b] bg-white text-[#14204b]"
                      }`}
                    >
                      GET STARTED
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6: Happy House Owners About Us + Overlapping Testimonial Box */}
      <section className="bg-white pb-20 sm:pb-28">
        {/* Top Tinted Background Banner */}
        <div className="relative overflow-hidden bg-[#1e2b66] pb-44 pt-20 text-center text-white sm:pb-52 sm:pt-28">
          <Image
            src="https://picsum.photos/seed/secuger-smart-thermostat/1920/900"
            alt="Homeowner adjusting smart home security control"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-25"
          />
          <div className="pointer-events-none absolute inset-0 bg-[#1c2963]/75" />

          <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#209cee]">
              GET CLOSER TO US
            </p>
            <h2 className="mt-4 text-4xl leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
              <span className="font-light">Happy </span>
              <span className="font-black">House Owners</span>
              <br />
              <span className="font-black">About Us</span>
            </h2>
          </div>
        </div>

        {/* Overlapping 2-Column Split Box */}
        <div className="relative z-20 mx-auto -mt-32 max-w-5xl px-4 sm:px-6">
          <div className="grid grid-cols-1 overflow-hidden shadow-2xl md:grid-cols-2">
            {/* Left Darker Navy CTA Panel */}
            <div className="flex flex-col justify-center bg-[#0f1d5c] p-10 text-white sm:p-14">
              <h3 className="text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
                Give You The Best Security
                <br />
                Service for Your House
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-white/80">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <div className="mt-8">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full border border-[#209cee] bg-[#209cee] px-9 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white transition-transform duration-300 hover:scale-90"
                >
                  CONTACT US
                </a>
              </div>
            </div>

            {/* Right Royal Blue Testimonial Slider Panel */}
            <div className="flex flex-col justify-between bg-[#162783] p-10 text-white sm:p-14">
              <div>
                <p className="text-sm italic leading-relaxed text-white/90 sm:text-base">
                  {TESTIMONIALS[activeTestimonial].quote}
                </p>

                <div className="mt-7 flex items-center gap-4">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-white/10">
                    <Image
                      src={TESTIMONIALS[activeTestimonial].avatar}
                      alt={TESTIMONIALS[activeTestimonial].name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {TESTIMONIALS[activeTestimonial].name}
                    </p>
                    <p className="text-xs font-medium text-[#209cee]">
                      {TESTIMONIALS[activeTestimonial].role}
                    </p>
                  </div>
                </div>
              </div>

              {/* 4 Dot Indicators */}
              <div
                className="mt-8 flex items-center justify-center gap-2.5"
                role="tablist"
                aria-label="Testimonial slides"
              >
                {TESTIMONIALS.map((item, idx) => {
                  const isActive = idx === activeTestimonial;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View testimonial by ${item.name}`}
                      onClick={() => setActiveTestimonial(idx)}
                      className={`h-2.5 w-2.5 rounded-full transition-colors ${
                        isActive
                          ? "bg-[#209cee]"
                          : "bg-white/80 hover:bg-white"
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Recent Articles */}
      <section id="blog" className="bg-white pb-20 pt-6 sm:pb-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Centered Header */}
          <div className="text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#209cee]">
              SECURITY TIPS &amp; RESOURCES
            </p>
            <h2 className="mt-3 text-4xl tracking-tight text-[#14204b] sm:text-5xl">
              <span className="font-light">Recent </span>
              <span className="font-black">Articles</span>
            </h2>
          </div>

          {/* 3 Article Cards */}
          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                badge: "SAFETY",
                title: "Top 5 Reasons Why You Need a Home Security System",
                excerpt:
                  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam a euismod ante, eu vestibulum lectus.",
                src: "/images/secuger-blog-1-person.jpg",
                alt: "Mounted home security dome camera",
              },
              {
                badge: "SMART",
                title:
                  "Smart Lighting a Home Solution With Lots of Health Benefits",
                excerpt:
                  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam a euismod ante, eu vestibulum lectus.",
                src: "/images/secuger-blog-2.png",
                alt: "Smart lighting controlled via smartphone",
              },
              {
                badge: "SAFETY",
                title: "Points That are Important When Choosing Security",
                excerpt:
                  "Praesent sit amet eleifend sapien, ut tincidunt nibh. Cras at fringilla leo. Phasellus posuere nibh",
                src: "/images/secuger-blog-3.png",
                alt: "Homeowner arming wall security tablet",
              },
            ].map((post, idx) => (
              <article key={post.title} className="group flex flex-col">
                <div className="relative aspect-[16/10.5] w-full overflow-hidden bg-neutral-200">
                  <Image
                    src={post.src}
                    alt={post.alt}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {idx === 0 && (
                    <span className="absolute left-4 top-4 bg-[#162783] px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white">
                      {post.badge}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col pt-6">
                  <h3 className="text-lg font-bold leading-snug text-[#162783]">
                    {post.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-500">
                    {post.excerpt}
                  </p>

                  <div className="mt-5">
                    <a
                      href="#contact"
                      className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#209cee] transition-colors hover:text-[#162783]"
                    >
                      READ MORE
                    </a>
                  </div>

                  <div className="mt-4 border-t border-neutral-200 pt-3 text-xs text-[#14204b]">
                    <span>August 15, 2020</span>
                    <span className="mx-2 text-neutral-400">/</span>
                    <span>No Comments</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Centered CTA */}
          <div className="mt-14 flex justify-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-[#209cee] bg-[#209cee] px-10 py-4 text-xs font-extrabold uppercase tracking-[0.14em] text-white transition-transform duration-300 hover:scale-90"
            >
              VIEW BLOG
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
