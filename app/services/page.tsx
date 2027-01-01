import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  BarChart3,
  Brush,
  Search,
  Settings2,
  Share2,
} from "lucide-react";

const serviceGroups = [
  {
    title: "Strategy and social",
    description:
      "Market and competitor study, SWOT analysis, marketing plans, themes, content calendars, social media management and optimisation.",
    icon: Share2,
    services: [
      { label: "Digital Marketing", href: "/services/digital-marketing" },
      { label: "Social Media Marketing", href: "/services/social-media-marketing" },
      { label: "Social Media Optimisation", href: "/services/social-media-optimisation" },
    ],
  },
  {
    title: "Paid advertising",
    description:
      "Campaigns on Meta platforms, Google and YouTube, with goals and budgets fixed before launch.",
    icon: BarChart3,
    services: [
      { label: "Paid Media Marketing", href: "/services/paid-media" },
      { label: "Meta Ads Management", href: "/services/meta-ads" },
      { label: "Google Ads Management", href: "/services/google-ads" },
      { label: "YouTube Advertising", href: "/services/youtube-ads" },
    ],
  },
  {
    title: "Search visibility",
    description: "SEO, keyword-based improvements and local search support.",
    icon: Search,
    services: [
      { label: "Search Engine Optimisation", href: "/services/seo" },
      { label: "Local SEO", href: "/services/local-seo" },
    ],
  },
  {
    title: "Content and creative",
    description:
      "Monthly creative plans, posters, reels, scripts, model and video shoots, AI videos and voiceovers, as agreed.",
    icon: Brush,
    services: [
      { label: "Content Marketing", href: "/services/content-marketing" },
      { label: "Creative Design", href: "/services/creative-design" },
      { label: "Video Production", href: "/services/video-production" },
    ],
  },
  {
    title: "Web and systems",
    description:
      "Website design and development, CRM setup and marketing automation.",
    icon: Settings2,
    services: [
      { label: "Website Design and Development", href: "/services/website-development" },
      { label: "CRM Implementation", href: "/services/crm" },
      { label: "Marketing Automation", href: "/services/marketing-automation" },
    ],
  },
  {
    title: "Business support",
    description:
      "Email marketing and BPO, with sales and marketing consultation available when useful.",
    icon: Settings2,
    services: [
      { label: "Email Marketing", href: "/services/email-marketing" },
      { label: "BPO Services", href: "/services/bpo" },
      { label: "Sales and Marketing Consultation", href: "/growth-solutions/consultation" },
    ],
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-white text-slate-800">
      <section className="bg-[#122d4d] px-6 pb-20 pt-36 text-white sm:pt-40">
        <div className="mx-auto max-w-7xl">
          <p
            data-aos="fade-up"
            className="text-sm font-bold uppercase tracking-[0.2em] text-orange-300"
          >
            Services
          </p>

          <h1
            data-aos="fade-up"
            data-aos-delay="80"
            className="mt-4 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl"
          >
            One Team for Your Marketing and Digital Needs
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="150"
            className="mt-6 max-w-3xl text-base leading-8 text-slate-200 sm:text-lg"
          >
            From the first plan to campaign tuning, creative work and websites,
            our services help you organise and strengthen everything you do
            online.
          </p>

          <Link
            href="#service-list"
            data-aos="fade-up"
            data-aos-delay="220"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-orange-600 px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:shadow-lg"
          >
            Find the Right Service
            <ArrowDown size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section
        id="service-list"
        className="scroll-mt-28 bg-[#f4f7fb] px-6 py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl" data-aos="fade-up">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
              Explore our services
            </p>
            <h2 className="mt-4 text-3xl font-bold text-[#122d4d] sm:text-4xl">
              Choose one service or bring several together
            </h2>
            <p className="mt-5 leading-8 text-slate-600">
              Take a full monthly programme or one specialist service. We
              define deliverables after discussing your goal, setup and
              resources.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {serviceGroups.map((group, index) => {
              const Icon = group.icon;

              return (
                <article
                  key={group.title}
                  data-aos="fade-up"
                  data-aos-delay={(index % 3) * 80}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-400 hover:shadow-xl sm:p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-600 transition-colors group-hover:bg-orange-100">
                    <Icon size={22} aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 text-xl font-semibold text-[#122d4d]">
                    {group.title}
                  </h3>
                  <p className="mt-3 min-h-20 leading-7 text-slate-600">
                    {group.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-200 pt-5">
                    {group.services.map((service) => (
                      <li key={service.href}>
                        <Link
                          href={service.href}
                          className="group/link inline-flex items-center gap-2 text-sm text-slate-700 transition-colors hover:text-orange-600"
                        >
                          {service.label}
                          <ArrowUpRight
                            size={15}
                            aria-hidden="true"
                            className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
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