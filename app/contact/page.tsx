"use client";

import { type FormEvent } from "react";

export default function ContactPage() {
    
function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);

  const message = [
    "Hello SASmart Solution, I would like to make an enquiry.",
    "",
    `Name: ${formData.get("name") || ""}`,
    `Business: ${formData.get("business") || ""}`,
    `Phone: ${formData.get("phone") || ""}`,
    `Email: ${formData.get("email") || ""}`,
    `Location: ${formData.get("location") || ""}`,
    `Service: ${formData.get("service") || ""}`,
    `Budget: ${formData.get("budget") || "Not provided"}`,
    "",
    `Details: ${formData.get("description") || ""}`,
  ].join("\n");

  const whatsappNumber = "919037702770";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  form.reset();
}

  return (
    <main className="min-h-screen bg-[#f4f7fb] text-slate-800">
      <section className="bg-[#122d4d] px-6 pb-20 pt-36 text-white sm:pt-40">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-300">
            Contact
          </p>

          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
            Tell Us What You Need Next
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
            Planning a campaign or website, or need business support? Share your
            goals and we will talk through the next steps.
          </p>
        </div>
      </section>

      <section className="px-6 py-14 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <aside className="rounded-3xl bg-[#122d4d] p-8 text-white md:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-300">
              Reach us
            </p>

            <h2 className="mt-4 text-2xl font-bold">
              Let’s start a conversation.
            </h2>

            <p className="mt-3 leading-7 text-slate-300">
              Tell us about your business, services, ideal customers and the
              help you want.
            </p>

            <div className="mt-8 space-y-6">
              <div className="border-t border-white/15 pt-5">
                <p className="text-sm font-semibold text-orange-300">Address</p>
                <p className="mt-2 leading-6 text-slate-200">
                  SASmart Solution PVT LTD
                  <br />
                  Kattakada, Thiruvananthapuram, Kerala
                </p>
              </div>

              <div className="border-t border-white/15 pt-5">
                <p className="text-sm font-semibold text-orange-300">Phone</p>
                <a
                  href="tel:+919037702770"
                  className="mt-2 inline-block text-slate-200 transition hover:text-white"
                >
                  +91 90377 02770
                </a>
              </div>

              <div className="border-t border-white/15 pt-5">
                <p className="text-sm font-semibold text-orange-300">Email</p>
                <a
                  href="mailto:info@sasmartsolution.in"
                  className="mt-2 inline-block text-slate-200 transition hover:text-white"
                >
                  info@sasmartsolution.in
                </a>
              </div>

              <div className="border-t border-white/15 pt-5">
                <p className="text-sm font-semibold text-orange-300">Website</p>
                <a
                  href="https://sasmartsolution.in"
                  className="mt-2 inline-block text-slate-200 transition hover:text-white"
                >
                  sasmartsolution.in
                </a>
              </div>
            </div>
          </aside>

          <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm md:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
              Enquiry form
            </p>

            <h2 className="mt-3 text-2xl font-bold text-[#122d4d]">
              Share a few details
            </h2>

            <p className="mt-2 text-slate-600">
              We’ll review your enquiry and contact you to discuss priorities
              and scope.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-8 grid gap-5 sm:grid-cols-2"
            >
              <label className="grid gap-2 text-sm font-semibold text-[#122d4d]">
                Name
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  className="rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-[#122d4d]">
                Business name
                <input
                  name="business"
                  type="text"
                  autoComplete="organization"
                  className="rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-[#122d4d]">
                Phone
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  className="rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-[#122d4d]">
                Email
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-[#122d4d]">
                Location
                <input
                  name="location"
                  type="text"
                  autoComplete="address-level2"
                  className="rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-[#122d4d]">
                Service of interest
                <select
                  name="service"
                  defaultValue=""
                  className="rounded-xl border border-slate-300 bg-white px-4 py-3 font-normal outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option>Digital marketing</option>
                  <option>Social media marketing</option>
                  <option>Paid advertising</option>
                  <option>SEO</option>
                  <option>Email marketing</option>
                  <option>Content and creative</option>
                  <option>Website development</option>
                  <option>CRM and automation</option>
                  <option>BPO</option>
                  <option>Consultation</option>
                  <option>Other</option>
                </select>
              </label>

              <label className="grid gap-2 text-sm font-semibold text-[#122d4d] sm:col-span-2">
                Budget (optional)
                <input
                  name="budget"
                  type="text"
                  className="rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-[#122d4d] sm:col-span-2">
                Tell us what you need
                <textarea
                  name="description"
                  rows={5}
                  required
                  className="resize-y rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </label>

              <label className="flex items-start gap-3 text-sm leading-6 text-slate-600 sm:col-span-2">
                <input
                  name="consent"
                  type="checkbox"
                  required
                  className="mt-1 accent-orange-600"
                />
                <span>I agree to be contacted about this enquiry.</span>
              </label>

              <button
                type="submit"
                className="rounded-xl bg-orange-600 px-7 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-500 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:col-span-2 sm:w-fit"
              >
                Send an Enquiry on WhatsApp
              </button>
            </form>
          </section>
        </div>
      </section>
    </main>
  );
}