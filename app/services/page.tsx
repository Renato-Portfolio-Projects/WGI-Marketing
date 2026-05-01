import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services We Offer — WGI Marketing",
  description:
    "Meta Ads Manager onboarding, Business Manager setup, Facebook and Instagram page creation, campaign creation, and optimization for Ottawa businesses.",
};

const services = [
  {
    title: "Meta Business Manager Onboarding",
    items: [
      "Business Manager account creation from scratch",
      "Facebook Business Page and Instagram account linking",
      "Ad account creation and connection",
      "Permissions and user access configuration",
      "Security best practices applied from day one",
    ],
    outcome:
      "A properly structured Meta Business Manager — the foundation everything else runs on",
  },
  {
    title: "Meta Ads Manager Onboarding",
    items: [
      "Ad account creation and full configuration",
      "Meta Pixel installation and event setup",
      "Campaign and ad set structure planning",
      "First campaign built and launched",
      "Walkthrough so you understand what was set up",
    ],
    outcome:
      "Your ad account set up correctly from the start — no bad habits to undo later",
  },
  {
    title: "Page & Asset Setup",
    items: [
      "Facebook Business Page creation or cleanup",
      "Instagram Business Account setup",
      "Profile optimization — bio, contact info, branding",
      "Page linking to your Business Manager",
      "Consistent brand presence across both platforms",
    ],
    outcome:
      "Professional Meta platform presence ready to support your advertising",
  },
  {
    title: "Ad & Campaign Creation",
    items: [
      "Audience research and targeting setup",
      "Ad copy guidance and review",
      "Creative structure and format planning",
      "Campaign objective selection",
      "Full campaign built and launch-ready",
    ],
    outcome: null,
  },
  {
    title: "Campaign Optimization",
    items: [
      "Ongoing performance monitoring",
      "Budget allocation and adjustments",
      "Audience testing and refinement",
      "Ad iteration and creative updates",
      "Regular performance reviews",
    ],
    outcome: null,
  },
  {
    title: "Free Meta Business Audit",
    items: [
      "Review of your Business Manager, Pages, and Ad Accounts",
      "Identify setup issues and security gaps",
      "Honest recommendations and improvement plan",
      "Readiness assessment for running ads",
    ],
    outcome: "No pressure, no obligation",
    free: true,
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

      {/* Service list */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-3xl mx-auto">

          {/* Always-included callout */}
          <div className="border-l-4 border-brand-mid pl-6 mb-14">
            <p className="font-bold text-brand-deep text-sm mb-1">
              Included With Every Paid Service
            </p>
            <p className="text-gray-500 text-sm leading-relaxed">
              Consistent email correspondence and scheduled calls up to one hour
              are a standard part of every engagement — not an add-on. Communication
              is part of the job.
            </p>
          </div>

          {/* Services — numbered two-column rows */}
          <div className="divide-y divide-gray-100">
            {services.map(({ title, items, outcome, free }, i) => (
              <div
                key={title}
                className="py-10 grid grid-cols-[56px_1fr] md:grid-cols-[80px_1fr] gap-x-6 md:gap-x-10"
              >
                {/* Number */}
                <div className="pt-0.5">
                  <span className="text-4xl font-black leading-none text-brand-mid/[0.12] select-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Content */}
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-5">
                    <h2 className="text-lg font-bold text-brand-deep leading-snug">
                      {title}
                    </h2>
                    {free && (
                      <span className="text-xs font-semibold bg-brand-mid text-white px-2.5 py-0.5 rounded-full">
                        Free
                      </span>
                    )}
                  </div>

                  <ul className="flex flex-col gap-2.5">
                    {items.map((item) => (
                      <li key={item} className="flex gap-3 items-start">
                        <span className="text-brand-mid font-bold text-base leading-none flex-shrink-0 mt-0.5">
                          —
                        </span>
                        <span className="text-gray-600 text-sm leading-relaxed">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {outcome && (
                    <p className="mt-5 pt-5 border-t border-gray-100 text-sm font-medium text-brand-mid">
                      {outcome}
                    </p>
                  )}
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
