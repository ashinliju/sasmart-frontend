import Link from "next/link";

export default function DigitalMarketingPage() {
  const sections = [
    {
      title: "What it can cover",
      text: "Social media, paid ads, SEO, content, email and website improvements. The mix depends on how your customers decide.",
    },
    {
      title: "Our method",
      text: "Understand the business and audience, review your current presence, spot openings and draw up a workable plan. Delivery and reporting follow the agreed scope.",
    },
    {
      title: "Best for",
      text: "Businesses starting online, seeking consistency, promoting services or managing several channels.",
    },
    {
      title: "What we need from you",
      text: "Business and service details, target areas, customer insights, brand files, account access and timely approvals.",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <section className="relative overflow-hidden bg-[#122d4d] px-6 py-20 text-white md:py-28">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-32 h-80 w-80 rounded-full border-[40px] border-white/5"
        />

        <div className="relative mx-auto max-w-5xl">
          <p
            data-aos="fade-up"
            className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-300"
          >
            Digital Marketing
          </p>

          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            className="mt-4 max-w-4xl text-4xl font-bold leading-tight md:text-6xl"
          >
            A Joined-Up Plan for Your Online Presence
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="mt-6 max-w-3xl text-lg leading-8 text-slate-200 md:text-xl"
          >
            Digital marketing links you with customers across online channels.
            We plan and coordinate it around your goals, audience, market and
            resources.
          </p>

          <div
            aria-hidden="true"
            className="mt-8 h-1 w-20 rounded-full bg-orange-500"
          />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-14 md:py-20">
        <div className="grid gap-5 md:grid-cols-2">
          {sections.map((section, index) => (
            <article
              key={section.title}
              data-aos="fade-up"
              data-aos-delay={index * 75}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-orange-400 hover:shadow-xl md:p-8"
            >
              <div className="mb-4 h-1 w-12 rounded-full bg-orange-500 transition-all duration-300 group-hover:w-20" />

              <h2 className="text-xl font-bold text-[#122d4d] md:text-2xl">
                {section.title}
              </h2>

              <p className="mt-3 leading-7 text-slate-600">{section.text}</p>
            </article>
          ))}
        </div>

        <div
          data-aos="fade-up"
          className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#122d4d] p-6 text-white md:flex-row md:items-center md:p-8"
        >
          <div>
            <h2 className="text-2xl font-bold">Ready to discuss your needs?</h2>
            <p className="mt-2 text-slate-200">
              Get in touch to enquire about this service.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-orange-600 px-7 py-3 font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-orange-700 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#122d4d]"
          >
            Enquire About This Service
            <span aria-hidden="true" className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}