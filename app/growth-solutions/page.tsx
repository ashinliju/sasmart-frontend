import Link from "next/link";

const sections = [
  {
    title: "Lead generation",
    text: "Campaigns and landing pages that invite suitable enquiries, with follow-up planned in advance.",
  },
  {
    title: "Brand awareness",
    text: "Familiarity built through consistent communication and paid reach.",
  },
  {
    title: "Local growth",
    text: "Better discovery through business information, local SEO and area-based ads.",
  },
  {
    title: "Monthly packages",
    text: "Starter (4 creatives), Growth (12) and Premium (36). Ad spend is separate unless agreed otherwise.",
  },
  {
    title: "Consultation",
    text: "A review of your sales and marketing process, priced to the requirement.",
  },
  {
    title: "Realistic expectations",
    text: "Demand, competition, offer, budget, creative, website experience and response speed all affect results. We do not guarantee sales figures.",
  },
];

export default function GrowthSolutionsPage() {
  return (
    <main className="min-h-screen bg-[#142d50] text-white">
      <section className="bg-[#0e2342] px-6 pb-16 pt-36 text-white sm:pt-40 md:pb-20">
        <div className="mx-auto max-w-7xl">
          <p
            data-aos="fade-up"
            className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300"
          >
            Growth Solutions
          </p>

          <h1
            data-aos="fade-up"
            data-aos-delay="80"
            className="mt-4 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl"
          >
            Give Your Marketing a Destination
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="150"
            className="mt-6 max-w-3xl text-base leading-8 text-slate-200 sm:text-lg"
          >
            Posting and occasional ads are not enough. Growth needs a defined
            goal, the right channels, steady delivery and regular review.
          </p>
        </div>
      </section>

      <section className="bg-[#0b1b36] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 md:grid-cols-2">
            {sections.map((section, index) => (
              <article
                key={section.title}
                data-aos="fade-up"
                data-aos-delay={index * 75}
                className="group rounded-2xl border border-cyan-200/10 bg-[#142d50] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-xl sm:p-8"
              >
                <div className="mb-5 h-1 w-12 rounded-full bg-cyan-400 transition-all duration-300 group-hover:w-20" />
                <h2 className="text-xl font-semibold text-white">
                  {section.title}
                </h2>
                <p className="mt-3 leading-7 text-slate-300">{section.text}</p>
              </article>
            ))}
          </div>

          <Link
            data-aos="fade-up"
            href="/growth-solutions/consultation"
            className="mt-8 inline-flex min-w-80 items-center justify-center rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-lg"
          >
            Choose Your Growth Path
          </Link>
        </div>
      </section>
    </main>
  );
}