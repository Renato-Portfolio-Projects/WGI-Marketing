import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact WGI Marketing — Book a Free Audit or Strategy Call",
  description:
    "Get in touch with WGI Marketing. Request a free Meta Business Audit or book a free strategy call. No pressure, no commitment. Ottawa-based Meta advertising support.",
};

export default function ContactPage() {
  return <ContactForm />;
}
