import Link from "next/link";
import type { Metadata } from "next";
import ServicesMap from "@/components/ServicesMap";

export const metadata: Metadata = {
  title: "Services We Offer — WGI Marketing",
  description:
    "Meta Ads Manager onboarding, Business Manager setup, Facebook and Instagram page creation, campaign creation, and optimization for Ottawa businesses.",
};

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
            <span
              className="text-brand-mid font-black text-lg leading-none flex-shrink-0 mt-0.5"
              aria-hidden="true"
            >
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

          {/* Isometric services map (desktop) / card list (mobile) */}
          <ServicesMap />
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
