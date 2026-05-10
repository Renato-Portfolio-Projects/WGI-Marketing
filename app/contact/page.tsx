import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact WGI Marketing — Book a Free Audit or Strategy Call",
  description:
    "Get in touch with WGI Marketing. Request a free Meta Business Audit or book a free strategy call. No pressure, no commitment. Ottawa-based Meta advertising support.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col">

      {/* Page header */}
      <section className="bg-warm-white py-16 px-6 border-b border-gray-100">
        <div className="max-w-2xl mx-auto">
          <h1 className="font-serif font-bold text-3xl md:text-4xl text-charcoal">
            Get In Touch
          </h1>
          <p className="text-charcoal/70 leading-relaxed mt-3 max-w-xl">
            Whether you&apos;re ready to start or just have questions — we&apos;d love to
            hear from you. First conversation is always free.
          </p>
        </div>
      </section>

      {/* Form section */}
      <section className="bg-warm-white py-14 px-6">
        <ContactForm />
      </section>

    </div>
  );
}
