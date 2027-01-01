import Link from "next/link";

const sections = [
  {
    title: "Blog and insights",
    text: "Articles on planning, audiences, campaign structure, content and measurement.",
  },
  {
    title: "Guides",
    text: "Help for owners preparing briefs and campaigns or working with an agency.",
  },
  {
    title: "Meta Ads",
    text: "Objectives, audiences, creative testing, budgets and lead follow-up.",
  },
  {
    title: "SEO",
    text: "Keywords, on-page work, local search, structure and relevance.",
  },
  {
    title: "FAQ",
    text: "Quick answers about working with us.",
  },
  {
    title: "Note",
    text: "Platforms change often, so check the current position before acting on any article.",
  },
];

export default function FreeResourcesPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <section className="bg-[#122d4d] px-6 pb-16 pt-36 text-white sm:pt-40 md:pb-20">
        <div className="mx-auto max-w-7xl">
          <p
            data-aos="fade-up"
            className="text-sm font-bold uppercase tracking-[0.2em] text-orange-300"
          >
            Free Resources
          </p>

          <h1
            data-aos="fade-up"
            data-aos-delay="80"
            className="mt-4 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl"
          >
            Learn Before You Decide
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="150"
            className="mt-6 max-w-3xl text-base leading-8 text-slate-200 sm:text-lg"
          >
            Plain-language material on advertising, SEO, social media, content
            and growth, to help you understand and apply marketing ideas.
          </p>
        </div>
      </section>

      <section className="bg-[#f4f7fb] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {sections.map((section, index) => (
              <article
                key={section.title}
                data-aos="fade-up"
                data-aos-delay={(index % 3) * 75}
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

          <Link
            data-aos="fade-up"
            href="/resources"
            className="mt-8 inline-flex min-w-80 items-center justify-center rounded-xl bg-orange-600 px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:shadow-lg"
          >
            Explore Resources
          </Link>
        </div>
      </section>
    </main>
  );
}