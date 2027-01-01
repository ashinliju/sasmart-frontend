"use client";

import { useState } from "react";
import Link from "next/link";

const questions = [
  {
    question: "What do you offer?",
    answer:
      "Digital and social media marketing, Meta, Google and YouTube ads, SEO, email, content, video, websites, CRM, automation, BPO and consultation.",
  },
  {
    question: "Are there monthly packages?",
    answer: "Yes: Starter ₹10,000, Growth ₹20,000 and Premium ₹30,000 per month.",
  },
  {
    question: "Is ad spend included?",
    answer:
      "It is not stated as included. Your proposal will confirm the budget and billing.",
  },
  {
    question: "Can I take just one service?",
    answer: "Add-ons are available; scope depends on your need.",
  },
  {
    question: "How soon will I see results?",
    answer:
      "It varies with service, competition, budget, offer and website. We do not fix a date.",
  },
  {
    question: "Do you guarantee leads or sales?",
    answer:
      "No. We plan and improve campaigns, but outcomes depend on many factors.",
  },
  {
    question: "What should I share first?",
    answer: "Business, services, audience, areas, goals, current activity and brand files.",
  },
  {
    question: "How do I begin?",
    answer: "Call, email or send the website form.",
  },
];

export default function FAQPage() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-white text-slate-800">
      <section className="bg-[#122d4d] px-6 pb-16 pt-36 text-white sm:pt-40 md:pb-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-300">
            Free Resources / FAQ
          </p>

          <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl">
            Straight Answers Before You Start
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-8 text-slate-200 sm:text-lg">
            Common questions about our services and way of working. Final scope
            is set in your proposal or agreement.
          </p>
        </div>
      </section>

<section className="bg-[#f4f7fb] px-6 py-16 md:py-20">
  <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-1 lg:grid-cols-2">
    {questions.map((item, index) => {
      const isOpen = openQuestion === index;
      const answerId = `faq-answer-${index}`;

      return (
        <article
          key={item.question}
          data-aos="fade-up"
          data-aos-delay={(index % 4) * 60}
          className="h-fit overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:border-orange-300 hover:shadow-md"
        >
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={answerId}
            onClick={() => setOpenQuestion(isOpen ? null : index)}
            className="flex min-h-24 w-full items-center justify-between gap-4 p-5 text-left"
          >
            <span className="font-semibold text-[#122d4d]">
              {item.question}
            </span>

            <span
              aria-hidden="true"
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-50 text-xl font-medium text-orange-600 transition-transform duration-300 ${
                isOpen ? "rotate-45" : ""
              }`}
            >
              +
            </span>
          </button>

          <div
            id={answerId}
            hidden={!isOpen}
            className="border-t border-slate-100 px-5 pb-5 pt-4 text-slate-600"
          >
            <p className="leading-7">{item.answer}</p>
          </div>
        </article>
      );
    })}
  </div>
</section>

      <section className="bg-white px-6 py-16 md:py-20">
  <div
    data-aos="fade-up"
    className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 rounded-2xl bg-[#122d4d] p-6 text-white md:flex-row md:items-center md:p-8"
  >
    <div>
      <h2 className="text-2xl font-bold">Still have a question?</h2>
      <p className="mt-2 text-slate-200">
        Send it to our team and we’ll help you with the next step.
      </p>
    </div>

    <Link
      href="/contact"
      className="inline-flex shrink-0 items-center justify-center rounded-lg bg-orange-600 px-7 py-3 font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-orange-700 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#122d4d]"
    >
      Send Your Question
      <span aria-hidden="true" className="ml-2">
        →
      </span>
    </Link>
  </div>
</section>
    </main>
  );
}