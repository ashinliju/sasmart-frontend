"use client";

import { useState } from "react";
export default function Contact() {
      const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const text = [
    "Hello SA Smart Solution,",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    "",
    "Project details:",
    message,
  ].join("\n");

  const whatsappUrl =
    `https://wa.me/919037702770?text=${encodeURIComponent(text)}`;

  const whatsappWindow = window.open(
    whatsappUrl,
    "_blank",
    "noopener,noreferrer"
  );

  if (whatsappWindow) {
    setName("");
    setEmail("");
    setMessage("");
  }
}
  return (
    <div>
      <section
      id="contact"
      className="bg-gradient-to-br from-[#07172d] via-[#0b1b36] to-[#142d50] px-6 py-20 text-white"
    >
<p className="mb-3 block pt-4 text-center text-sm font-semibold uppercase tracking-[0.18em] text-[#20C5D8]">
  Contact
</p>
      <div className="mx-auto grid max-w-7xl gap-10 pt-2 lg:grid-cols-2 lg:items-start">

        <div>
 

          <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
            Let’s talk about{" "}
            <span className="bg-gradient-to-r from-[#20C5D8] via-[#60A5FA] to-cyan-200 bg-clip-text text-transparent">
              your project.
            </span>
          </h2>

          <p className="mt-5 max-w-lg leading-7 text-slate-300">
            Tell us what you’re looking for and we’ll continue the conversation
            with you on WhatsApp.
          </p>

          <a
            href="mailto:info@sasmartsolution.in"
            className="mt-6 inline-block text-[#60A5FA] hover:text-[#20C5D8]"
          >
            info@sasmartsolution.in
          </a>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-white/10 bg-[#0b1b36]/80 p-6 sm:p-8"
        >
          <div>
            <label htmlFor="contact-name" className="mb-2 block text-sm font-medium">
              Your name
            </label>
            <input
              id="contact-name"
              name="name"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="w-full rounded-lg border border-white/15 bg-[#07172d]/70 px-4 py-3 text-white outline-none focus:border-[#20C5D8]"
              placeholder="Name"
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="mb-2 block text-sm font-medium">
              Email address
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-lg border border-white/15 bg-[#07172d]/70 px-4 py-3 text-white outline-none focus:border-[#20C5D8]"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="mb-2 block text-sm font-medium">
              How can we help?
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className="w-full resize-y rounded-lg border border-white/15 bg-[#07172d]/70 px-4 py-3 text-white outline-none focus:border-[#20C5D8]"
              placeholder="Tell us a little about your project..."
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/25 sm:w-auto"
          >
            Continue on WhatsApp →
          </button>
        </form>
      </div>
    </section>
    </div>
  )
}
