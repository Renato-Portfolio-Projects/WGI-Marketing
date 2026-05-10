"use client";

import { useState } from "react";

const FORMSPREE_URL = "https://formspree.io/f/xnjwggny";

const BUDGET_OPTIONS = [
  "Under $500/month",
  "$500–$1,500/month",
  "$1,500–$5,000/month",
  "$5,000+/month",
];

type ServiceType =
  | ""
  | "Online Advertising Onboarding"
  | "Ad Development & Optimization"
  | "Support Issues";

const input =
  "w-full rounded-lg border border-gray-200 px-4 py-3 text-charcoal text-sm focus:outline-none focus:ring-2 focus:ring-amber transition-all duration-150 bg-white";
const label = "block text-sm font-medium text-charcoal mb-1.5";
const optional = <span className="text-charcoal/40 font-normal"> (optional)</span>;

export default function ContactForm() {
  const [serviceType, setServiceType] = useState<ServiceType>("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const isOnboardingOrAd =
    serviceType === "Online Advertising Onboarding" ||
    serviceType === "Ad Development & Optimization";
  const isAdDev = serviceType === "Ad Development & Optimization";
  const isSupport = serviceType === "Support Issues";
  const hasType = serviceType !== "";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!hasType) {
      setError("Please select a service type to continue.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        body: new FormData(e.currentTarget),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* Form card */}
      <div className="max-w-2xl mx-auto w-full bg-white rounded-xl shadow-sm border border-gray-100 p-8 md:p-10">
        <form onSubmit={handleSubmit}>
          {/* Passes the selected type to Formspree so every email is labelled */}
          <input type="hidden" name="form_type" value={serviceType} />

          {/* ── Service type selector ── */}
          <div className="mb-8">
            <label htmlFor="service_type" className={label}>
              What can we help you with?
            </label>
            <select
              id="service_type"
              name="service_type"
              value={serviceType}
              onChange={(e) => {
                setServiceType(e.target.value as ServiceType);
                setError("");
              }}
              required
              className={`${input} cursor-pointer`}
            >
              <option value="" disabled>Select a service type...</option>
              <option value="Online Advertising Onboarding">Online Advertising Onboarding</option>
              <option value="Ad Development & Optimization">Ad Development &amp; Optimization</option>
              <option value="Support Issues">Support Issues</option>
            </select>
            {!hasType && error && (
              <p className="text-red-500 text-xs mt-2">{error}</p>
            )}
          </div>

          {/* ── All fields kept in DOM; shown/hidden via CSS ── */}
          <div className={hasType ? "flex flex-col gap-5" : "hidden"}>

            {/* Full Name + Business Name — all types */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="full_name" className={label}>Full Name</label>
                <input
                  id="full_name" name="full_name" type="text"
                  required={hasType} placeholder="Your full name"
                  className={input}
                />
              </div>
              <div>
                <label htmlFor="business_name" className={label}>Business Name</label>
                <input
                  id="business_name" name="business_name" type="text"
                  required={hasType} placeholder="Your business name"
                  className={input}
                />
              </div>
            </div>

            {/* Ad Account + Pages — Onboarding & AdDev only */}
            <div className={isOnboardingOrAd ? "flex flex-col gap-5" : "hidden"}>
              <div>
                <label htmlFor="ad_account_name" className={label}>
                  Business Ad Account Name{optional}
                </label>
                <input
                  id="ad_account_name" name="ad_account_name" type="text"
                  placeholder="As it appears on Facebook (optional)"
                  className={input}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="facebook_page" className={label}>
                    Facebook Page Name{optional}
                  </label>
                  <input
                    id="facebook_page" name="facebook_page" type="text"
                    placeholder="As it appears on Facebook (optional)"
                    className={input}
                  />
                </div>
                <div>
                  <label htmlFor="instagram_page" className={label}>
                    Instagram Page Name{optional}
                  </label>
                  <input
                    id="instagram_page" name="instagram_page" type="text"
                    placeholder="As it appears on Instagram (optional)"
                    className={input}
                  />
                </div>
              </div>
            </div>

            {/* Email + Phone — all types */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="email" className={label}>Email Address</label>
                <input
                  id="email" name="email" type="email"
                  required={hasType} placeholder="your@email.com"
                  className={input}
                />
              </div>
              <div>
                <label htmlFor="phone" className={label}>Phone Number{optional}</label>
                <input
                  id="phone" name="phone" type="tel"
                  placeholder="Phone number (optional)"
                  className={input}
                />
              </div>
            </div>

            {/* Monthly Budget — AdDev only */}
            <div className={isAdDev ? "" : "hidden"}>
              <label htmlFor="monthly_budget" className={label}>Monthly Ad Budget</label>
              <select
                id="monthly_budget" name="monthly_budget"
                required={isAdDev}
                defaultValue=""
                className={`${input} cursor-pointer`}
              >
                <option value="" disabled>Select a budget range...</option>
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            {/* Ticket Title — Support only */}
            <div className={isSupport ? "" : "hidden"}>
              <label htmlFor="ticket_title" className={label}>Support Ticket Title</label>
              <input
                id="ticket_title" name="ticket_title" type="text"
                required={isSupport}
                placeholder="Brief summary of your issue"
                className={input}
              />
            </div>

            {/* Business description — Onboarding & AdDev */}
            <div className={isOnboardingOrAd ? "" : "hidden"}>
              <label htmlFor="business_description" className={label}>
                Tell us about your business
              </label>
              <textarea
                id="business_description" name="business_description"
                rows={5} required={isOnboardingOrAd}
                placeholder="Tell us about your business, what you sell or offer, and what you're hoping to achieve with Meta advertising."
                className={`${input} resize-none`}
              />
            </div>

            {/* Issue description — Support only */}
            <div className={isSupport ? "" : "hidden"}>
              <label htmlFor="issue_description" className={label}>
                Tell us about your issue
              </label>
              <textarea
                id="issue_description" name="issue_description"
                rows={5} required={isSupport}
                placeholder="Describe the issue you're experiencing in as much detail as you can."
                className={`${input} resize-none`}
              />
            </div>

            {hasType && error && (
              <p className="text-red-500 text-sm">{error}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-amber text-charcoal font-semibold py-3 rounded-lg hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0 mt-2"
            >
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </div>

          {!hasType && !error && (
            <p className="text-charcoal/40 text-sm text-center py-2">
              Select a service type above to continue.
            </p>
          )}
        </form>
      </div>

      {/* ── Success modal ── */}
      {submitted && (
        <div
          className="fixed inset-0 bg-charcoal/70 flex items-center justify-center z-50 px-4"
          onClick={() => setSubmitted(false)}
        >
          <div
            className="bg-white rounded-xl p-8 max-w-md w-full shadow-xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSubmitted(false)}
              aria-label="Close"
              className="absolute top-4 right-5 text-charcoal/40 hover:text-charcoal transition-colors text-2xl leading-none"
            >
              &times;
            </button>
            <h3 className="font-serif font-bold text-xl text-charcoal mb-3">
              Thank you for reaching out!
            </h3>
            <p className="text-charcoal/70 text-sm leading-relaxed mb-6">
              We&apos;ll be in touch with you shortly. In the meantime, feel free
              to follow us and send us a DM:
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="https://facebook.com/wgimarketing"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-charcoal/60 hover:text-charcoal transition-colors"
              >
                Facebook:{" "}
                <span className="font-medium text-charcoal">@wgimarketing</span>
              </a>
              <a
                href="https://instagram.com/wgimarketing"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-charcoal/60 hover:text-charcoal transition-colors"
              >
                Instagram:{" "}
                <span className="font-medium text-charcoal">@wgimarketing</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
