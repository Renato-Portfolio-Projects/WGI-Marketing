import type { Metadata } from "next";
import CTABanner from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "About — WGI Marketing",
  description:
    "WGI stands for We Get It. Three years inside Meta's advertising platform, working with 100+ client accounts monthly. Now helping Ottawa businesses do it right.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col">

      {/* Page content */}
      <article className="bg-warm-white py-20 px-6">
        <div className="max-w-2xl mx-auto">

          <h1 className="font-serif font-bold text-4xl md:text-5xl text-charcoal mb-3">
            About WGI Marketing
          </h1>
          <p className="font-serif italic text-xl text-charcoal/60 mb-12">
            The name says it all.
          </p>

          <div className="flex flex-col gap-5 text-charcoal/80 leading-relaxed mb-14">
            <p>
              WGI stands for &ldquo;We Get It&rdquo; — and that&apos;s not a tagline we came up
              with in a boardroom. It&apos;s a promise built from three years of hands-on
              experience working directly on Meta&apos;s advertising platform, managing over
              100 client accounts monthly and delivering real, measurable results for
              businesses across retail, entertainment, healthcare, and beyond.
            </p>
            <p>
              We&apos;ve seen what works. We&apos;ve seen what doesn&apos;t. And we&apos;ve seen what
              happens when businesses trust the wrong people with their ad spend.
            </p>
          </div>

          <h2 className="font-serif font-bold text-2xl md:text-3xl text-charcoal mb-5">
            Why We Started WGI
          </h2>
          <div className="flex flex-col gap-5 text-charcoal/80 leading-relaxed mb-14">
            <p>
              The digital advertising space is crowded with consultants selling confidence
              they haven&apos;t earned. Templated campaigns, recycled strategies — dressed up
              and sold at agency prices to businesses that deserve better.
            </p>
            <p>
              We started WGI because Ottawa&apos;s small and medium businesses deserve access
              to the same level of expertise that major brands pay premium agencies for —
              without the corporate markup, the revolving door of account managers, or the
              one-size-fits-all approach.
            </p>
            <p>
              You built your business with your own hands. Your advertising strategy should
              be built the same way.
            </p>
          </div>

          <h2 className="font-serif font-bold text-2xl md:text-3xl text-charcoal mb-5">
            What Makes Us Different
          </h2>
          <div className="flex flex-col gap-5 text-charcoal/80 leading-relaxed mb-14">
            <p>
              Every campaign we build is built by a person who understands your business.
              Every optimization decision is grounded in real platform data, real Meta best
              practices, and real experience — not guesswork, not templated, and not shortcuts.
            </p>
            <p>
              We love numbers. We love data. And we believe that the best advertising decisions
              aren&apos;t made on gut feel — they&apos;re made by people who know how to read what
              the platform is actually telling you and act on it with intention.
            </p>
            <p>
              That&apos;s the difference between spending money on ads and investing in them.
            </p>
          </div>

          <h2 className="font-serif font-bold text-2xl md:text-3xl text-charcoal mb-5">
            How We Work
          </h2>
          <p className="font-serif italic text-xl text-charcoal/70 mb-8">
            Simple. Transparent. Human.
          </p>
          <div className="flex flex-col gap-5 text-charcoal/80 leading-relaxed">
            <p>
              You provide the content. We handle the rest — from campaign development and
              audience targeting to ongoing optimization and results reviews. We move at your
              pace, communicate clearly, and we mean it when we say we&apos;re open to meeting
              you in person.
            </p>
            <p>
              We&apos;re an Ottawa business serving Ottawa businesses. That matters to us.
            </p>
            <p>
              No long-term commitments before we&apos;ve proven our value. No jargon. No runaround.
            </p>
            <p className="font-medium text-charcoal">
              Just results, from people who get it.
            </p>
          </div>

        </div>
      </article>

      <CTABanner />
    </div>
  );
}
