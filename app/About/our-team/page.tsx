const teamAreas = [
  {
    title: "Leadership",
    text: "Meet the leadership guiding the company and its work.",
  },
  {
    title: "Strategy and marketing",
    text: "The people who handle research, planning, campaign direction and client coordination.",
  },
  {
    title: "Creative and production",
    text: "Designers, writers, editors, photographers and production partners.",
  },
  {
    title: "Working with clients",
    text: "How enquiries, approvals, updates and reports are handled.",
  },
  {
    title: "Careers",
    text: "For current openings and job enquiries, contact our team.",
  },
];

export default function OurTeamPage() {
  return (
    <main className="min-h-screen bg-[#142f4f] px-6 pb-20 pt-32 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-300">
          About Us
        </p>

        <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
          The People Behind Your Campaigns
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
          Good delivery relies on clear roles and teamwork. Meet the people who
          plan, create, manage and support our client work.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {teamAreas.map((area) => (
            <section
              key={area.title}
              className="group rounded-2xl border border-white/10 bg-white/[0.06] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-300/50 hover:bg-white/10 hover:shadow-xl sm:p-8"
            >
              <div className="mb-5 h-1 w-12 rounded-full bg-orange-400 transition-all duration-300 group-hover:w-20" />
              <h2 className="text-xl font-semibold text-white">{area.title}</h2>
              <p className="mt-3 leading-7 text-slate-300">{area.text}</p>
            </section>
          ))}
        </div>

        <a
          href="/contact"
          className="mt-10 inline-flex rounded-xl bg-orange-600 px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#142f4f]"
        >
          Contact Our Team
        </a>
      </div>
    </main>
  );
}