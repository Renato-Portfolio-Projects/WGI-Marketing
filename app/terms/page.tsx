import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — WGI Marketing",
};

export default function TermsPage() {
  return (
    <div className="flex flex-col">

      <section className="bg-warm-white py-16 px-6 border-b border-gray-100">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-serif font-bold text-3xl md:text-4xl text-charcoal">
            Terms of Service
          </h1>
          <p className="text-charcoal/50 text-sm mt-2">Last updated: April 2026</p>
        </div>
      </section>

      <section className="bg-warm-white py-16 px-6">
        <div className="max-w-3xl mx-auto flex flex-col gap-10">

          {[
            {
              heading: "Agreement",
              body: "By using this website or engaging WGI Marketing for services, you agree to these terms. If you do not agree, please do not use this website or our services.",
            },
            {
              heading: "Services",
              body: "WGI Marketing provides Meta advertising consulting services including ad account setup, campaign creation, optimization, and related advisory work. Specific deliverables and terms are agreed upon between WGI Marketing and the client prior to engagement.",
            },
            {
              heading: "No Guarantees",
              body: "Advertising results vary by business, industry, budget, and many other factors. WGI Marketing does not guarantee specific advertising outcomes, including reach, leads, or return on ad spend. We commit to applying genuine expertise and effort on your behalf.",
            },
            {
              heading: "Client Responsibilities",
              body: "Clients are responsible for providing accurate information, appropriate access to their Meta Business Manager and ad accounts, and ensuring their business and advertising comply with Meta's policies and applicable laws.",
            },
            {
              heading: "Intellectual Property",
              body: "Content, copy, and strategies developed by WGI Marketing for a client are intended for that client's use. WGI Marketing retains the right to reference the nature of work performed (without disclosing confidential client information) for portfolio purposes.",
            },
            {
              heading: "Limitation of Liability",
              body: "WGI Marketing is not liable for ad account suspensions, policy violations by Meta, or losses resulting from factors outside our control. Our liability is limited to the fees paid for the specific service in question.",
            },
            {
              heading: "Governing Law",
              body: "These terms are governed by the laws of the Province of Ontario, Canada.",
            },
          ].map(({ heading, body }) => (
            <div key={heading}>
              <h2 className="font-serif font-bold text-xl text-charcoal mb-3">{heading}</h2>
              <p className="text-charcoal/80 leading-relaxed">{body}</p>
            </div>
          ))}

          <div>
            <h2 className="font-serif font-bold text-xl text-charcoal mb-3">Contact</h2>
            <p className="text-charcoal/80 leading-relaxed">
              For questions about these terms, reach out to us at{" "}
              <span className="font-medium text-charcoal">@wgimarketing</span> on Facebook
              or Instagram, or use the{" "}
              <a href="/contact" className="text-amber underline hover:text-charcoal transition-colors duration-200">
                contact form
              </a>
              .
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}
