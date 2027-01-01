import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const industries = [
  {
    title: "Healthcare",
    text: "Patient information, local visibility and appointment enquiries.",
    href: "/industries/healthcare",
  },
  {
    title: "Automotive",
    text: "Vehicles, dealerships, workshops and related services.",
    href: "/industries/automotive",
  },
  {
    title: "Real estate and construction",
    text: "Projects, design skills and structured lead capture.",
    href: "/industries/real-estate-construction",
  },
  {
    title: "Education",
    text: "Courses, admissions and institutional strengths.",
    href: "/industries/education",
  },
  {
    title: "Retail and e-commerce",
    text: "Product discovery and promotions.",
    href: "/industries/retail-ecommerce",
  },
  {
    title: "B2B and professional",
    text: "Explaining expertise and earning enquiries.",
    href: "/industries/b2b-professional",
  },
  {
    title: "Hospitality",
    text: "Experiences, facilities and location.",
    href: "/industries/hospitality",
  },
  {
    title: "Local and multi-branch",
    text: "Consistent presence in every area served.",
    href: "/industries/local-multi-location",
  },
];

export default function IndustriesWeServePage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <section className="bg-[#122d4d] px-6 py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl">
          <p
            data-aos="fade-up"
            className="text-sm font-bold uppercase tracking-[0.2em] text-orange-300"
          >
            Industries We Serve
          </p>

          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            className="mt-4 max-w-4xl text-4xl font-bold leading-tight md:text-6xl"
          >
            Every Sector Buys Differently
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="mt-6 max-w-3xl text-lg leading-8 text-slate-200"
          >
            Trust, competition and decision time vary from one field to another.
            We shape marketing around your category, audience and offer.
          </p>

          <div className="mt-8 h-1 w-20 rounded-full bg-orange-500" />
        </div>
      </section>

      <section className="bg-[#f4f7fb] px-6 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div
            data-aos="fade-up"
            className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end"
          >
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
                Our industries
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[#122d4d] md:text-4xl">
                Explore how we support your sector
              </h2>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, index) => (
              <Link
                key={industry.href}
                href={industry.href}
                data-aos="fade-up"
                data-aos-delay={(index % 3) * 75}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-400 hover:shadow-xl"
              >
                <div className="mb-5 h-1 w-12 rounded-full bg-orange-500 transition-all duration-300 group-hover:w-20" />

                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-bold text-[#122d4d] transition-colors group-hover:text-orange-600">
                    {industry.title}
                  </h3>
                  <ArrowUpRight
                    size={20}
                    aria-hidden="true"
                    className="shrink-0 text-slate-400 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-orange-600"
                  />
                </div>

                <p className="mt-3 leading-7 text-slate-600">{industry.text}</p>

                <span className="mt-6 inline-block text-sm font-semibold text-[#122d4d] group-hover:text-orange-600">
                  Explore industry
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16 md:py-20">
        <div
          data-aos="fade-up"
          className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-3xl bg-[#122d4d] p-8 text-white md:flex-row md:items-center md:p-12"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-300">
              Start a conversation
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Let’s discuss your industry.
            </h2>
          </div>

          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center gap-3 rounded-xl bg-orange-600 px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:shadow-xl"
          >
            Discuss Your Industry
            <ArrowUpRight
              size={18}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </section>
    </main>
  );
}