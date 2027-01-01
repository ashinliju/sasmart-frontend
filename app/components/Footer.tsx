import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const socialLinks = [
  {
    name: "Instagram",
    url: "https://www.instagram.com/sasmartsolution/",
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/sasmartsolutionind",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/company/sasmartsolution/",
  },
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-[#101B35] text-white">
      <div className="mx-auto max-w-screen-xl px-6 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Company */}
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/images/icon.png"
                alt="SA Smart Solution"
                width={45}
                height={45}
                className="rounded-lg"
              />
              <h2 className="text-xl font-bold">SA Smart Solution</h2>
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-300">
              Digital marketing, web development and smart business solutions
              for your growth.
            </p>
          </div>

          {/* Quick Links */}
{/* Quick Links */}
<div>
  <h3 className="mb-4 text-lg font-semibold text-cyan-300">
    Quick Links
  </h3>

  <nav className="flex flex-col gap-2 text-slate-300">
    <Link href="/" className="transition hover:text-cyan-300">
      Home
    </Link>
    <Link href="/About" className="transition hover:text-cyan-300">
      About Us
    </Link>
    <Link href="/services" className="transition hover:text-cyan-300">
      Services
    </Link>
    <Link href="/industries-we-serve" className="transition hover:text-cyan-300">
      Industries We Serve
    </Link>
    <Link href="/growth-solutions" className="transition hover:text-cyan-300">
      Growth Solutions
    </Link>
    <Link href="/free-resources" className="transition hover:text-cyan-300">
      Free Resources
    </Link>
    <Link href="/contact" className="transition hover:text-cyan-300">
      Contact
    </Link>
  </nav>
</div>

{/* Contact */}
<div>
  <h3 className="mb-4 text-lg font-semibold text-cyan-300">
    Contact Us
  </h3>

  <div className="flex flex-col gap-3 text-sm text-slate-300">
    <a
      href="mailto:info@sasmartsolution.in"
      className="transition hover:text-cyan-300"
    >
      info@sasmartsolution.in
    </a>

    <a
      href="tel:+919037702770"
      className="transition hover:text-cyan-300"
    >
      +91 90377 02770
    </a>

    <address className="not-italic leading-6">
      SASmart Solution PVT LTD
      <br />
      Kattakada, Thiruvananthapuram
      <br />
      Kerala, India
    </address>
  </div>
</div>
        </div>

        {/* Social Links */}
        <div className="mt-8 flex flex-wrap gap-3">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-300 transition hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-300"
            >
              {social.name}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ))}
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-white/20 pt-5 text-center">
          <p className="text-sm text-slate-400">
            © SA Smart Solution. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}