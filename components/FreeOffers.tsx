import Link from "next/link";

export default function FreeOffers() {
  return (
    <section className="bg-charcoal py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-serif font-bold text-3xl md:text-4xl text-amber mb-3">
          Try Before You Commit
        </h2>
        <p className="text-white/70 mb-12 max-w-2xl leading-relaxed">
          We believe you should see value before spending a dollar. That&apos;s why we offer
          two completely free services — no obligation, no pressure.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Free Meta Business Audit */}
          <div className="border border-amber/30 rounded-xl p-8 bg-white/5 hover:-translate-y-1 hover:shadow-md transition-all duration-200">
            <h3 className="font-serif font-bold text-xl text-white mb-4">
              Free Meta Business Audit
            </h3>
            <p className="text-white/70 text-sm leading-relaxed mb-2">
              We&apos;ll review your existing Meta setup — pages, ad accounts, Business Manager,
              and configuration — and give you an honest assessment of what&apos;s working,
              what isn&apos;t, and what to fix first.
            </p>
            <p className="text-amber/80 text-sm font-medium mb-8">
              No cost. No commitment.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-amber text-charcoal font-semibold px-6 py-3 rounded-lg hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 text-sm"
            >
              Request a Free Audit
            </Link>
          </div>

          {/* Free Strategy Call */}
          <div className="border border-amber/30 rounded-xl p-8 bg-white/5 hover:-translate-y-1 hover:shadow-md transition-all duration-200">
            <h3 className="font-serif font-bold text-xl text-white mb-4">
              Free Strategy Call
            </h3>
            <p className="text-white/70 text-sm leading-relaxed mb-2">
              Up to one hour. We&apos;ll talk through your business, your goals, and whether
              Meta advertising even makes sense for where you&apos;re at right now.
              If it doesn&apos;t, we&apos;ll tell you that too.
            </p>
            <p className="text-amber/80 text-sm font-medium mb-8">
              No hard sell. Ever.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-amber text-charcoal font-semibold px-6 py-3 rounded-lg hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 text-sm"
            >
              Book a Free Call
            </Link>
          </div>

        </div>

        {/* One-per-business note */}
        <p className="mt-8 text-white/40 text-sm">
          Each offer is available once per business — one audit, one call, on us.
          After that, we&apos;re happy to keep the conversation going at our standard rates.
        </p>

      </div>
    </section>
  );
}
