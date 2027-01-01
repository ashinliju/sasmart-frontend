import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";

const serviceLinks = [
  { label: "Digital Marketing", href: "/services/digital-marketing" },
  { label: "Social Media Marketing", href: "/services/social-media-marketing" },
  { label: "Social Media Optimisation", href: "/services/social-media-optimisation" },
  { label: "Paid Media", href: "/services/paid-media" },
  { label: "SEO and Local SEO", href: "/services/seo" },
  { label: "Content Marketing", href: "/services/content-marketing" },
  { label: "Creative Design", href: "/services/creative-design" },
  { label: "Video Production", href: "/services/video-production" },
  { label: "Website Development", href: "/services/website-development" },
  { label: "CRM and Automation", href: "/services/crm" },
  { label: "BPO", href: "/services/bpo" },
];

const homeSections = [
  {
    number: "01",
    title: "We start with your business",
    text: "Before suggesting any channel, we learn what you sell, who buys it, what your market looks like and what matters most to you now. The plan follows from those answers, whether the aim is recognition or enquiries.",
  },
  {
    number: "02",
    title: "Sectors we plan for",
    text: "Healthcare, automotive, real estate and construction, education, retail and e-commerce, B2B and professional services, hospitality, and local or multi-branch businesses. Channels and content change with each sector's buying journey.",
  },
  {
    number: "03",
    title: "How an engagement runs",
    text: "Learn your goals, study the market and your online presence, propose a direction, plan the work, carry out what you approve, then review results and refine.",
  },
  {
    number: "04",
    title: "Why work with us",
    text: "Planning tied to business goals, creative and digital delivery in one place, flexible scope, website and automation skills, steady coordination and performance reports.",
  },
];

