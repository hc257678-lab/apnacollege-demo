import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import SocialIcons from "@/components/SocialIcons";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Inquire about bookings, editorial commissions, weddings, or fine art prints.",
};

export default function ContactPage() {
  return (
    <div>
      {/* Editorial Header */}
      <section className="relative flex h-[40vh] min-h-[280px] w-full items-center justify-center overflow-hidden bg-neutral-950">
        <Image
          src="https://picsum.photos/seed/contact-page-hero/2000/900"
          alt="Contact Alex Mercer Photography"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/65" />

        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-white">
          <p className="text-[11px] uppercase tracking-[0.32em] text-white/75">
            Inquiries
          </p>
          <h1 className="mt-4 font-serif text-4xl font-light tracking-wide sm:text-6xl">
            Contact Us
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm font-light leading-relaxed text-white/80">
            Tell us about your upcoming campaign, portrait session, or
            celebration. We respond to all inquiries within 48 hours.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Left Column: Direct Details */}
          <div className="space-y-10 lg:col-span-5">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-neutral-400">
                Direct Contact
              </p>
              <h2 className="mt-3 font-serif text-3xl font-light text-neutral-900">
                Let&apos;s start a conversation
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600">
                Whether you have a full creative brief or just an initial date
                in mind, feel free to write directly or use the inquiry form.
              </p>
            </div>

            <div className="space-y-6 border-t border-neutral-200 pt-8 text-sm">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                  Email
                </p>
                <a
                  href="mailto:studio@alexmercer.com"
                  className="mt-1 inline-block text-neutral-900 underline underline-offset-4 hover:text-neutral-600"
                >
                  studio@alexmercer.com
                </a>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                  Phone
                </p>
                <a
                  href="tel:+13105550194"
                  className="mt-1 inline-block text-neutral-900 hover:text-neutral-600"
                >
                  +1 (310) 555-0194
                </a>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                  Studio Location
                </p>
                <p className="mt-1 text-neutral-700">
                  Arts District, Los Angeles, CA
                  <br />
                  Available for travel worldwide
                </p>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                  Hours &amp; Response
                </p>
                <p className="mt-1 text-neutral-700">
                  Monday – Friday, 9:00 AM – 6:00 PM PST
                  <br />
                  Typical reply within 24–48 hours
                </p>
              </div>

              <div className="pt-2">
                <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                  Follow
                </p>
                <SocialIcons className="mt-3" />
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="border border-neutral-200/80 bg-white p-8 sm:p-12 lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.28em] text-neutral-400">
              Send a Message
            </p>
            <h2 className="mt-2 mb-8 font-serif text-2xl font-light text-neutral-900">
              Project Inquiry Form
            </h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
