import Link from "next/link";

const plans = [
  {
    name: "Starter",
    price: "₹10,000 / month",
    rows: [
      "Early market and competitor review\nBasic SWOT and marketing plan",
      "4 creatives",
      "Facebook and Instagram",
      "Monthly report",
    ],
  },
  {
    name: "Growth",
    price: "₹20,000 / month",
    rows: [
      "In-depth market and competitor study\nDetailed SWOT and strategic plan",
      "12 creatives: 10 posters, 2 reels",
      "Facebook, Instagram, LinkedIn, X",
      "Weekly and monthly reports",
    ],
  },
  {
    name: "Premium",
    price: "₹30,000 / month",
    rows: [
      "Full market and competitor study\nComprehensive SWOT and plan",
      "36 creatives: 30 posters, 6 reels\nVideo scripts, model shoot, video shoot",
      "Facebook, Instagram, LinkedIn, X",
      "Weekly and monthly reports",
    ],
  },
];

const rowLabels = ["Planning", "Creative", "Platforms", "Reporting"];

export default function MonthlyPlansPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <section className="bg-[#122d4d] px-6 pb-16 pt-36 text-white sm:pt-40 md:pb-20">
        <div className="mx-auto max-w-7xl">
          <p
            data-aos="fade-up"
            className="text-sm font-bold uppercase tracking-[0.2em] text-orange-300"
          >
            Growth Solutions / Monthly Plans
          </p>
          <h1
            data-aos="fade-up"
            data-aos-delay="80"
            className="mt-4 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl"
          >
            Three Monthly Plans, Clear Deliverables
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="150"
            className="mt-6 max-w-3xl text-base leading-8 text-slate-200 sm:text-lg"
          >
            Pick the level of planning, content and management that suits you
            today.
          </p>
        </div>
      </section>

      <section className="bg-[#f4f7fb] px-6 py-14 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div
            data-aos="fade-up"
            className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm"
          >
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead className="bg-[#122d4d] text-white">
                <tr>
                  {plans.map((plan) => (
                    <th key={plan.name} className="border-r border-white/15 p-4 align-top">
                      <span className="block text-base font-bold">{plan.name}</span>
                      <span className="mt-1 block font-semibold">{plan.price}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rowLabels.map((label, rowIndex) => (
                  <tr key={label} className="transition-colors hover:bg-orange-50/50">
                    {plans.map((plan) => (
                      <td
                        key={`${plan.name}-${label}`}
                        className="whitespace-pre-line border border-slate-200 p-3 align-top leading-6"
                      >
                        <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-orange-600 md:hidden">
                          {label}
                        </span>
                        {plan.rows[rowIndex]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p data-aos="fade-up" className="mt-1 leading-7 text-slate-700">
            All plans include a marketing theme, monthly content calendar, Meta
            Ads management and social media optimisation.
          </p>

          <section
            data-aos="fade-up"
            className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg sm:p-8"
          >
            <h2 className="text-xl font-bold text-[#122d4d]">Add-ons</h2>
            <p className="mt-3 leading-7 text-slate-700">
              Search Engine Marketing (GMB, Google Ads, YouTube) ₹10,000; SEO
              ₹2,000 per keyword; Email Marketing ₹5,000; GPT Ads ₹5,000; Model
              Shoot ₹5,000; Video Shoot ₹2,000; Voiceover ₹999 per minute; AI
              Videos ₹2,000 per video; CRM ₹2,000 per implementation; BPO
              ₹10,000; Website Development from ₹10,000; Automation and
              Consultation as per quotation.
            </p>
          </section>

          <section
            data-aos="fade-up"
            className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg sm:p-8"
          >
            <h2 className="text-xl font-bold text-[#122d4d]">Please note</h2>
            <p className="mt-3 leading-7 text-slate-700">
              Deliverables, billing period, taxes, ad spend, subscriptions,
              shoot logistics, revision limits and exclusions are confirmed in
              your proposal.
            </p>
          </section>

          <div
            data-aos="fade-up"
            className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#122d4d] p-6 text-white md:flex-row md:items-center md:p-8"
          >
            <div>
              <h2 className="text-2xl font-bold">
                Need help choosing a plan?
              </h2>
              <p className="mt-2 text-slate-200">
                Talk with our team about your goals and requirements.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center justify-center rounded-lg bg-orange-600 px-7 py-3 font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-orange-700 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#122d4d]"
            >
              Talk to a Marketing Consultant
              <span aria-hidden="true" className="ml-2">→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}