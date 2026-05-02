import Link from "next/link";
import type { Metadata } from "next";
import ServicesAccordion from "@/components/ServicesAccordion";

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

      {/* Accordion service list */}
      <section className="bg-gradient-to-b from-brand-light/30 to-white py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <ServicesAccordion />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-deep text-white py-16 px-6">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-3">
            Not Sure What You Need?
          </h2>
          <p className="text-blue-200 mb-8 leading-relaxed">
            Start with the free audit or a strategy call. We&apos;ll take a
            look at where you&apos;re at and give you an honest answer.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-brand-deep font-semibold px-9 py-3.5 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
          >
            Contact Us
          </Link>
        </div>
      </section>

    </div>
  );
}
