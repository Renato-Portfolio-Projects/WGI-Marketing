"use client";

import Link from "next/link";
import { useTypewriter } from "@/hooks/useTypewriter";

export default function HeroSection() {
  const { displayText } = useTypewriter();

  return (
    <section className="min-h-screen bg-warm-white flex flex-col items-center justify-center px-6 py-20">
      {/*
        max-w-4xl centers the block on the page.
        No text-center here — content is left-aligned so "We help businesses"
        never moves and the typewriter always starts from the same left position.
      */}
      <div className="max-w-4xl w-full mx-auto">

        <h1 className="font-serif font-bold text-3xl md:text-4xl lg:text-5xl text-charcoal leading-tight">
          {/* Line 1 — completely static, never shifts */}
          <span className="block">We help businesses</span>
          {/* Line 2 — typewriter grows right from the same left edge */}
          <span className="block min-h-[1.2em]">
            {displayText}
            <span className="animate-blink text-amber ml-0.5" aria-hidden="true">|</span>
          </span>
        </h1>

        <p className="font-serif italic text-2xl md:text-3xl text-coral mt-6">
          ...Because{" "}
          <span className="font-bold">We Get It</span>
        </p>

        {/* CTA */}
        <div className="mt-8" data-aos="fade-up" data-aos-delay="200">
          <Link
            href="/contact"
            className="inline-block bg-amber text-charcoal font-semibold px-6 py-3 rounded-lg hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200"
          >
            Let&apos;s Get Started
          </Link>
        </div>

        {/* Video placeholder */}
        <div className="mt-12 w-full max-w-2xl aspect-video bg-cream rounded-xl border-2 border-dashed border-amber/30 flex flex-col items-center justify-center gap-3">
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-charcoal/30"
            aria-hidden="true"
          >
            <path d="M23 7l-7 5 7 5V7z" />
            <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
          </svg>
          <p className="text-charcoal/40 text-sm font-sans">Intro Video — Coming Soon</p>
        </div>

      </div>
    </section>
  );
}
