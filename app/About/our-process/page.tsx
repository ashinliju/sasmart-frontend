import {
  MessageCircle,
  ChartNoAxesColumnIncreasing,
  Lightbulb,
  CalendarCheck,
  Rocket,
  TrendingUp,
} from "lucide-react";

const steps = [
  {
    title: "Understand",
    text: "We learn about your business, goals, services, customers and marketing needs.",
    icon: MessageCircle,
  },
  {
    title: "Assess",
    text: "We look at your current online presence, market position, competitors and available resources.",
    icon: ChartNoAxesColumnIncreasing,
  },
  {
    title: "Recommend",
    text: "We suggest the services and scope that suit what we found.",
    icon: Lightbulb,
  },
  {
    title: "Plan",
    text: "We set out themes, campaigns, deliverables and timelines.",
    icon: CalendarCheck,
  },
  {
    title: "Deliver",
    text: "We produce, coordinate and publish approved content and campaigns within the agreed scope.",
    icon: Rocket,
  },
  {
    title: "Review and improve",
    text: "We track performance, discuss the findings and adjust where there is room to do better.",
    icon: TrendingUp,
  },
];

export default function OurProcessPage() {
return (
  <main className="min-h-screen bg-[#142f4f] px-6 pb-20 pt-32 text-white">
    <div className="mx-auto max-w-7xl">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-300">
        About Us
      </p>

      <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
        Six Steps from First Meeting to Better Results
      </h1>

      <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
        Strong work starts with understanding. Our process links discovery,
        planning, delivery and review so that nothing is done without a reason.
      </p>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <article
              key={step.title}
              data-aos="fade-up"
              data-aos-delay={index * 80}
              className="group rounded-2xl border border-white/10 bg-white/[0.06] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-orange-300/50 hover:bg-white/10 hover:shadow-xl"
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-orange-300 transition duration-300 group-hover:border-orange-300/40 group-hover:bg-orange-300/10">
                <Icon size={22} aria-hidden="true" />
              </div>

              <p className="mb-2 text-xs font-semibold tracking-widest text-orange-300">
                STEP {String(index + 1).padStart(2, "0")}
              </p>

              <h2 className="text-lg font-semibold text-white">{step.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">{step.text}</p>
            </article>
          );
        })}
      </div>
    </div>
  </main>
);
}