const processSteps = [
  ["01", "Learn", "Understand your goals and business."],
  ["02", "Plan", "Study your market and propose a direction."],
  ["03", "Deliver", "Plan the work and carry out what you approve."],
  ["04", "Review", "Review results and refine the work."],
];

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-[#0b1b36] text-white">
      {/* Hero */}
      <section
        id="home"
        className="relative flex min-h-[680px] items-center overflow-hidden bg-[#0b1b36] md:min-h-[760px]"
      >
        <Image
          src="/images/orbit.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b1b36] via-[#10294c]/90 to-[#0b1b36]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1b36]/80 via-transparent to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 lg:px-8">
          <div
            data-aos="fade-up"
            className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-200 backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            SASmart Solution
          </div>

          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            className="mt-7 max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-7xl"
          >
            Marketing Built Around the Way{" "}
            <span className="text-cyan-300">Your Business Grows</span>
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg"
          >
            SASmart Solution helps businesses show up well online. We combine
            planning, advertising and creative work so that you reach suitable
            customers and know what each activity is meant to achieve.
          </p>

          <div
            data-aos="fade-up"
            data-aos-delay="300"
            className="mt-9 flex flex-wrap gap-4"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-[#07172d] shadow-lg shadow-cyan-950/30 transition duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl"
            >
              Discuss Your Marketing Goals
              <ArrowUpRight
                size={18}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 font-semibold text-white backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-cyan-300/70 hover:bg-blue-700/10"
            >
              Explore Services
              <ArrowDown size={17} aria-hidden="true" />
            </Link>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="400"
            className="mt-14 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-300"
          >
            <span className="flex items-center gap-2">
              <Check size={16} className="text-cyan-300" />
              Strategy-led planning
            </span>
            <span className="flex items-center gap-2">
              <Check size={16} className="text-cyan-300" />
              Creative and digital delivery
            </span>
            <span className="flex items-center gap-2">
              <Check size={16} className="text-cyan-300" />
              Clear performance reviews
            </span>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-[#0e2342] px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div data-aos="fade-up">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">
              A thoughtful starting point
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-white md:text-5xl">
              Start with what your{" "}
              <span className="text-cyan-300">business needs.</span>
            </h2>
            <p className="mt-5 leading-7 text-slate-300">
              We learn about your business before recommending the channels and
              work that fit your goals.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {homeSections.map((section, index) => (
              <article
                key={section.number}
                data-aos="fade-up"
                data-aos-delay={index * 75}
                className="group rounded-2xl border border-cyan-200/10 bg-[#142d50] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-[#18365d] hover:shadow-xl"
              >
                <span className="text-sm font-bold text-cyan-300">
                  {section.number}
                </span>
                <h3 className="mt-3 text-lg font-bold text-white">
                  {section.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {section.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-[#0b1b36] px-6 py-20 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div
            data-aos="fade-up"
            className="flex flex-col justify-between gap-5 md:flex-row md:items-end"
          >
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">
                Services that work together
              </p>
              <h2 className="mt-4 max-w-2xl text-3xl font-bold text-white md:text-5xl">
                The right support for each part of your{" "}
                <span className="text-cyan-300">growth.</span>
              </h2>
            </div>
            <Link
              href="/services"
              className="group inline-flex w-fit items-center gap-2 font-semibold text-cyan-200 transition hover:text-cyan-300"
            >
              View all services
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          <p data-aos="fade-up" className="mt-5 max-w-3xl leading-7 text-slate-300">
            Choose one service or join several into a single programme:
            marketing strategy; social media marketing and optimisation; Meta,
            Google and YouTube ads; SEO and local SEO; content, design, video
            and voiceover; websites; email; CRM and automation; BPO; and sales
            and marketing consultation.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {serviceLinks.map((service, index) => (
              <Link
                key={service.href}
                href={service.href}
                data-aos="fade-up"
                data-aos-delay={(index % 3) * 75}
                className="group flex items-center justify-between rounded-xl border border-cyan-200/10 bg-[#142d50] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-[#18365d] hover:shadow-lg"
              >
                <span className="font-semibold text-white transition-colors group-hover:text-cyan-300">
                  {service.label}
                </span>
                <ArrowUpRight
                  size={18}
                  className="text-slate-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement process */}
      <section className="bg-[#10294c] px-6 py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl">
          <div data-aos="fade-up" className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">
              How an engagement runs
            </p>
            <h2 className="mt-4 text-3xl font-bold md:text-5xl">
              A clear plan, steady delivery,{" "}
              <span className="text-cyan-300">regular review.</span>
            </h2>
            <p className="mt-5 leading-7 text-slate-300">
              Learn your goals, study the market and your online presence,
              propose a direction, plan the work, carry out what you approve,
              then review results and refine.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-4">
            {processSteps.map(([number, title, text], index) => (
              <article
                key={number}
                data-aos="fade-up"
                data-aos-delay={index * 75}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-white/10"
              >
                <span className="text-sm font-bold text-cyan-300">{number}</span>
                <h3 className="mt-4 text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact call to action */}
      <section className="relative overflow-hidden bg-[#0e2342] px-6 py-20 md:py-24">
        <div
          aria-hidden="true"
          className="absolute -right-20 -top-24 h-72 w-72 rounded-full border-[36px] border-cyan-300/5"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl"
        />

        <div
          data-aos="fade-up"
          className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 overflow-hidden rounded-3xl border border-cyan-200/10 bg-[#142d50] p-8 shadow-xl md:flex-row md:items-center md:p-12"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">
              Begin with a conversation
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight text-white md:text-4xl">
              Tell us where you want to{" "}
              <span className="text-cyan-300">grow.</span>
            </h2>

            <p className="mt-4 leading-7 text-slate-300">
              Share your target, what you have already tried and where you feel
              stuck. We will suggest a sensible first step.
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center gap-3 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-[#07172d] shadow-lg shadow-cyan-950/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#142d50]"
          >
            Discuss Your Marketing Goals
            <ArrowUpRight
              size={18}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </section>
    </main>
  );
}