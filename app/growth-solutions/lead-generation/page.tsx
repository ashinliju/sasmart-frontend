import Link from "next/link";

const sections = [
  {
    title: "Define a good lead",
    text: "Agree on service interest, location, timing, need and reachability.",
  },
  {
    title: "Pick the route",
    text: "Platform lead forms, website forms, calls or messaging.",
  },
  {
    title: "Build",
    text: "Audience, area, creative, copy, offer and destination.",
  },
  {
    title: "Follow up",
    text: "Who responds, how soon, what to ask and which stages follow.",
  },
  {
    title: "Judge quality",
    text: "Look at relevance, contact rate, appointments and sales feedback, not only cost per lead.",
  },
];

export default function LeadGenerationPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <section className="bg-[#122d4d] px-6 pb-16 pt-36 text-white sm:pt-40 md:pb-20">
        <div className="mx-auto max-w-7xl">
          <p
            data-aos="fade-up"
            className="text-sm font-bold uppercase tracking-[0.2em] text-orange-300"
          >
            Growth Solutions / Lead Generation
          </p>

          <h1
            data-aos="fade-up"
            data-aos-delay="80"
            className="mt-4 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl"
          >
            Turn Interest Into Enquiries
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="150"
            className="mt-6 max-w-3xl text-base leading-8 text-slate-200 sm:text-lg"
          >
            A campaign works when audience, message, offer, capture method and
            follow-up line up.
          </p>
        </div>
      </section>

      <section className="bg-[#f4f7fb] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 md:grid-cols-2">
            {sections.map((section, index) => (
              <article
                key={section.title}
                data-aos="fade-up"
                data-aos-delay={index * 75}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-400 hover:shadow-xl sm:p-8"
              >
                <div className="mb-5 h-1 w-12 rounded-full bg-orange-500 transition-all duration-300 group-hover:w-20" />
                <h2 className="text-xl font-semibold text-[#122d4d]">
                  {section.title}
                </h2>
                <p className="mt-3 leading-7 text-slate-600">{section.text}</p>
              </article>
            ))}
          </div>

          <div
            data-aos="fade-up"
            className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#122d4d] p-6 text-white md:flex-row md:items-center md:p-8"
          >
            <div>
              <h2 className="text-2xl font-bold">
                Want to plan your lead generation?
              </h2>
              <p className="mt-2 text-slate-200">
                Talk with our team about your audience, offer and follow-up.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center justify-center rounded-lg bg-orange-600 px-7 py-3 font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-orange-700 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#122d4d]"
            >
              Talk to a Marketing Consultant
              <span aria-hidden="true" className="ml-2">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}