import Link from "next/link";

const sections = [
  {
    title: "Objectives",
    text: "Awareness, traffic, engagement or leads, matched to the action you want.",
  },
  {
    title: "Audience",
    text: "Sensible locations and audience signals, within platform policy.",
  },
  {
    title: "Creative",
    text: "Ad copy and variations that explain the offer and give a clear next step.",
  },
  {
    title: "Optimisation",
    text: "We watch delivery, spend, clicks and tracked leads, then adjust creative, audience and settings.",
  },
  {
    title: "Before launch",
    text: "Please provide accurate service and offer details, a contact process, approved creatives and ad account access.",
  },
];

export default function MetaAdsPage() {
  return (
    <main className="min-h-screen bg-[#0b1b36] text-white">
      <section className="bg-[#0e2342] px-6 py-16 text-white md:py-20">
        <div className="mx-auto max-w-5xl">
          <p
            data-aos="fade-up"
            className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300"
          >
            Meta Ads
          </p>

          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            className="mt-4 max-w-4xl text-4xl font-bold leading-tight md:text-5xl"
          >
            Reach People on Facebook and Instagram
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="mt-5 max-w-3xl text-lg leading-8 text-slate-200"
          >
            Meta advertising can introduce your services, raise awareness, send
            traffic and bring enquiries.
          </p>

          <div className="mt-7 h-1 w-20 rounded-full bg-cyan-400" />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-12 md:py-16">
        <div className="grid gap-5 md:grid-cols-2">
          {sections.map((section, index) => (
            <article
              key={section.title}
              data-aos="fade-up"
              data-aos-delay={index * 75}
              className="group rounded-2xl border border-cyan-200/10 bg-[#142d50] p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-cyan-300 hover:shadow-xl md:p-7"
            >
              <div className="mb-4 h-1 w-12 rounded-full bg-cyan-400 transition-all duration-300 group-hover:w-20" />
              <h2 className="text-xl font-bold text-white">
                {section.title}
              </h2>
              <p className="mt-2 leading-7 text-slate-300">{section.text}</p>
            </article>
          ))}
        </div>

        <div
          data-aos="fade-up"
          className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#0e2342] p-6 text-white md:flex-row md:items-center md:p-8"
        >
          <div>
            <h2 className="text-2xl font-bold">
              Want to talk about this service?
            </h2>
            <p className="mt-2 text-slate-200">
              Get in touch with our team to discuss your requirements.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0e2342]"
          >
            Enquire About This Service
            <span aria-hidden="true" className="ml-2">
              →
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}