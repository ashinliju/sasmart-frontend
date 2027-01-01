"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

type MenuLink = {
  label: string;
  href: string;
};

type NavItem = {
  label: string;
  href: string;
  children?: MenuLink[];
};

const navigation: NavItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About Us",
    href: "/About",
    children: [
      { label: "Our Working Process", href: "/About/our-process" },
      { label: "Why Choose Us", href: "/About/why-choose-us" },
      { label: "Our Team", href: "/About/our-team" },
      { label: "Our Work / Portfolio", href: "/About/portfolio" },
      { label: "Case Studies", href: "/About/case-studies" },
      { label: "Client Testimonials", href: "/About/testimonials" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Digital Marketing", href: "/services/digital-marketing" },
      {
        label: "Social Media Marketing",
        href: "/services/social-media-marketing",
      },
      {
        label: "Social Media Optimisation",
        href: "/services/social-media-optimisation",
      },
      { label: "Paid Media Marketing", href: "/services/paid-media" },
      { label: "Meta Ads Management", href: "/services/meta-ads" },
      { label: "Google Ads Management", href: "/services/google-ads" },
      { label: "YouTube Advertising", href: "/services/youtube-ads" },
      {
        label: "Search Engine Optimisation",
        href: "/services/seo",
      },
      { label: "Local SEO", href: "/services/local-seo" },
      { label: "Email Marketing", href: "/services/email-marketing" },
      { label: "Content Marketing", href: "/services/content-marketing" },
      { label: "Creative Design", href: "/services/creative-design" },
      { label: "Video Production", href: "/services/video-production" },
      {
        label: "Website Design and Development",
        href: "/services/website-development",
      },
      { label: "CRM Implementation", href: "/services/crm" },
      {
        label: "Marketing Automation",
        href: "/services/marketing-automation",
      },
      { label: "BPO Services", href: "/services/bpo" },
    ],
  },
  {
    label: "Industries We Serve",
    href: "/industries",
    children: [
      { label: "Healthcare and Medical", href: "/industries/healthcare" },
      { label: "Automotive", href: "/industries/automotive" },
      {
        label: "Real Estate and Construction",
        href: "/industries/real-estate-construction",
      },
      { label: "Education and Training", href: "/industries/education" },
      { label: "Retail and E-commerce", href: "/industries/retail-ecommerce" },
      {
        label: "B2B and Professional Services",
        href: "/industries/b2b-professional",
      },
      { label: "Hospitality", href: "/industries/hospitality" },
      {
        label: "Local and Multi-location Businesses",
        href: "/industries/local-multi-location",
      },
    ],
  },
  {
    label: "Growth Solutions",
    href: "/growth-solutions",
    children: [
      {
        label: "Lead Generation",
        href: "/growth-solutions/lead-generation",
      },
      {
        label: "Brand Awareness",
        href: "/growth-solutions/brand-awareness",
      },
      {
        label: "Local Business Growth",
        href: "/growth-solutions/local-business-growth",
      },
      {
        label: "Digital Marketing Packages",
        href: "/growth-solutions/packag",
      },
      {
        label: "Sales and Marketing Consultation",
        href: "/growth-solutions/consultation",
      },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    children: [
      { label: "Blog", href: "/resources/blogs" },
      { label: "Marketing Insights", href: "/resources/insights" },
      { label: "Digital Marketing Guides", href: "/resources/guides" },
      { label: "Meta Advertising Resources", href: "/resources/meta-ads" },
      { label: "SEO Resources", href: "/resources/seo" },
      { label: "Frequently Asked Questions", href: "/resources/faq" },
    ],
  },
  {
    label: "Contact Us",
    href: "/contact",
  },
];

function splitIntoColumns(items: MenuLink[]): MenuLink[][] {
  const columnCount = items.length > 12 ? 3 : items.length > 6 ? 2 : 1;
  const itemsPerColumn = Math.ceil(items.length / columnCount);

  return Array.from({ length: columnCount }, (_, index) =>
    items.slice(index * itemsPerColumn, (index + 1) * itemsPerColumn),
  );
}

