import Link from "next/link";

export default function CTABanner() {
  return (
    <section className="bg-charcoal py-10 px-6">
      <div className="max-w-2xl mx-auto text-center" data-aos="fade-up">
        <h2 className="font-serif font-bold text-3xl md:text-4xl text-amber mb-4">
          Ready to Stop Guessing?
        </h2>
        <p className="text-white/70 leading-relaxed mb-8">
          Let&apos;s talk about what Meta Ads can do for your business.
          First conversation is always free.
        </p>
        <Link
          href="/contact"
          className="inline-block bg-amber text-charcoal font-semibold px-6 py-3 rounded-lg hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200"
        >
          Let&apos;s Get Started
        </Link>
      </div>
    </section>
  );
}
