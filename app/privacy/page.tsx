import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — WGI Marketing",
};

export default function PrivacyPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-brand-deep text-white py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold">Privacy Policy</h1>
          <p className="text-blue-200 mt-2 text-sm">
            Last updated: April 2026
          </p>
        </div>
      </section>

      <section className="bg-white py-16 px-6">
        <div className="max-w-3xl mx-auto prose prose-gray max-w-none">
          <div className="flex flex-col gap-8 text-gray-700 leading-relaxed">
            <div>
              <h2 className="text-xl font-bold text-brand-deep mb-3">
                Overview
              </h2>
              <p>
                WGI Marketing (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is committed to
                protecting your privacy. This policy explains what information
                we collect, how we use it, and your rights.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-brand-deep mb-3">
                Information we collect
              </h2>
              <p>
                When you submit the contact form on this website, we collect the
                information you provide: your name, email address, phone number
                (if provided), and your message. This information is submitted
                via Formspree and is used solely to respond to your inquiry.
              </p>
              <p className="mt-3">
                We do not collect payment information, create accounts, or track
                browsing behavior at this time.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-brand-deep mb-3">
                How we use your information
              </h2>
              <p>We use the information you submit to:</p>
              <ul className="list-disc pl-5 mt-2 flex flex-col gap-1">
                <li>Respond to your inquiry</li>
                <li>Assess whether our services may be a fit for you</li>
                <li>Follow up on any ongoing communication</li>
              </ul>
              <p className="mt-3">
                We do not sell, rent, or share your information with third
                parties for marketing purposes.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-brand-deep mb-3">
                Third-party services
              </h2>
              <p>
                This website uses Formspree to process contact form submissions.
                Formspree&apos;s privacy policy governs how they handle your data.
                This site is hosted on Vercel. No analytics or tracking tools
                are currently active on this site.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-brand-deep mb-3">
                Your rights
              </h2>
              <p>
                You may request that we delete any personal information you have
                submitted at any time. To do so, contact us at{" "}
                <a
                  href="mailto:renatohb40@gmail.com"
                  className="text-brand-mid hover:underline"
                >
                  renatohb40@gmail.com
                </a>
                .
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-brand-deep mb-3">
                Changes to this policy
              </h2>
              <p>
                We may update this policy from time to time. The date at the top
                of this page reflects when it was last updated.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-brand-deep mb-3">
                Contact
              </h2>
              <p>
                If you have any questions about this privacy policy, you can
                reach us at{" "}
                <a
                  href="mailto:renatohb40@gmail.com"
                  className="text-brand-mid hover:underline"
                >
                  renatohb40@gmail.com
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
