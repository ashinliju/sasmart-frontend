export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen bg-[#142f4f] px-6 pb-20 pt-32 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-300">
          About Us
        </p>

        <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
          Real Challenges, Our Approach, What We Learned
        </h1>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
          Each case study walks through how a marketing or business problem was
          tackled, using real projects and checked information.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <section className="group rounded-2xl border border-white/10 bg-white/[0.06] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-300/50 hover:bg-white/10 hover:shadow-xl">
            <div className="mb-5 h-1 w-12 rounded-full bg-orange-400 transition-all duration-300 group-hover:w-20" />
            <h2 className="text-xl font-semibold">Structure</h2>
            <p className="mt-3 leading-7 text-slate-300">
              Client and industry, background, challenge, goals, strategy,
              execution, deliverables, verified results, lessons and next steps.
            </p>
          </section>

          <section className="group rounded-2xl border border-white/10 bg-white/[0.06] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-300/50 hover:bg-white/10 hover:shadow-xl">
            <div className="mb-5 h-1 w-12 rounded-full bg-orange-400 transition-all duration-300 group-hover:w-20" />
            <h2 className="text-xl font-semibold">Evidence</h2>
            <p className="mt-3 leading-7 text-slate-300">
              Figures come from ad platforms, analytics or client records, with
              the period stated and each metric explained.
            </p>
          </section>

          <section className="group rounded-2xl border border-white/10 bg-white/[0.06] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-300/50 hover:bg-white/10 hover:shadow-xl">
            <div className="mb-5 h-1 w-12 rounded-full bg-orange-400 transition-all duration-300 group-hover:w-20" />
            <h2 className="text-xl font-semibold">
              When numbers are not available
            </h2>
            <p className="mt-3 leading-7 text-slate-300">
              We describe confirmed deliverables, process improvements or
              feedback the client has approved.
            </p>
          </section>
        </div>

        <a
          href="/contact"
          className="mt-10 inline-flex rounded-xl bg-orange-600 px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#142f4f]"
        >
          Discuss a Similar Challenge
        </a>
      </div>
    </main>
  );
}