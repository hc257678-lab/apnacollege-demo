"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";

export default function NewTemplatePage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  }

  function handleQuoteSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setQuoteSubmitted(true);
    e.currentTarget.reset();
  }

  function handleNewsletterSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setNewsletterSubscribed(true);
    e.currentTarget.reset();
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Hero Section */}
      <section className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#0c1622]">
        {/* Background Image */}
        <Image
          src="https://picsum.photos/seed/highway-truck-twilight/2000/1200"
          alt="Freight truck on highway at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-70"
        />

        {/* Moody Blue-Slate Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0b1b2b]/80 via-[#0d1d2e]/55 to-[#070d14]/85" />

        {/* Top Spacer for Fixed Navbar */}
        <div className="h-20" />

        {/* Center Content */}
        <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-6 text-center">
          <h1 className="text-5xl font-bold tracking-tight text-white sm:text-7xl md:text-8xl">
            Trusted Movers
          </h1>

          <p className="mt-6 text-base font-medium tracking-wide text-white/90 sm:text-lg">
            Request An Email Back
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-5 flex w-full max-w-md items-center rounded-full border border-white/60 bg-black/30 p-1.5 backdrop-blur-md transition-colors focus-within:border-white"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="Enter your email"
              aria-label="Enter your email"
              className="w-full bg-transparent px-4 py-2 text-sm text-white placeholder:text-white/75 focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-[#c5ea15] px-7 py-2.5 text-sm font-semibold text-neutral-950 transition-colors duration-300 hover:bg-white"
            >
              Submit
            </button>
          </form>

          {submitted && (
            <p className="mt-3 text-xs tracking-wide text-[#c5ea15]">
              Thanks! We&apos;ll send you an email back shortly.
            </p>
          )}
        </div>

        {/* Bottom-Left Tagline */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-12 sm:px-10 sm:pb-16">
          <p className="max-w-xs text-lg font-medium leading-snug text-white sm:text-xl">
            Services Designed To
            <br />
            Transportation Your Goods
          </p>
        </div>
      </section>

      {/* Section 2: About Us (3-Column Layout) */}
      <section className="bg-white py-20 text-neutral-900 sm:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-10 px-6 sm:px-10 lg:grid-cols-12">
          {/* Left Column */}
          <div className="flex flex-col justify-center lg:col-span-4">
            <p className="text-sm font-medium text-neutral-500">About Us</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-neutral-950 sm:text-4xl">
              Moving Your
              <br />
              Products Across All
              <br />
              Borders
            </h2>

            <ul className="mt-7 space-y-4">
              {[
                "Why Do We Always Come",
                "Interpersonal Skill",
                "Flexible Delivery Model",
              ].map((item) => (
                <li
                  key={item}
                  className="group flex cursor-pointer items-center gap-3 text-sm font-medium text-neutral-700 transition-colors duration-300 hover:text-neutral-950 sm:text-base"
                >
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-neutral-800 text-neutral-900 transition-all duration-300 group-hover:scale-110 group-hover:border-[#b8e000] group-hover:bg-[#b8e000] group-hover:text-neutral-950">
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      <path d="M7 17L17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Middle Column: Tall Image */}
          <div className="lg:col-span-4">
            <div className="relative h-full min-h-[440px] w-full overflow-hidden rounded-2xl bg-neutral-100">
              <Image
                src="https://picsum.photos/seed/movers-loading-van/800/1100"
                alt="Movers loading boxes into a delivery van"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Column: Heading, Image, Copy & CTA */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-4">
            <h3 className="text-lg font-semibold leading-snug text-neutral-950 sm:text-xl">
              Lorem Ipsum Dolor Sit Amet Consectetur. Pharetra Nunc Fusce Ipsu
              Neque Ac Egestas
            </h3>

            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl bg-neutral-100">
              <Image
                src="https://picsum.photos/seed/movers-delivery-box/800/550"
                alt="Two movers handing over a shipping box"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
            </div>

            <p className="text-sm leading-relaxed text-neutral-500">
              Lorem ipsum dolor sit amet consectetur. Pharetra nunc fusce ipsu
              neque ac egestas Lorem ipsum dolor sit amet consectetur
            </p>

            <a
              href="/about"
              className="inline-flex w-full items-center justify-center rounded-md border border-[#c5ea15] bg-[#c5ea15] px-6 py-3.5 text-sm font-semibold text-neutral-950 transition-all duration-300 hover:border-neutral-900 hover:bg-white"
            >
              Read More
            </a>
          </div>
        </div>
      </section>

      {/* Section 3: Our Services */}
      <section className="bg-white pb-24 pt-6 text-neutral-900 sm:pb-32">
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium text-neutral-500">Our Services</p>
            <h2 className="mt-3 text-3xl font-medium leading-tight tracking-tight text-neutral-950 sm:text-4xl">
              We Are Helping You To Get Your Moving
              <br className="hidden sm:inline" /> Solution
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                title: "Packing & Unpacking",
                src: "https://picsum.photos/seed/service-packing/800/920",
                alt: "Neatly packed moving boxes",
              },
              {
                title: "Local Movers",
                src: "https://picsum.photos/seed/service-local-movers/800/920",
                alt: "Local movers carrying boxes into a home",
              },
              {
                title: "Long Distance Moving",
                src: "https://picsum.photos/seed/service-long-distance/800/920",
                alt: "Long distance moving boxes ready for transport",
              },
            ].map((service) => (
              <div
                key={service.title}
                className="group relative aspect-[4/4.5] w-full overflow-hidden rounded-xl bg-neutral-900"
              >
                <Image
                  src={service.src}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />

                <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center px-6 pb-8 text-center">
                  <h3 className="text-xl font-bold tracking-tight text-white">
                    {service.title}
                  </h3>
                  <a
                    href="/contact"
                    className="mt-2.5 text-sm font-semibold text-[#c5ea15] transition-colors hover:text-[#d8f74d]"
                  >
                    Read More
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <a
              href="/portfolio"
              className="inline-flex items-center justify-center rounded-md border border-[#c5ea15] bg-[#c5ea15] px-10 py-3.5 text-sm font-semibold text-neutral-950 transition-all duration-300 hover:border-neutral-900 hover:bg-white"
            >
              Read More
            </a>
          </div>
        </div>
      </section>

      {/* Section 4: Why Choose Us */}
      <section className="bg-white px-4 sm:px-6">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-[#121324] py-20 text-white sm:py-28">
          <Image
            src="https://picsum.photos/seed/why-choose-us-movers/2000/1100"
            alt="Experienced movers unloading boxes from a truck"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-45"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0d0e1d]/90 via-[#121324]/75 to-[#0d0e1d]/65" />

          <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-start justify-between gap-12 px-6 sm:px-10 lg:flex-row lg:items-center">
            {/* Left Content & Stats */}
            <div className="max-w-xl">
              <p className="text-sm font-medium text-white/90">Why Choose Us</p>
              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
                We Have 25+ Years Of
                <br />
                Experiences
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-white/85 sm:text-base">
                Lorem ipsum dolor sit amet Pharetra nunc fusce ipsu stasne que acc
                ege stas Lorem ipsum dolor sit amet consectetur Lorem ipsum Lorem
                ipsum dolor sit amet
              </p>

              {/* Stats Row */}
              <div className="mt-12 grid grid-cols-3 gap-6 sm:gap-10">
                {[
                  { value: "12,000+", label: "Satisfied Clients" },
                  { value: "96,000+", label: "Packages Delivered" },
                  { value: "60+", label: "Branches" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs text-white/80 sm:text-sm">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Play Button */}
            <div className="lg:pr-12">
              <button
                type="button"
                aria-label="Play company video"
                className="group flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-2xl ring-8 ring-white/15 transition-transform duration-300 hover:scale-105"
              >
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="#c5ea15"
                  className="ml-1 transition-transform duration-300 group-hover:scale-110"
                >
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: How It's Work */}
      <section className="bg-[#f6f8f2] py-20 text-neutral-900 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          {/* Centered Header */}
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium text-neutral-500">
              How It&apos;s Work
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
              How To Send Your Package
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-500">
              Lorem ipsum dolor sit amet Pharetra nunc fusce ipsu stasne que acc
              ege stas Lorem ipsum dolor sit amet consectetur Lorem ipsum Lorem
              ipsum dolor sit amet
            </p>
          </div>

          {/* 3-Column Steps + Center Image */}
          <div className="mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            {/* Left Column: Steps 1 & 2 */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-4">
              {[
                {
                  num: "1/",
                  title: "Make An Order",
                  desc: "Lorem ipsum dolor sit amet ipsu stas que acc ege stas",
                },
                {
                  num: "2/",
                  title: "Wait For Pickup",
                  desc: "Lorem ipsum dolor sit amet ipsu stas que acc ege stas",
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="flex flex-1 flex-col justify-center rounded-xl border border-neutral-300 bg-white p-7 transition-colors hover:border-neutral-900"
                >
                  <span className="text-2xl font-bold text-[#b8e000]">
                    {step.num}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-neutral-950">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-500">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Center Column: Image */}
            <div className="lg:col-span-4">
              <div className="relative h-full min-h-[380px] w-full overflow-hidden rounded-xl bg-neutral-100">
                <Image
                  src="https://picsum.photos/seed/how-it-works-movers/800/950"
                  alt="Movers preparing and inspecting packages"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right Column: Steps 3 & 4 */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-4">
              {[
                {
                  num: "3/",
                  title: "Packing Up Things",
                  desc: "Lorem ipsum dolor sit amet ipsu stas que acc ege stas",
                },
                {
                  num: "4/",
                  title: "Finish And Rate Us",
                  desc: "Lorem ipsum dolor sit amet ipsu stas que acc ege stas",
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="flex flex-1 flex-col justify-center rounded-xl border border-neutral-300 bg-white p-7 transition-colors hover:border-neutral-900"
                >
                  <span className="text-2xl font-bold text-[#b8e000]">
                    {step.num}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-neutral-950">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-500">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 flex justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-md border border-[#c5ea15] bg-[#c5ea15] px-10 py-3.5 text-sm font-semibold text-neutral-950 transition-all duration-300 hover:border-neutral-900 hover:bg-white"
            >
              Read More
            </a>
          </div>
        </div>
      </section>

      {/* Section 6: Ready To Make Your Move CTA */}
      <section className="bg-white pb-16 sm:pb-24">
        <div className="bg-[#040517] py-16 text-white sm:py-20">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12">
            {/* Left Content */}
            <div className="lg:col-span-6">
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                Ready To Make Your Move?
                <br />
                Contact Us Today!
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">
                Lorem ipsum dolor sit amet consectetur. Pharetra nunc fusce ipsu
                neque acc ege stas Lorem ipsum dolor sit amet consectetur Lorem
                ipsum dolor sit amet conse ctetur. Pharetra nunc fusce ipsu
                neque
              </p>
              <div className="mt-8">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-md border border-[#c5ea15] bg-[#c5ea15] px-10 py-3.5 text-sm font-semibold text-neutral-950 transition-all duration-300 hover:border-neutral-900 hover:bg-white"
                >
                  Read More
                </a>
              </div>
            </div>

            {/* Right Overlapping Image */}
            <div className="lg:col-span-6 lg:-mb-28">
              <div className="relative aspect-[5/4.4] w-full overflow-hidden rounded-2xl bg-neutral-800 shadow-2xl">
                <Image
                  src="https://picsum.photos/seed/ready-to-move-van/900/800"
                  alt="Movers preparing boxes beside a delivery van"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Pricing Plan */}
      <section className="bg-[#f4f6f9] py-20 text-neutral-900 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          {/* Centered Header */}
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium text-neutral-500">Pricing Plan</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
              Our Pricing Plan Models
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-500">
              Lorem ipsum dolor sit amet consectetur. Pharetra nunc fusce ipsu
              neque acc ege stas Lorem ipsum dolor sit amet consectetur Lorem
              ipsum dolor sit amet conse ctetur
            </p>
          </div>

          {/* 3 Horizontal Pricing Cards */}
          <div className="mt-14 space-y-6">
            {[
              { name: "Standard", price: "$29" },
              { name: "Basic", price: "$65" },
              { name: "Premium", price: "$75" },
            ].map((plan) => (
              <div
                key={plan.name}
                className="rounded-md border border-neutral-300 bg-white px-7 py-8 transition-colors hover:border-neutral-900 sm:px-10"
              >
                <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
                  {/* Plan Name & Price */}
                  <div className="md:col-span-3">
                    <h3 className="text-xl font-medium text-neutral-950">
                      {plan.name}
                    </h3>
                    <p className="mt-1.5 text-3xl font-bold text-[#b8e000]">
                      {plan.price}
                    </p>
                  </div>

                  {/* Feature Column 1 */}
                  <ul className="space-y-3.5 md:col-span-4">
                    {["Loading And Unloading", "Basic Insurance Cover"].map(
                      (feature) => (
                        <li
                          key={feature}
                          className="group flex cursor-pointer items-center gap-3 text-sm font-medium text-neutral-800 transition-colors duration-300 hover:text-neutral-950 sm:text-base"
                        >
                          <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border border-neutral-800 text-neutral-900 transition-all duration-300 group-hover:scale-110 group-hover:border-sky-300 group-hover:bg-sky-300 group-hover:text-neutral-950">
                            <svg
                              width="11"
                              height="11"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            >
                              <path d="M7 17L17 7" />
                              <path d="M7 7h10v10" />
                            </svg>
                          </span>
                          <span className="transition-transform duration-300 group-hover:translate-x-1">
                            {feature}
                          </span>
                        </li>
                      )
                    )}
                  </ul>

                  {/* Feature Column 2 */}
                  <ul className="space-y-3.5 md:col-span-5">
                    {["Packing And Unpacking", "A Dedicated Moving"].map(
                      (feature) => (
                        <li
                          key={feature}
                          className="group flex cursor-pointer items-center gap-3 text-sm font-medium text-neutral-800 transition-colors duration-300 hover:text-neutral-950 sm:text-base"
                        >
                          <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border border-neutral-800 text-neutral-900 transition-all duration-300 group-hover:scale-110 group-hover:border-sky-300 group-hover:bg-sky-300 group-hover:text-neutral-950">
                            <svg
                              width="11"
                              height="11"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            >
                              <path d="M7 17L17 7" />
                              <path d="M7 7h10v10" />
                            </svg>
                          </span>
                          <span className="transition-transform duration-300 group-hover:translate-x-1">
                            {feature}
                          </span>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <div className="mt-8 flex justify-center">
                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-md border border-[#b8e000] bg-[#b8e000] px-10 py-3 text-sm font-semibold text-neutral-950 transition-all duration-300 hover:border-neutral-900 hover:bg-white"
                  >
                    Get Started
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 flex justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-md border border-[#b8e000] bg-[#b8e000] px-10 py-3.5 text-sm font-semibold text-neutral-950 transition-all duration-300 hover:border-neutral-900 hover:bg-white"
            >
              Read More
            </a>
          </div>
        </div>
      </section>

      {/* Section 8: Testimonial & Partner Logos */}
      <section className="bg-white pb-24 pt-4 text-neutral-900 sm:pb-32">
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          {/* Top Row: Testimonial Card + Heading */}
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Testimonial Card */}
            <div className="rounded-xl border border-neutral-300 bg-white p-8 sm:p-12 lg:col-span-8">
              <p className="text-sm leading-relaxed text-neutral-700 sm:text-base">
                Ipsam esse debitis dolor neque eum pariatur quia semper totam!
                Aliquet eaque, montes nostrud, ipsam integer. Sagittis
                suspendisse cillum dolor! Est euismod beatae.Ipsam esse Est
                euismod Aliquet eaque, montes nostrud, ipsam intege
              </p>

              <div className="mt-8 flex items-center gap-4">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-neutral-200">
                  <Image
                    src="https://picsum.photos/seed/estelle-darcy-avatar/200/200"
                    alt="Estelle Darcy"
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-base font-semibold text-neutral-950">
                    Estelle Darcy
                  </p>
                  <p className="text-sm font-semibold text-[#b8e000]">Client</p>
                </div>
              </div>
            </div>

            {/* Right Heading & CTA */}
            <div className="lg:col-span-4 lg:pl-4">
              <p className="text-sm font-medium text-neutral-500">
                Testimonial
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-neutral-950 sm:text-4xl">
                What Our Clients Say
                <br />
                About Us
              </h2>
              <div className="mt-7">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-md border border-[#b8e000] bg-[#b8e000] px-9 py-3 text-sm font-semibold text-neutral-950 transition-all duration-300 hover:border-neutral-900 hover:bg-white"
                >
                  Read More
                </a>
              </div>
            </div>
          </div>

          {/* Full-Width Rounded Banner Image */}
          <div className="mt-4 overflow-hidden rounded-xl bg-neutral-100">
            <div className="relative aspect-[16/7.5] w-full">
              <Image
                src="https://picsum.photos/seed/smiling-delivery-driver/1600/750"
                alt="Smiling delivery driver standing beside a moving van"
                fill
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Partner Logos Strip */}
          <div className="mt-10 grid grid-cols-2 items-center justify-items-center gap-8 sm:grid-cols-4">
            {/* Logo 1 */}
            <div className="flex items-center gap-2.5 text-neutral-800">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path
                  d="M16 3L28 10V22L16 29L4 22V10L16 3Z"
                  fill="#b8e000"
                />
                <path d="M16 9L22 12.5V19.5L16 23L10 19.5V12.5L16 9Z" fill="#171717" />
              </svg>
              <span className="text-lg font-bold tracking-tight">Logoipsum</span>
            </div>

            {/* Logo 2 */}
            <div className="flex items-center gap-2 text-neutral-800">
              <span className="text-lg font-bold tracking-tight">logo</span>
              <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
                <circle cx="13" cy="13" r="11" stroke="#b8e000" strokeWidth="2" />
                <ellipse cx="13" cy="13" rx="5.5" ry="11" stroke="#b8e000" strokeWidth="1.5" />
                <line x1="2" y1="13" x2="24" y2="13" stroke="#b8e000" strokeWidth="1.5" />
              </svg>
              <span className="text-lg font-bold tracking-tight">ipsum</span>
            </div>

            {/* Logo 3 */}
            <div className="flex items-center gap-2.5 text-neutral-800">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="11" stroke="#38bdf8" strokeWidth="4" strokeDasharray="34 34" />
                <circle cx="16" cy="16" r="11" stroke="#fb923c" strokeWidth="4" strokeDasharray="34 34" strokeDashoffset="34" />
              </svg>
              <span className="text-lg font-bold tracking-tight">Logoipsum</span>
            </div>

            {/* Logo 4 */}
            <div className="flex items-center gap-2.5 text-neutral-800">
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                <circle cx="10" cy="10" r="4" fill="#171717" />
                <circle cx="20" cy="10" r="4" fill="#15803d" />
                <circle cx="10" cy="20" r="4" fill="#f97316" />
                <circle cx="20" cy="20" r="4" fill="#ea580c" />
              </svg>
              <span className="text-lg font-bold tracking-tight">Logoipsum</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: Our Blogs */}
      <section className="bg-white pb-24 pt-4 text-neutral-900 sm:pb-32">
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          {/* Left-Aligned Header */}
          <div className="max-w-xl">
            <p className="text-sm font-medium text-neutral-500">Our Blogs</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-neutral-950 sm:text-4xl">
              Want To Learn More About Your
              <br />
              Moving Budget
            </h2>
          </div>

          {/* 3 Blog Cards */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                id: 1,
                src: "https://picsum.photos/seed/blog-moving-car/800/760",
                alt: "Cardboard moving boxes packed in a car trunk",
              },
              {
                id: 2,
                src: "https://picsum.photos/seed/blog-mover-carrying/800/760",
                alt: "Smiling mover carrying a shipping box",
              },
              {
                id: 3,
                src: "https://picsum.photos/seed/blog-driver-checklist/800/760",
                alt: "Delivery driver checking a shipping manifest",
              },
            ].map((post) => (
              <article key={post.id} className="group">
                <div className="relative aspect-[4/3.8] w-full overflow-hidden rounded-xl bg-neutral-100">
                  <Image
                    src={post.src}
                    alt={post.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-5 text-base font-bold leading-snug text-neutral-950 sm:text-lg">
                  Common Long Distance Moving And How To Avoid Them
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-500">
                  Lorem ipsum dolor sit amet nunc ipsu stasque acc ege stas
                  Lorem ipsum
                </p>
              </article>
            ))}
          </div>

          {/* Divider & Centered CTA */}
          <div className="mt-12 border-t border-neutral-200 pt-10 flex justify-center">
            <a
              href="/portfolio"
              className="inline-flex items-center justify-center rounded-md border border-[#b8e000] bg-[#b8e000] px-10 py-3.5 text-sm font-semibold text-neutral-950 transition-all duration-300 hover:border-neutral-900 hover:bg-white"
            >
              Read More
            </a>
          </div>
        </div>
      </section>

      {/* Section 10: Free Quote Form */}
      <section className="bg-[#f0f7ff] py-20 text-neutral-900 sm:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-neutral-500">Free Quote</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-neutral-950 sm:text-4xl">
              We Can Provide You
              <br />
              With A Free Quote For
              <br />
              Your Move Today
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-neutral-500 sm:text-base">
              Lorem ipsum dolor sit amet consectetur. Pharetra nunc ipsu stas
              que acc ege stas Lorem ipsum dolor sit ame que acc ege sta
            </p>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleQuoteSubmit} className="space-y-5">
              <input
                type="tel"
                name="phone"
                required
                placeholder="Your Phone"
                aria-label="Your Phone"
                className="block w-full rounded-sm border border-neutral-300 bg-white px-4 py-3.5 text-sm text-neutral-900 placeholder:text-neutral-500 focus:border-neutral-900 focus:outline-none"
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <input
                  type="text"
                  name="movingFrom"
                  required
                  placeholder="Moving From"
                  aria-label="Moving From"
                  className="block w-full rounded-sm border border-neutral-300 bg-white px-4 py-3.5 text-sm text-neutral-900 placeholder:text-neutral-500 focus:border-neutral-900 focus:outline-none"
                />
                <input
                  type="text"
                  name="movingTo"
                  required
                  placeholder="Moving To"
                  aria-label="Moving To"
                  className="block w-full rounded-sm border border-neutral-300 bg-white px-4 py-3.5 text-sm text-neutral-900 placeholder:text-neutral-500 focus:border-neutral-900 focus:outline-none"
                />
              </div>

              <textarea
                name="message"
                rows={6}
                required
                placeholder="Your Message"
                aria-label="Your Message"
                className="block w-full rounded-sm border border-neutral-300 bg-white px-4 py-3.5 text-sm text-neutral-900 placeholder:text-neutral-500 focus:border-neutral-900 focus:outline-none"
              />

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-md border border-[#b8e000] bg-[#b8e000] px-10 py-3.5 text-sm font-semibold text-neutral-950 transition-all duration-300 hover:border-neutral-900 hover:bg-white"
                >
                  Request Quote
                </button>
                {quoteSubmitted && (
                  <p className="text-sm font-medium text-neutral-700">
                    Thank you! Your quote request has been received.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#040517] text-white">
        {/* Top Row: Logo & Links */}
        <div className="border-b border-white/15">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center sm:px-10">
            {/* Miover Truck Logo */}
            <a href="/new-template" className="flex items-center gap-2">
              <svg
                width="126"
                height="42"
                viewBox="0 0 126 42"
                fill="none"
                aria-label="Miover"
              >
                {/* Speed lines */}
                <rect x="2" y="10" width="14" height="3" rx="1.5" fill="white" />
                <rect x="6" y="17" width="12" height="3" rx="1.5" fill="white" />
                <rect x="0" y="24" width="16" height="3" rx="1.5" fill="white" />
                {/* Truck body */}
                <path
                  d="M20 8H86V30H20V8Z"
                  fill="white"
                />
                {/* Truck cab */}
                <path
                  d="M88 14H106L116 23V30H88V14Z"
                  fill="white"
                />
                <path d="M92 17H104L110 23H92V17Z" fill="#040517" />
                {/* Wheels */}
                <circle cx="38" cy="31" r="6" fill="#040517" stroke="white" strokeWidth="2.5" />
                <circle cx="98" cy="31" r="6" fill="#040517" stroke="white" strokeWidth="2.5" />
                {/* Brand text on truck */}
                <text
                  x="27"
                  y="24"
                  fill="#040517"
                  fontSize="14"
                  fontWeight="800"
                  fontFamily="sans-serif"
                >
                  Mi
                </text>
                <text
                  x="45"
                  y="24"
                  fill="#84cc16"
                  fontSize="14"
                  fontWeight="800"
                  fontFamily="sans-serif"
                >
                  o
                </text>
                <text
                  x="54"
                  y="24"
                  fill="#040517"
                  fontSize="14"
                  fontWeight="800"
                  fontFamily="sans-serif"
                >
                  ver
                </text>
              </svg>
            </a>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-8 text-sm text-white/90">
              <a href="/about" className="transition-colors hover:text-[#c5ea15]">
                About
              </a>
              <a href="#services" className="transition-colors hover:text-[#c5ea15]">
                services
              </a>
              <a href="#blogs" className="transition-colors hover:text-[#c5ea15]">
                Blog
              </a>
              <a href="/contact" className="transition-colors hover:text-[#c5ea15]">
                Contact
              </a>
            </nav>
          </div>
        </div>

        {/* Middle Row: Location, Contact Info, Newsletter */}
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-16 sm:px-10 md:grid-cols-3">
          {/* Location */}
          <div>
            <h3 className="text-xl font-semibold text-white">Location</h3>
            <p className="mt-5 text-sm leading-relaxed text-white/80">
              034 Erling Knolls, Lake Kenn
              <br />
              North Dakota 8902
            </p>

            {/* Social Circles */}
            <div className="mt-6 flex items-center gap-3">
              {[
                {
                  name: "Facebook",
                  href: "https://facebook.com",
                  icon: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                    </svg>
                  ),
                },
                {
                  name: "X",
                  href: "https://x.com",
                  icon: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M4 4l11.733 16h4.267l-11.733-16z" />
                      <path d="M4 20l6.768-6.768m2.46-2.46l6.772-6.772" />
                    </svg>
                  ),
                },
                {
                  name: "Instagram",
                  href: "https://instagram.com",
                  icon: (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                  ),
                },
                {
                  name: "LinkedIn",
                  href: "https://linkedin.com",
                  icon: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
                    </svg>
                  ),
                },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/60 text-white transition-all duration-300 hover:scale-110 hover:border-[#c5ea15] hover:bg-[#c5ea15] hover:text-neutral-950"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold text-white">Contact Info</h3>
            <div className="mt-5 space-y-5 text-sm text-white/85">
              <div className="group flex cursor-pointer items-start gap-3.5">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 shrink-0 text-white transition-transform duration-300 group-hover:scale-110"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  <path d="M14.05 2a9 9 0 0 1 8 7.94" />
                  <path d="M14.05 6A5 5 0 0 1 18 10" />
                </svg>
                <div className="space-y-1 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#c5ea15]">
                  <p>+123456789013</p>
                  <p>+123456789013</p>
                </div>
              </div>

              <div className="group flex cursor-pointer items-start gap-3.5">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 shrink-0 text-white transition-transform duration-300 group-hover:scale-110"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <div className="space-y-1 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#c5ea15]">
                  <p>name@email.com</p>
                  <p>name@email.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-semibold text-white">Newsletter</h3>
            <form onSubmit={handleNewsletterSubmit} className="mt-6">
              <div className="flex items-center border-b border-white/60 pb-2.5 focus-within:border-[#c5ea15]">
                <input
                  type="email"
                  required
                  placeholder="Enter Your Email Adress"
                  aria-label="Enter Your Email Address"
                  className="w-full bg-transparent text-sm text-white placeholder:text-white/75 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="ml-3 text-white transition-colors hover:text-[#c5ea15]"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m22 2-7 20-4-9-9-4Z" />
                    <path d="M22 2 11 13" />
                  </svg>
                </button>
              </div>
              {newsletterSubscribed && (
                <p className="mt-2.5 text-xs text-[#c5ea15]">
                  Subscribed! Thank you for joining our newsletter.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-white/15">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-6 text-xs text-white/80 sm:flex-row sm:px-10">
            <p>&copy; 2025 Miover website Made By Evonicmedia</p>
            <div className="flex items-center gap-8">
              <a href="/new-template" className="transition-colors hover:text-white">
                Privacy Policy
              </a>
              <a href="/new-template" className="transition-colors hover:text-white">
                Terms and Conditions
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
