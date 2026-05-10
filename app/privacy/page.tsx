import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — WGI Marketing",
};

export default function PrivacyPage() {
  return (
    <div className="flex flex-col">

      <section className="bg-warm-white py-16 px-6 border-b border-gray-100">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-serif font-bold text-3xl md:text-4xl text-charcoal">
            Privacy Policy
          </h1>
          <p className="text-charcoal/50 text-sm mt-2">Last updated: April 2026</p>
        </div>
      </section>

      <section className="bg-warm-white py-16 px-6">
        <div className="max-w-3xl mx-auto flex flex-col gap-10">

          <div>
            <h2 className="font-serif font-bold text-xl text-charcoal mb-3">Overview</h2>
            <p className="text-charcoal/80 leading-relaxed">
              WGI Marketing (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) is committed to protecting your
              privacy. This policy explains what information we collect, how we use it,
              and your rights.
            </p>
          </div>

          <div>
            <h2 className="font-serif font-bold text-xl text-charcoal mb-3">Information We Collect</h2>
            <p className="text-charcoal/80 leading-relaxed">
              When you submit the contact form on this website, we collect the information
              you provide: your name, email address, phone number (if provided), and your
              message. This information is submitted via Formspree and is used solely to
              respond to your inquiry.
            </p>
            <p className="text-charcoal/80 leading-relaxed mt-3">
              We do not collect payment information, create accounts, or track browsing
              behavior at this time.
            </p>
          </div>

          <div>
            <h2 className="font-serif font-bold text-xl text-charcoal mb-3">How We Use Your Information</h2>
            <p className="text-charcoal/80 leading-relaxed mb-3">We use the information you submit to:</p>
            <ul className="flex flex-col gap-2">
              {[
                "Respond to your inquiry",
                "Assess whether our services may be a fit for you",
                "Follow up on any ongoing communication",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber mt-2.5 flex-shrink-0" aria-hidden="true" />
                  <span className="text-charcoal/80 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-charcoal/80 leading-relaxed mt-3">
              We do not sell, rent, or share your information with third parties for
              marketing purposes.
            </p>
          </div>

          <div>
            <h2 className="font-serif font-bold text-xl text-charcoal mb-3">Third-Party Services</h2>
            <p className="text-charcoal/80 leading-relaxed">
              This website uses Formspree to process contact form submissions. Formspree&apos;s
              privacy policy governs how they handle your data. This site is hosted on
              Vercel. No analytics or tracking tools are currently active on this site.
            </p>
          </div>

          <div>
            <h2 className="font-serif font-bold text-xl text-charcoal mb-3">Your Rights</h2>
            <p className="text-charcoal/80 leading-relaxed">
              You may request that we delete any personal information you have submitted at
              any time. To do so, reach out at{" "}
              <span className="font-medium text-charcoal">@wgimarketing</span> on Facebook
              or Instagram, or use the{" "}
              <a href="/contact" className="text-amber underline hover:text-charcoal transition-colors duration-200">
                contact form
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="font-serif font-bold text-xl text-charcoal mb-3">Changes to This Policy</h2>
            <p className="text-charcoal/80 leading-relaxed">
              We may update this policy from time to time. The date at the top of this page
              reflects when it was last updated.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}
