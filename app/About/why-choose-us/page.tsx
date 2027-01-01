const reasons = [
  {
    title: "Fitted to your need",
    text: "We understand the requirement first, then select services that match the goal and budget.",
  },
  {
    title: "Plan and action connected",
    text: "Strategy, content and campaigns follow the same direction.",
  },
  {
    title: "Skills under one roof",
    text: "Marketing, websites, creative production, CRM and automation can be combined where useful.",
  },
  {
    title: "Flexible levels of support",
    text: "Monthly packages and add-ons let you decide how much help you need.",
  },
  {
    title: "One point of contact",
    text: "A dedicated contact keeps communication and coordination simple.",
  },
  {
    title: "Visible performance",
    text: "Reports show activity and available indicators, so decisions rest on information. Business outcomes depend on several factors.",
  },
];

export default function WhyChooseUsPage() {
  return (
    <main className="min-h-screen bg-[#142f4f] px-6 pb-20 pt-32 text-white">
      <div className="mx-auto max-w-7xl">
        <header data-aos="fade-up">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-300">
            About Us
          </p>

          <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
            A Partner That Looks at the Whole Picture
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            The partner you choose shapes how your business plans and
            communicates. We bring related skills together so you do not have to
            manage them separately.
          </p>
        </header>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <article
              key={reason.title}
              data-aos="fade-up"
              data-aos-delay={index * 75}
              className="group rounded-2xl border border-white/10 bg-white/[0.06] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-300/50 hover:bg-white/10 hover:shadow-xl sm:p-8"
            >
              <div className="mb-5 h-1 w-12 rounded-full bg-orange-400 transition-all duration-300 group-hover:w-20" />

              <h2 className="text-xl font-semibold text-white">
                {reason.title}
              </h2>

              <p className="mt-3 leading-7 text-slate-300">{reason.text}</p>
            </article>
          ))}
        </div>

        <a
          href="/contact"
          className="mt-10 inline-flex rounded-xl bg-orange-600 px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#142f4f]"
        >
          Talk to Our Team
        </a>
      </div>
    </main>
  );
}