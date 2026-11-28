import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import HeroSlider from "@/components/HeroSlider";

const MASONRY_GALLERY = [
  {
    id: 1,
    title: "Morning Light, Study I",
    category: "Editorial",
    width: 800,
    height: 1120,
    src: "https://picsum.photos/seed/photo-study-1/800/1120",
  },
  {
    id: 2,
    title: "Big Sur Coastline",
    category: "Landscape",
    width: 900,
    height: 620,
    src: "https://picsum.photos/seed/photo-study-2/900/620",
  },
  {
    id: 3,
    title: "Quiet Portrait",
    category: "Portrait",
    width: 800,
    height: 1000,
    src: "https://picsum.photos/seed/photo-study-3/800/1000",
  },
  {
    id: 4,
    title: "Architectural Shadows",
    category: "Editorial",
    width: 850,
    height: 850,
    src: "https://picsum.photos/seed/photo-study-4/850/850",
  },
  {
    id: 5,
    title: "Autumn Lookbook",
    category: "Editorial",
    width: 800,
    height: 1200,
    src: "https://picsum.photos/seed/photo-study-5/800/1200",
  },
  {
    id: 6,
    title: "Courtyard Vows",
    category: "Wedding",
    width: 900,
    height: 650,
    src: "https://picsum.photos/seed/photo-study-6/900/650",
  },
  {
    id: 7,
    title: "Dusk Over the Valley",
    category: "Landscape",
    width: 800,
    height: 980,
    src: "https://picsum.photos/seed/photo-study-7/800/980",
  },
  {
    id: 8,
    title: "Studio Monochrome",
    category: "Portrait",
    width: 800,
    height: 1060,
    src: "https://picsum.photos/seed/photo-study-8/800/1060",
  },
  {
    id: 9,
    title: "Stillness in Linen",
    category: "Editorial",
    width: 900,
    height: 640,
    src: "https://picsum.photos/seed/photo-study-9/900/640",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Full-Viewport Hero Slider */}
      <HeroSlider />

      {/* Masonry Gallery Section (9 Images) */}
      <section
        id="work"
        className="mx-auto max-w-6xl px-6 py-28 sm:px-10 sm:py-36"
      >
        <div className="mb-16 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-neutral-400">
              Selected Work
            </p>
            <h2 className="mt-3 font-serif text-3xl font-light tracking-tight text-neutral-900 sm:text-4xl">
              Recent Photographs
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="text-xs uppercase tracking-[0.2em] text-neutral-500 underline underline-offset-8 transition-colors hover:text-neutral-900"
          >
            View full archive
          </Link>
        </div>

        <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {MASONRY_GALLERY.map((photo) => (
            <figure
              key={photo.id}
              className="group relative break-inside-avoid"
            >
              <div className="overflow-hidden rounded-xl bg-neutral-200">
                <Image
                  src={photo.src}
                  alt={photo.title}
                  width={photo.width}
                  height={photo.height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="flex items-center justify-between bg-[#faf9f6] pt-3 pb-1 text-xs">
                <span className="font-medium text-neutral-800">
                  {photo.title}
                </span>
                <span className="uppercase tracking-[0.16em] text-neutral-400">
                  {photo.category}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Brief About Section with Inline Photos */}
      <section
        id="about"
        className="border-y border-neutral-200/80 bg-white py-28 sm:py-36"
      >
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-6">
              <p className="text-[11px] uppercase tracking-[0.28em] text-neutral-400">
                About
              </p>
              <h2 className="font-serif text-3xl font-light leading-snug text-neutral-900 sm:text-4xl">
                Storytelling through stillness, texture, and{" "}
                <span className="italic">natural light</span>.
              </h2>
              <div className="space-y-5 text-sm leading-loose text-neutral-600 sm:text-base">
                <p>
                  I&apos;m Alex Mercer, a California-based freelance
                  photographer working across editorial campaigns, intimate
                  portraits, and destination weddings. My approach is slow and
                  observational—focusing on fleeting gestures and quiet
                  atmospheres.
                </p>
                <p>
                  Shooting on both medium-format film and digital, I collaborate
                  with independent publications, fashion houses, and couples who
                  value timeless, understated imagery.
                </p>
              </div>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="text-xs uppercase tracking-[0.2em] text-neutral-900 underline underline-offset-8 transition-colors hover:text-neutral-500"
                >
                  Read full bio
                </Link>
              </div>
            </div>

            {/* Inline Editorial Photos */}
            <div className="grid grid-cols-12 items-end gap-5 lg:col-span-6">
              <div className="col-span-7 overflow-hidden bg-neutral-100">
                <Image
                  src="https://picsum.photos/seed/about-inline-1/700/920"
                  alt="Alex Mercer working on location"
                  width={700}
                  height={920}
                  sizes="(max-width: 1024px) 60vw, 30vw"
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="col-span-5 space-y-5 pb-8">
                <div className="overflow-hidden bg-neutral-100">
                  <Image
                    src="https://picsum.photos/seed/about-inline-2/500/620"
                    alt="Medium format camera detail"
                    width={500}
                    height={620}
                    sizes="(max-width: 1024px) 40vw, 20vw"
                    className="h-auto w-full object-cover"
                  />
                </div>
                <p className="text-[11px] leading-relaxed tracking-wide text-neutral-400">
                  Based in Los Angeles &amp; available worldwide for commissions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="mx-auto max-w-3xl px-6 py-28 sm:px-10 sm:py-36"
      >
        <div className="mb-14 text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-neutral-400">
            Inquiries
          </p>
          <h2 className="mt-3 font-serif text-3xl font-light text-neutral-900 sm:text-4xl">
            Let&apos;s work together
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-neutral-500">
            Available for editorial commissions, portrait sessions, and weddings
            worldwide. Share a few details below.
          </p>
        </div>

        <ContactForm />
      </section>
    </div>
  );
}
