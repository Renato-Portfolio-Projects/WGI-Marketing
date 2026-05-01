import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Services We Offer — WGI Marketing",
  description:
    "Meta Ads Manager onboarding, Business Manager setup, Facebook and Instagram page creation, campaign creation, and optimization for Ottawa businesses.",
};

const services: {
  title: string;
  description: string;
  free?: boolean;
  icon: ReactNode;
}[] = [
  {
    title: "Meta Ads Manager Onboarding",
    description:
      "Full ad account setup, pixel installation, campaign structure, and your first campaign built and launched.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-full h-full"
        aria-hidden="true"
      >
        <path d="M3 3v18h18" />
        <path d="M7 16V11" />
        <path d="M11 16V8" />
        <path d="M15 16V5" />
        <path d="M19 16V10" />
      </svg>
    ),
  },
  {
    title: "Meta Business Manager Onboarding",
    description:
      "Business Manager creation, page and ad account linking, permissions setup, and security applied from day one.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-full h-full"
        aria-hidden="true"
      >
        <rect x="9" y="2" width="6" height="4" rx="1" />
        <rect x="2" y="17" width="6" height="4" rx="1" />
        <rect x="16" y="17" width="6" height="4" rx="1" />
        <path d="M12 6v5" />
        <path d="M12 11H5v6" />
        <path d="M12 11h7v6" />
      </svg>
    ),
  },
  {
    title: "Page & Asset Setup",
    description:
      "Facebook Business Page and Instagram account created, optimized, and linked to your Business Manager.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-full h-full"
        aria-hidden="true"
      >
        <rect x="6" y="2" width="12" height="20" rx="2" />
        <circle cx="12" cy="9" r="2.5" />
        <path d="M8.5 15h7" />
        <path d="M8.5 18.5h4.5" />
      </svg>
    ),
  },
  {
    title: "Ad & Campaign Creation",
    description:
      "Audience targeting, ad copy guidance, creative planning, and a fully built launch-ready campaign.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-full h-full"
        aria-hidden="true"
      >
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
      </svg>
    ),
  },
  {
    title: "Campaign Optimization",
    description:
      "Ongoing monitoring, budget adjustments, audience refinement, and ad iteration to keep results improving.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-full h-full"
        aria-hidden="true"
      >
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
  },
  {
    title: "Free Meta Business Audit",
    description:
      "Honest review of your Business Manager, pages, and ad accounts — identify issues and get clear recommendations.",
    free: true,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-full h-full"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
        <path d="m8.5 11 2 2 3.5-3" />
      </svg>
    ),
  },
];

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      {/* Page header */}
      <section className="bg-gradient-to-br from-brand-deep via-[#0e2f55] to-brand-mid text-white py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">
            Services We Offer
          </h1>
          <p className="text-blue-100 text-lg max-w-xl leading-relaxed">
            Here&apos;s exactly what you get. No fluff — just a clear breakdown
            of what we do and what it covers.
          </p>
        </div>
      </section>

      {/* Services section */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto flex flex-col gap-8">

          {/* Always-included callout */}
          <div className="bg-brand-light rounded-xl px-6 py-5 border-l-4 border-brand-mid flex gap-4 items-start">
            <span className="text-brand-mid font-black text-lg leading-none flex-shrink-0 mt-0.5" aria-hidden="true">
              ✦
            </span>
            <div>
              <p className="font-bold text-brand-deep text-sm">
                Included With Every Paid Service
              </p>
              <p className="text-gray-600 text-sm mt-1 leading-relaxed">
                Consistent email correspondence and scheduled calls up to one
                hour in length are a standard part of every engagement — not a
                consultation perk, not an add-on. Communication is part of the
                job.
              </p>
            </div>
          </div>

          {/* Services grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map(({ title, description, free, icon }) => (
              <div
                key={title}
                className={`flex flex-col items-center text-center gap-5 rounded-xl px-6 py-8 border shadow-sm
                  transition-transform duration-200 hover:-translate-y-2
                  ${
                    free
                      ? "bg-brand-light border-brand-mid hover:shadow-md"
                      : "bg-white border-gray-100 hover:bg-brand-light hover:border-brand-mid hover:shadow-md"
                  }`}
              >
                <div className="w-12 h-12 text-brand-mid flex-shrink-0">
                  {icon}
                </div>
                <div className="flex flex-col items-center gap-2">
                  {free && (
                    <span className="text-xs font-semibold bg-brand-mid text-white px-2.5 py-0.5 rounded-full">
                      Free
                    </span>
                  )}
                  <h2 className="font-bold text-brand-deep text-base leading-snug">
                    {title}
                  </h2>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-light py-16 px-6">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-brand-deep mb-3">
            Not Sure What You Need?
          </h2>
          <p className="text-gray-500 mb-8 leading-relaxed">
            Start with the free audit or a strategy call. We&apos;ll take a
            look at where you&apos;re at and give you an honest answer.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-brand-deep text-white font-semibold px-9 py-3.5 rounded-full shadow-lg hover:shadow-xl hover:bg-brand-mid hover:-translate-y-0.5 transition-all duration-200"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
