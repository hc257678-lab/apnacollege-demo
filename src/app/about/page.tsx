import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story, creative philosophy, services, and process of Alex Mercer Photography.",
};

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Consultation & Direction",
    description:
      "Every commission begins with an unhurried conversation around mood, light, location, and visual references so we arrive aligned on tone.",
  },
  {
    number: "02",
    title: "On-Location & Film",
    description:
      "Working quietly with natural light, medium-format film, and digital systems, I focus on genuine gestures, texture, and architectural calm.",
  },
  {
    number: "03",
    title: "Curation & Delivery",
    description:
      "Each frame is hand-selected and color-graded for timeless tonal balance, delivered in a private high-resolution gallery with archival print options.",
  },
];

const SERVICES = [
  {
    title: "Editorial & Brand Campaigns",
    detail:
      "Lookbooks, seasonal campaigns, and architectural interiors for independent fashion, hospitality, and design studios.",
  },
  {
    title: "Portrait Sessions",
    detail:
      "Natural-light environmental and studio portraits for artists, founders, musicians, and creative directors.",
  },
  {
    title: "Weddings & Elopements",
    detail:
      "Documentary, editorial-driven coverage for intimate celebrations and multi-day destination gatherings worldwide.",
  },
  {
    title: "Fine Art Prints",
    detail:
      "Signed, museum-grade archival pigment prints on Hahnemühle cotton rag paper, available in limited editions.",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Editorial Header */}
      <section className="relative flex h-[45vh] min-h-[320px] w-full items-center justify-center overflow-hidden bg-neutral-950">
        <Image
          src="https://picsum.photos/seed/about-page-hero/2000/900"
          alt="Alex Mercer in natural light studio"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/65" />

        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-white">
          <p className="text-[11px] uppercase tracking-[0.32em] text-white/75">
            About Us
          </p>
          <h1 className="mt-4 font-serif text-4xl font-light tracking-wide sm:text-6xl">
            Alex Mercer Studio
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm font-light leading-relaxed text-white/80">
            Independent photography practice rooted in stillness, natural light,
            and honest visual storytelling.
          </p>
        </div>
      </section>

      {/* Story & Inline Photos */}
      <section className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.28em] text-neutral-400">
              The Practice
            </p>
            <h2 className="font-serif text-3xl font-light leading-snug text-neutral-900 sm:text-4xl">
              Photographs that feel <span className="italic">lived in</span>,
              never staged.
            </h2>
            <div className="space-y-5 text-sm leading-loose text-neutral-600 sm:text-base">
              <p>
                Founded by freelance photographer Alex Mercer, our studio works
                at the intersection of editorial fashion, fine-art portraiture,
                and documentary storytelling. Over the past decade, we have
                collaborated with independent publications, creative directors,
                and couples across North America, Europe, and Japan.
              </p>
              <p>
                Our visual language is shaped by patience—waiting for afternoon
                light to graze a limestone wall, or for a subject to forget the
                camera is in the room. We shoot primarily on medium-format film
                (Contax 645 and Hasselblad 500C/M) alongside modern digital
                systems for flexibility and tonal depth.
              </p>
              <p>
                Based in Los Angeles, California, we travel year-round for
                commissions, destination weddings, and brand stories.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-12 items-end gap-5 lg:col-span-6">
            <div className="col-span-7 overflow-hidden bg-neutral-200">
              <Image
                src="https://picsum.photos/seed/about-detail-1/750/980"
                alt="Photographer portrait on location"
                width={750}
                height={980}
                sizes="(max-width: 1024px) 60vw, 30vw"
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="col-span-5 space-y-5 pb-6">
              <div className="overflow-hidden bg-neutral-200">
                <Image
                  src="https://picsum.photos/seed/about-detail-2/520/640"
                  alt="Film rolls and studio light"
                  width={520}
                  height={640}
                  sizes="(max-width: 1024px) 40vw, 20vw"
                  className="h-auto w-full object-cover"
                />
              </div>
              <p className="text-[11px] leading-relaxed tracking-wide text-neutral-400">
                Medium-format film &amp; digital &middot; Los Angeles &amp;
                Worldwide
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="border-y border-neutral-200/80 bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <div className="mb-14 max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.28em] text-neutral-400">
              How We Work
            </p>
            <h2 className="mt-3 font-serif text-3xl font-light text-neutral-900 sm:text-4xl">
              An intentional, three-step process
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="space-y-4">
                <span className="font-serif text-2xl italic text-neutral-400">
                  {step.number}
                </span>
                <h3 className="text-sm font-medium uppercase tracking-[0.16em] text-neutral-900">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-neutral-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services & Selected Clients */}
      <section className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.28em] text-neutral-400">
              Services
            </p>
            <h2 className="mt-3 font-serif text-3xl font-light text-neutral-900 sm:text-4xl">
              What we offer
            </h2>

            <div className="mt-10 divide-y divide-neutral-200 border-y border-neutral-200">
              {SERVICES.map((service) => (
                <div key={service.title} className="py-6">
                  <h3 className="text-sm font-medium uppercase tracking-[0.14em] text-neutral-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {service.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-12 lg:col-span-5 lg:pl-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-neutral-400">
                Selected Clients &amp; Press
              </p>
              <ul className="mt-5 space-y-3 text-sm text-neutral-700">
                <li>Kinfolk Magazine</li>
                <li>Cereal Magazine</li>
                <li>Studio Nord Copenhagen</li>
                <li>Pacific Coast Apparel</li>
                <li>Atelier Solis Hospitality</li>
                <li>Private Commissions Worldwide</li>
              </ul>
            </div>

            <div className="border-t border-neutral-200 pt-8">
              <p className="text-[11px] uppercase tracking-[0.28em] text-neutral-400">
                Ready to collaborate?
              </p>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                Now booking editorial commissions and select weddings for 2026
                and 2027.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-block border border-neutral-900 bg-neutral-900 px-7 py-3 text-xs uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-white hover:text-neutral-900"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
