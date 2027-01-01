import Link from "next/link";

const sections = [
  {
    title: "Current picture",
    text: "Offer, audience, lead sources, enquiry handling, follow-up and sales stages.",
  },
  {
    title: "Weak spots",
    text: "Unclear messages, missed enquiries, slow replies, poor screening or mismatched ad and sales talk.",
  },
  {
    title: "Action plan",
    text: "Priority changes to messaging, forms, ownership, follow-up and reporting.",
  },
  {
    title: "Next steps",
    text: "Agreed owners, dates and measures to review.",
  },
];

export default function ConsultationPage() {
  return (
    <main className="min-h-screen bg-[#142d50] text-white">
      <section className="bg-[#0e2342] px-6 pb-16 pt-36 text-white sm:pt-40 md:pb-20">
        <div className="mx-auto max-w-7xl">
          <p
            data-aos="fade-up"
            className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300"
          >
            Growth Solutions / Consultation
          </p>

          <h1
            data-aos="fade-up"
            data-aos-delay="80"
            className="mt-4 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl"
          >
            Get Marketing and Sales Pulling Together
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="150"
            className="mt-6 max-w-3xl text-base leading-8 text-slate-200 sm:text-lg"
          >
            Marketing creates openings; your sales process turns them into
            customers. We review how the two connect.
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

          <div
            data-aos="fade-up"
            className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#0e2342] p-6 text-white md:flex-row md:items-center md:p-8"
          >
            <div>
              <h2 className="text-2xl font-bold">
                Want to review your marketing and sales process?
              </h2>
              <p className="mt-2 text-slate-200">
                Talk with our team about your current process and next steps.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center justify-center rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0e2342]"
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