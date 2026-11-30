import Link from "next/link";

export default function SecugerAboutPage() {
  return (
    <div>
      {/* Page Banner */}
      <section className="bg-[#162783] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#209cee]">
            ABOUT SECUGER
          </p>
          <h1 className="mt-3 text-4xl font-light sm:text-5xl">
            About <span className="font-extrabold">Our Company</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            We design, install, and monitor smart home security systems that keep
            families safe around the clock.
          </p>
        </div>
      </section>

      {/* Core Overview */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {[
            {
              title: "24/7 Monitoring",
              desc: "Always-on professional monitoring with instant mobile alerts and rapid emergency dispatch.",
            },
            {
              title: "Smart Integration",
              desc: "Seamlessly connect CCTV cameras, smart locks, lighting, and door sensors in one app.",
            },
            {
              title: "Certified Experts",
              desc: "Licensed technicians with years of residential and commercial security experience.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-neutral-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#209cee] hover:shadow-md"
            >
              <h2 className="text-xl font-bold text-[#162783]">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/secuger/contact"
            className="inline-flex items-center justify-center rounded-full border border-[#209cee] bg-[#209cee] px-9 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white transition-transform duration-300 hover:scale-90"
          >
            CONTACT US
          </Link>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="bg-[#f4f7fc] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#209cee]">
              OUR TEAM
            </p>
            <h2 className="mt-3 text-3xl font-light text-[#162783] sm:text-4xl">
              Meet the <span className="font-extrabold">Specialists</span>
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              { initials: "JM", name: "James Mitchell", role: "Security Director" },
              { initials: "SL", name: "Sarah Lee", role: "Installation Lead" },
              { initials: "DK", name: "Daniel Kim", role: "24/7 Monitoring Head" },
            ].map((member) => (
              <div
                key={member.name}
                className="rounded-lg border border-neutral-200 bg-white p-8 text-center shadow-sm"
              >
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#162783] text-xl font-extrabold text-white">
                  {member.initials}
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#162783]">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm text-neutral-500">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
