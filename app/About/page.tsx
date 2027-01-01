import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const sections = [
  {
    title: "What we do",
    text: "Our work spans marketing planning, channel management, advertising, creative production and technology-based services. We turn a business need into activity that is organised and easy to follow.",
  },
  {
    title: "Our purpose",
    text: "To make professional marketing and related business services approachable and relevant for companies at any stage.",
  },
  {
    title: "Our view of marketing",
    text: "Good marketing links what a business wants with what its customers need. That calls for knowing the audience, picking the right channels, stating your value plainly and checking performance, not running scattered activities.",
  },
  {
    title: "How we engage",
    text: "You can take a monthly package, a single add-on or a defined project. We agree the scope around your needs, resources, timeline and objectives.",
  },
  {
    title: "Our commitment",
    text: "Professional support, practical ideas, open coordination and steady execution. Results also depend on your offer, market, budget, competition and sales follow-up.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-white text-slate-800">
      <section className="bg-[#122d4d] px-6 pb-20 pt-36 text-white sm:pt-40">
        <div className="mx-auto max-w-7xl">
          <p
            data-aos="fade-up"
            className="text-sm font-bold uppercase tracking-[0.2em] text-orange-300"
          >
            About SASmart Solution
          </p>

          <h1
            data-aos="fade-up"
            data-aos-delay="80"
            className="mt-4 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl"
          >
            Clear Thinking, Practical Marketing, Consistent Delivery
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="150"
            className="mt-6 max-w-3xl text-base leading-8 text-slate-200 sm:text-lg"
          >
            SASmart Solution PVT LTD is a digital marketing and business
            solutions company in Kattakada, Thiruvananthapuram, Kerala. We help
            businesses build a stronger online presence through coordinated
            marketing, creative communication and hands-on business support.
          </p>
        </div>
      </section>

      <section className="bg-[#f4f7fb] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div
            data-aos="fade-up"
            className="mb-12 max-w-3xl"
          >
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
              About our company
            </p>
            <h2 className="mt-4 text-3xl font-bold text-[#122d4d] sm:text-4xl">
              Practical support for your business goals
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {sections.map((section, index) => (
              <section
                key={section.title}
                data-aos="fade-up"
                data-aos-delay={(index % 2) * 80}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-400 hover:shadow-xl sm:p-8"
              >
                <div className="mb-5 h-1 w-12 rounded-full bg-orange-500 transition-all duration-300 group-hover:w-20" />
                <h3 className="text-xl font-semibold text-[#122d4d]">
                  {section.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">{section.text}</p>
              </section>
            ))}
          </div>

        </div>
      </section>
            <section className="bg-white px-6 py-20">
        <div
          data-aos="fade-up"
          className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 rounded-3xl bg-[#122d4d] p-8 text-white sm:p-10 lg:flex-row lg:items-center"
        >
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-300">
              Choosing your scope
            </p>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
              Let’s find the right starting point
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-slate-200">
              We’ll discuss your goal, setup and resources, then define a
              practical scope for the work.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-orange-600 px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:shadow-lg"
          >
            Talk to Our Team
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}