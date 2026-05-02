"use client";

import { useState } from "react";
import {
  containsProfanity,
  isEmailAllowed,
  INQUIRY_OPTIONS,
  FORMSPREE_ENDPOINTS,
  type InquiryType,
} from "@/lib/contactValidation";

declare global {
  interface Window {
    grecaptcha?: {
      getResponse: () => string;
      reset: () => void;
    };
  }
}

const RECAPTCHA_SITE_KEY = "6Lep2tQsAAAAAE2igRvQE9esp8n6dSAjq3ogYgDq";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  function validate(data: FormData): Record<string, string> {
    const errors: Record<string, string> = {};

    const name = (data.get("name") as string | null)?.trim() ?? "";
    const email = (data.get("email") as string | null)?.trim() ?? "";
    const message = (data.get("message") as string | null)?.trim() ?? "";
    const inquiry = (data.get("inquiry_type") as string | null)?.trim() ?? "";

    if (!name) {
      errors.name = "Name is required.";
    } else if (containsProfanity(name)) {
      errors.name = "Please use an appropriate name.";
    }

    if (!email) {
      errors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Please enter a valid email address.";
    } else if (!isEmailAllowed(email)) {
      errors.email = "Please use a valid email address.";
    }

    if (!message) {
      errors.message = "Message is required.";
    } else if (message.length < 10) {
      errors.message = "Message is too short — tell us a bit more.";
    }

    if (!inquiry) {
      errors.inquiry_type = "Please select an inquiry type.";
    }

    if (!window.grecaptcha?.getResponse()) {
      errors.captcha = "Please confirm you are not a robot.";
    }

    return errors;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(false);

    const form = e.currentTarget;
    const data = new FormData(form);

    const errors = validate(data);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setFieldErrors({});
    setLoading(true);

    const inquiryType = (data.get("inquiry_type") as InquiryType) ?? "advertising";
    const endpoint = FORMSPREE_ENDPOINTS[inquiryType];

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setSubmitted(true);
        window.grecaptcha?.reset();
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col">
      {/* Page header */}
      <section className="bg-gradient-to-br from-brand-deep via-[#0e2f55] to-brand-mid text-white py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">Get in touch</h1>
          <p className="text-blue-100 text-lg max-w-xl">
            No hard sell, no pressure. Fill out the form and we&apos;ll get back to
            you to figure out if this is a good fit.
          </p>
        </div>
      </section>

      {/* Form section */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-xl mx-auto">
          {submitted ? (
            <div className="bg-brand-light rounded-xl px-8 py-10 text-center shadow-sm">
              <h2 className="text-xl font-bold text-brand-deep mb-3">
                Thanks for reaching out!
              </h2>
              <p className="text-gray-600">
                We&apos;ll be in touch soon — typically within one business day.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-mid focus:border-transparent transition"
                  placeholder="Your name"
                />
                {fieldErrors.name && (
                  <p className="text-red-500 text-xs mt-1">{fieldErrors.name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-mid focus:border-transparent transition"
                  placeholder="your@email.com"
                />
                {fieldErrors.email && (
                  <p className="text-red-500 text-xs mt-1">{fieldErrors.email}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Phone{" "}
                  <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-mid focus:border-transparent transition"
                  placeholder="613-000-0000"
                />
              </div>

              {/* Inquiry Type */}
              <div>
                <label
                  htmlFor="inquiry_type"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Inquiry Type <span className="text-red-500">*</span>
                </label>
                <select
                  id="inquiry_type"
                  name="inquiry_type"
                  required
                  defaultValue=""
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-brand-mid focus:border-transparent transition"
                >
                  <option value="" disabled>
                    Select an inquiry type
                  </option>
                  {INQUIRY_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                {fieldErrors.inquiry_type && (
                  <p className="text-red-500 text-xs mt-1">{fieldErrors.inquiry_type}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-1.5"
                >
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-mid focus:border-transparent transition resize-none"
                  placeholder="Tell us a bit about your business and what you're looking for..."
                />
                {fieldErrors.message && (
                  <p className="text-red-500 text-xs mt-1">{fieldErrors.message}</p>
                )}
              </div>

              {/* reCAPTCHA */}
              <div>
                <div className="g-recaptcha" data-sitekey={RECAPTCHA_SITE_KEY} />
                {fieldErrors.captcha && (
                  <p className="text-red-500 text-xs mt-1">{fieldErrors.captcha}</p>
                )}
              </div>

              {error && (
                <p className="text-red-500 text-sm">
                  Something went wrong. Please try again or email us directly
                  at renatohb40@gmail.com.
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="bg-brand-deep text-white font-semibold px-9 py-3.5 rounded-full shadow-lg hover:shadow-xl hover:bg-brand-mid hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0 disabled:shadow-lg"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
