"use client";

import Link from "next/link";
import { useState } from "react";

const services = [
  {
    num: "01",
    title: "Meta Business Manager Onboarding",
    short: "The foundation everything else runs on.",
    items: [
      "Business Manager account creation from scratch",
      "Facebook Business Page and Instagram account linking",
      "Ad account creation and connection",
      "Permissions and user access configuration",
      "Security best practices applied from day one",
    ],
  },
  {
    num: "02",
    title: "Meta Ads Manager Onboarding",
    short: "Your ad account set up correctly from the start.",
    items: [
      "Ad account creation and full configuration",
      "Meta Pixel installation and event setup",
      "Campaign and ad set structure planning",
      "First campaign built and launched",
      "Walkthrough so you understand what was set up",
    ],
  },
  {
    num: "03",
    title: "Page & Asset Setup",
    short: "Professional presence across Facebook and Instagram.",
    items: [
      "Facebook Business Page creation or cleanup",
      "Instagram Business Account setup",
      "Profile optimization — bio, contact info, branding",
      "Page linking to your Business Manager",
      "Consistent brand presence across both platforms",
    ],
  },
  {
    num: "04",
    title: "Ad & Campaign Creation",
    short: "Full campaign built and launch-ready.",
    items: [
      "Audience research and targeting setup",
      "Ad copy guidance and review",
      "Creative structure and format planning",
      "Campaign objective selection",
      "Full campaign built and launch-ready",
    ],
  },
  {
    num: "05",
    title: "Campaign Optimization",
    short: "Ongoing monitoring and improvement.",
    items: [
      "Ongoing performance monitoring",
      "Budget allocation and adjustments",
      "Audience testing and refinement",
      "Ad iteration and creative updates",
      "Regular performance reviews",
    ],
  },
  {
    num: "06",
    title: "Free Meta Business Audit",
    short: "No pressure, no obligation.",
    items: [
      "Review of your Business Manager, Pages, and Ad Accounts",
      "Identify setup issues and security gaps",
      "Honest recommendations and improvement plan",
      "Readiness assessment for running ads",
    ],
    free: true,
  },
];

function ChevronLeft() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M11 13.5L6.5 9L11 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M7 4.5L11.5 9L7 13.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ServicesCarousel() {
  const [active, setActive] = useState(0);
  const count = services.length;

  const prev = () => setActive((i) => (i - 1 + count) % count);
  const next = () => setActive((i) => (i + 1) % count);

  const prevIdx = (active - 1 + count) % count;
  const nextIdx = (active + 1) % count;
  const current = services[active];

  return (
    <section className="bg-brand-light py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-brand-deep mb-3">
          What We Do
        </h2>
        <p className="text-gray-500 mb-10">
          We handle the Meta advertising side so you can focus on running your
          business.
        </p>

        {/* Carousel row */}
        <div className="flex items-stretch gap-3 md:gap-4">

          {/* Left arrow */}
          <button
            onClick={prev}
            aria-label="Previous service"
            className="flex-shrink-0 self-center w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-brand-deep hover:bg-brand-deep hover:text-white transition-colors duration-200"
          >
            <ChevronLeft />
          </button>

          {/* Cards */}
          <div className="flex-1 flex gap-3 min-w-0">

            {/* Prev card — desktop only */}
            <button
              onClick={prev}
              className="hidden md:flex flex-col flex-1 min-w-0 text-left bg-white rounded-xl px-5 py-6 shadow-sm opacity-40 hover:opacity-60 transition-opacity duration-200"
            >
              <span className="text-2xl font-black text-brand-mid/20 mb-2 leading-none select-none">
                {services[prevIdx].num}
              </span>
              <p className="font-bold text-brand-deep text-sm leading-snug">
                {services[prevIdx].title}
              </p>
            </button>

            {/* Active card */}
            <div className="flex-[2] md:flex-[1.8] flex flex-col bg-brand-deep rounded-xl px-6 py-8 shadow-lg min-w-0">
              <div className="flex items-start justify-between mb-2">
                <span className="text-3xl font-black text-white/15 leading-none select-none">
                  {current.num}
                </span>
                {current.free && (
                  <span className="text-xs font-semibold bg-white text-brand-mid px-2.5 py-0.5 rounded-full flex-shrink-0">
                    Free
                  </span>
                )}
              </div>
              <h3 className="font-bold text-white text-lg leading-snug mb-3">
                {current.title}
              </h3>
              <p className="text-blue-200 text-sm leading-relaxed">
                {current.short}
              </p>
            </div>

            {/* Next card — desktop only */}
            <button
              onClick={next}
              className="hidden md:flex flex-col flex-1 min-w-0 text-left bg-white rounded-xl px-5 py-6 shadow-sm opacity-40 hover:opacity-60 transition-opacity duration-200"
            >
              <span className="text-2xl font-black text-brand-mid/20 mb-2 leading-none select-none">
                {services[nextIdx].num}
              </span>
              <p className="font-bold text-brand-deep text-sm leading-snug">
                {services[nextIdx].title}
              </p>
            </button>

          </div>

          {/* Right arrow */}
          <button
            onClick={next}
            aria-label="Next service"
            className="flex-shrink-0 self-center w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-brand-deep hover:bg-brand-deep hover:text-white transition-colors duration-200"
          >
            <ChevronRight />
          </button>
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center items-center gap-2 mt-5">
          {services.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Go to service ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === active
                  ? "w-6 bg-brand-mid"
                  : "w-2 bg-brand-mid/25 hover:bg-brand-mid/50"
              }`}
            />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-8 text-center">
          <Link
            href="/services"
            className="inline-block bg-brand-deep text-white font-semibold px-8 py-3 rounded-full shadow-md hover:bg-brand-mid hover:-translate-y-0.5 transition-all duration-200"
          >
            See All Services
          </Link>
        </div>
      </div>
    </section>
  );
}
