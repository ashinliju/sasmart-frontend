import Link from "next/link";

const sections = [
  {
    title: "Search campaigns",
    text: "Keywords built around your priority services and places.",
  },
  {
    title: "Structure",
    text: "Well-ordered campaigns, ad groups, keywords, ads and landing pages.",
  },
  {
    title: "Budget and bids",
    text: "Set by goal, competition and how ready your tracking is.",
  },
  {
    title: "Measurement",
    text: "Impressions, clicks, search terms, conversions and costs, where tracking works correctly.",
  },
  {
    title: "Landing pages",
    text: "The page must deliver what the ad promised and make contact easy.",
  },
];

export default function GoogleAdsPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <section className="bg-[#122d4d] px-6 py-16 text-white md:py-20">
        <div className="mx-auto max-w-5xl">
          <p
            data-aos="fade-up"
            className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-300"
          >
            Google Ads
          </p>

          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            className="mt-4 max-w-4xl text-4xl font-bold leading-tight md:text-5xl"
          >
            Be There When Customers Search
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="mt-5 max-w-3xl text-lg leading-8 text-slate-200"
          >
            Google Ads can show your business to people actively looking for
            what you sell, on search and other Google placements.
          </p>

          <div className="mt-7 h-1 w-20 rounded-full bg-orange-500" />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-12 md:py-16">
        <div className="grid gap-5 md:grid-cols-2">
          {sections.map((section, index) => (
            <article
              key={section.title}
              data-aos="fade-up"
              data-aos-delay={index * 75}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-orange-400 hover:shadow-xl md:p-7"
            >
              <div className="mb-4 h-1 w-12 rounded-full bg-orange-500 transition-all duration-300 group-hover:w-20" />
              <h2 className="text-xl font-bold text-[#122d4d]">
                {section.title}
              </h2>
              <p className="mt-2 leading-7 text-slate-600">{section.text}</p>
            </article>
          ))}
        </div>

        <div
          data-aos="fade-up"
          className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#122d4d] p-6 text-white md:flex-row md:items-center md:p-8"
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
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-orange-600 px-7 py-3 font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-orange-700 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#122d4d]"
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