export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  function closeMenus() {
    setOpenMenu(null);
    setIsMobileOpen(false);
  }

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#101B35] text-white shadow-md">
      <div className="relative mx-auto flex min-h-[76px] max-w-[1500px] items-center justify-between gap-5 px-4 sm:px-8">
        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenus}
          className="flex w-fit shrink-0 items-center gap-3"
        >
          <Image
            src="/images/icon.png"
            width={45}
            height={45}
            alt="SA Smart Solution Logo"
            priority
            className="h-11 w-11 object-contain"
          />
          <span className="text-lg font-bold tracking-wide text-white sm:text-xl">
            SA Smart Solution
          </span>
        </Link>

        {/* Desktop navigation */}
        <ul className="hidden h-[76px] items-stretch gap-1 xl:flex">
          {navigation.map((item) => {
            const hasMenu = Boolean(item.children?.length);
            const isActive = openMenu === item.label;
            const columns = item.children
              ? splitIntoColumns(item.children)
              : [];

            return (
              <li
                key={item.label}
                className="static"
                onMouseEnter={() => {
                  if (hasMenu) setOpenMenu(item.label);
                }}
                onMouseLeave={() => {
                  if (hasMenu) setOpenMenu(null);
                }}
              >
                <Link
                  href={item.href}
                  aria-haspopup={hasMenu ? "menu" : undefined}
                  aria-expanded={hasMenu ? isActive : undefined}
                  onFocus={() => {
                    if (hasMenu) setOpenMenu(item.label);
                  }}
                  onClick={closeMenus}
                  className={`relative flex h-full items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                    isActive
                      ? "text-[#20C5D8] after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-[#20C5D8]"
                      : "text-slate-200 hover:text-[#20C5D8]"
                  }`}
                >
                  {item.label}
                </Link>

                {hasMenu && item.children && (
                  <div
                    className={`absolute inset-x-0 top-full grid grid-cols-[minmax(200px,24%)_1fr] border-t border-white/10 bg-[#101B35] px-8 pb-8 pt-7 shadow-xl ${
                      isActive ? "visible" : "invisible"
                    }`}
                  >
                    <div className="flex items-center border-r border-white/30 pl-[clamp(0px,5vw,80px)] font-semibold tracking-wide text-white">
                      {item.label.toUpperCase()}
                    </div>

                    <div
                      className={`grid gap-x-8 gap-y-2 pl-7 ${
                        columns.length === 3
                          ? "grid-cols-3"
                          : columns.length === 2
                            ? "grid-cols-2"
                            : "grid-cols-1"
                      }`}
                    >
                      {columns.map((column, columnIndex) => (
                        <ul key={columnIndex} className="space-y-2">
                          {column.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={closeMenus}
                                className="text-sm leading-tight text-slate-200 hover:text-[#20C5D8] hover:underline focus-visible:text-[#20C5D8] focus-visible:underline"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {/* Talk to Our Team button */}
        <Link
          href="/contact"
          onClick={closeMenus}
          className="hidden shrink-0 rounded-lg border border-white/30 bg-transparent px-5 py-2.5 text-sm font-semibold text-white transition hover:border-[#20C5D8] hover:bg-white/5 hover:text-[#20C5D8] xl:block"
        >
          Talk to Our Team
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsMobileOpen((value) => !value)}
          aria-expanded={isMobileOpen}
          aria-controls="mobile-navbar"
          aria-label="Toggle navigation menu"
          className="flex h-10 w-10 items-center justify-center rounded-lg text-white hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-cyan-400 xl:hidden"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d={
                isMobileOpen
                  ? "M6 18L18 6M6 6l12 12"
                  : "M4 6h16M4 12h16M4 18h16"
              }
            />
          </svg>
        </button>
      </div>

      {/* Mobile navigation */}
      <div
        id="mobile-navbar"
        className={`${
          isMobileOpen ? "block" : "hidden"
        } border-t border-white/10 px-4 pb-4 xl:hidden`}
      >
        <ul className="flex flex-col gap-1 pt-3">
          {navigation.map((item) => {
            const hasMenu = Boolean(item.children?.length);
            const isExpanded = openMenu === item.label;

            return (
              <li key={item.label}>
                <div className="flex items-center">
                  <Link
                    href={item.href}
                    onClick={closeMenus}
                    className="block flex-1 rounded-lg px-3 py-2.5 text-slate-200 hover:bg-white/10 hover:text-[#20C5D8]"
                  >
                    {item.label}
                  </Link>

                  {hasMenu && (
                    <button
                      type="button"
                      aria-label={`Toggle ${item.label} menu`}
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setOpenMenu(isExpanded ? null : item.label)
                      }
                      className="rounded-lg px-4 py-2.5 text-white hover:bg-white/10"
                    >
                      <span aria-hidden="true">
                        {isExpanded ? "−" : "+"}
                      </span>
                    </button>
                  )}
                </div>

                {hasMenu && item.children && isExpanded && (
                  <ul className="mb-2 ml-3 space-y-1 rounded-lg border border-white/10 bg-[#0C152B] p-3">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          onClick={closeMenus}
                          className="block rounded px-2 py-2 text-sm text-slate-200 hover:bg-white/10 hover:text-[#20C5D8]"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}

          <li className="mt-2">
            <Link
              href="/contact"
              onClick={closeMenus}
              className="block rounded-lg bg-[#3563E9] px-5 py-2.5 text-center text-sm font-semibold text-white"
            >
              Talk to Our Team
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}