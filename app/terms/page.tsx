import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — WGI Marketing",
};

export default function TermsPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-brand-deep text-white py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold">Terms of Service</h1>
          <p className="text-blue-200 mt-2 text-sm">
            Last updated: April 2026
          </p>
        </div>
      </section>

      <section className="bg-white py-16 px-6">
        <div className="max-w-3xl mx-auto flex flex-col gap-8 text-gray-700 leading-relaxed">
          <div>
            <h2 className="text-xl font-bold text-brand-deep mb-3">
              Agreement
            </h2>
            <p>
              By using this website or engaging WGI Marketing for services, you
              agree to these terms. If you do not agree, please do not use this
              website or our services.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-brand-deep mb-3">
              Services
            </h2>
            <p>
              WGI Marketing provides Meta advertising consulting services
              including ad account setup, campaign creation, optimization, and
              related advisory work. Specific deliverables and terms are agreed
              upon between WGI Marketing and the client prior to engagement.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-brand-deep mb-3">
              No guarantees
            </h2>
            <p>
              Advertising results vary by business, industry, budget, and many
              other factors. WGI Marketing does not guarantee specific
              advertising outcomes, including reach, leads, or return on ad
              spend. We commit to applying genuine expertise and effort on your
              behalf.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-brand-deep mb-3">
              Client responsibilities
            </h2>
            <p>
              Clients are responsible for providing accurate information,
              appropriate access to their Meta Business Manager and ad accounts,
              and ensuring their business and advertising comply with Meta&apos;s
              policies and applicable laws.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-brand-deep mb-3">
              Intellectual property
            </h2>
            <p>
              Content, copy, and strategies developed by WGI Marketing for a
              client are intended for that client&apos;s use. WGI Marketing retains
              the right to reference the nature of work performed (without
              disclosing confidential client information) for portfolio
              purposes.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-brand-deep mb-3">
              Limitation of liability
            </h2>
            <p>
              WGI Marketing is not liable for ad account suspensions, policy
              violations by Meta, or losses resulting from factors outside our
              control. Our liability is limited to the fees paid for the
              specific service in question.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-brand-deep mb-3">
              Governing law
            </h2>
            <p>
              These terms are governed by the laws of the Province of Ontario,
              Canada.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-brand-deep mb-3">
              Contact
            </h2>
            <p>
              For questions about these terms, contact us at{" "}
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
      </section>
    </div>
  );
}
