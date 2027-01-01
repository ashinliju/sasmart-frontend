const testimonials = [
  {
    name: "sree puram",
    business: "Google review",
    quote:
      "Working with SA Smart Solution has been a great experience for us. Their team has helped us showcase our venue through engaging social media content, creative promotions and effective digital marketing strategies. Their efforts have helped us improve our visibility and reach more potential customers. Truly appreciate their support.",
  },
  {
    name: "Shalom Builders And Developers",
    business: "Google review",
    quote:
      "We had a great experience working with SA Smart Solution for our company's digital marketing requirements. Their team understood our construction business well and helped us improve our online presence through social media marketing, creative content and digital promotions. Their professional approach, timely support and marketing strategies made the entire process smooth. Highly recommended for construction companies looking to grow their brand and reach more potential customers online.",
  },
  {
    name: "KGB by USSA",
    business: "Google review",
    quote:
      "Had a great experience with SA Smart Solution. Their team provided excellent digital marketing services with a professional approach and clear communication. From social media marketing and content creation to online brand promotion, everything was handled efficiently. Their creative ideas, dedication and attention to detail truly stand out. Highly recommended for businesses looking to strengthen their online presence and grow digitally.",
  },
  {
    name: "Avaa Atelier",
    business: "Google review",
    quote:
      "SA Smart Solution team has done a great job handling our digital marketing, social media management and creative content. Their dedication, creativity and professional approach are truly appreciable. Happy to be associated with them.",
  },
];

function StarRating() {
  return (
    <div
      aria-label="5 out of 5 stars"
      className="flex gap-1 text-lg leading-none text-orange-500"
    >
      {Array.from({ length: 5 }, (_, index) => (
        <span key={index} aria-hidden="true">
          ★
        </span>
      ))}
    </div>
  );
}

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <section className="bg-[#122d4d] px-6 pb-16 pt-36 text-white sm:pt-40 md:pb-20">
        <div className="mx-auto max-w-7xl">
          <p
            data-aos="fade-up"
            className="text-sm font-bold uppercase tracking-[0.2em] text-orange-300"
          >
            About Us / Testimonials
          </p>

          <h1
            data-aos="fade-up"
            data-aos-delay="80"
            className="mt-4 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl"
          >
            In Our Clients’ Own Words
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="150"
            className="mt-6 max-w-3xl text-base leading-8 text-slate-200 sm:text-lg"
          >
            Feedback from businesses we’ve worked with on digital marketing,
            creative content and building their online presence.
          </p>
        </div>
      </section>

      <section className="bg-[#f4f7fb] px-6 py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <figure
              key={testimonial.name}
              data-aos="fade-up"
              data-aos-delay={(index % 2) * 75}
              className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-xl sm:p-8"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="text-4xl font-bold leading-none text-orange-500">
                  “
                </span>
                <StarRating />
              </div>

              <blockquote className="flex-1 leading-7 text-slate-700">
                {testimonial.quote}
              </blockquote>

              <figcaption className="mt-7 border-t border-slate-100 pt-5">
                <p className="font-bold text-[#122d4d]">{testimonial.name}</p>
                <p className="mt-1 text-sm text-slate-500">
                  {testimonial.business}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}