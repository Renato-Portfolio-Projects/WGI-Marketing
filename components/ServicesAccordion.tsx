"use client";

import Link from "next/link";
import { useState } from "react";

const services = [
  {
    title: "Meta Business Manager Onboarding",
    short: "Get your Meta foundation set up properly from day one",
    items: [
      "Business Manager account creation from scratch",
      "Facebook Business Page and Instagram account linking",
      "Ad account creation and connection",
      "Permissions and user access configuration",
      "Security best practices applied from day one",
    ],
    outcome: "A properly structured Meta Business Manager — the foundation everything else runs on",
  },
  {
    title: "Meta Ads Manager Onboarding",
    short: "Launch your first campaign with confidence",
    items: [
      "Ad account creation and full configuration",
      "Meta Pixel installation and event setup",
      "Campaign and ad set structure planning",
      "First campaign built and launched",
      "Walkthrough so you understand what was set up",
    ],
    outcome: "Your ad account set up correctly from the start — no bad habits to undo later",
  },
  {
    title: "Page & Asset Setup",
    short: "Professional presence across Facebook and Instagram",
    items: [
      "Facebook Business Page creation or cleanup",
      "Instagram Business Account setup",
      "Profile optimization — bio, contact info, branding",
      "Page linking to your Business Manager",
      "Consistent brand presence across both platforms",
    ],
    outcome: "Professional Meta platform presence ready to support your advertising",
  },
  {
    title: "Ad & Campaign Creation",
    short: "Build campaigns that actually perform",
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
    short: "Ongoing monitoring and improvement",
    items: [
      "Ongoing performance monitoring",
      "Budget allocation and adjustments",
      "Audience testing and refinement",
      "Ad iteration and creative updates",
      "Regular performance reviews",
    ],
    outcome: null,
  },
];

function ChevronDown({ open }: { open: boolean }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
      className={`flex-shrink-0 text-brand-mid transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    >
      <path
        d="M5 8.5L11 14.5L17 8.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ServicesAccordion() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <>
      {/* Always-included callout — prominent banner */}
      <div className="bounce-in flex items-start gap-4 bg-brand-deep text-white rounded-xl px-6 py-5 mb-14 shadow-md">
        <div className="flex-shrink-0 w-9 h-9 rounded-full bg-white/15 flex items-center justify-center mt-0.5">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
        <div>
          <p className="font-bold text-white mb-1">Included With Every Paid Service</p>
          <p className="text-blue-200 text-sm leading-relaxed">
            Consistent email correspondence and scheduled calls up to one hour
            are a standard part of every engagement — not an add-on. Communication
            is part of the job.
          </p>
        </div>
      </div>

      {/* Accordion services */}
      <div className="flex flex-col gap-4">
        {services.map((service, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl border-2 border-brand-mid/10 hover:border-brand-mid/25 transition-colors overflow-hidden shadow-sm"
          >
            <button
              onClick={() => setExpanded(expanded === idx ? null : idx)}
              className="w-full px-6 py-5 flex items-start justify-between text-left hover:bg-brand-light/20 transition-colors"
            >
              <div className="flex-1 pr-4">
                <h3 className="text-base font-bold text-brand-deep mb-1">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm">{service.short}</p>
              </div>
              <ChevronDown open={expanded === idx} />
            </button>

            {expanded === idx && (
              <div className="px-6 pb-6 border-t border-brand-mid/10 fade-in-up">
                <ul className="flex flex-col gap-2.5 mt-5">
                  {service.items.map((item) => (
                    <li key={item} className="flex gap-3 items-start">
                      <span className="text-brand-mid font-bold text-base leading-none flex-shrink-0 mt-0.5">
                        —
                      </span>
                      <span className="text-gray-600 text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
                {service.outcome && (
                  <div className="mt-5 pt-5 border-t border-gray-100">
                    <p className="text-sm font-medium text-brand-mid">{service.outcome}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Free audit — standalone highlighted card */}
      <div className="mt-8 p-6 bg-white border-l-4 border-brand-mid rounded-r-xl shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <p className="font-bold text-brand-deep">Free Meta Business Audit</p>
          <span className="text-xs font-semibold bg-brand-mid text-white px-2.5 py-0.5 rounded-full">
            Free
          </span>
        </div>
        <p className="text-gray-600 text-sm mb-4 leading-relaxed">
          Review of your Business Manager, Pages, and Ad Accounts. Identify setup issues,
          security gaps, and get honest recommendations. No pressure, no obligation.
        </p>
        <Link
          href="/contact"
          className="text-brand-mid font-semibold hover:underline underline-offset-4 text-sm"
        >
          Request Your Free Audit →
        </Link>
      </div>
    </>
  );
}
