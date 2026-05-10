const services = [
  {
    title: "Meta Ads Setup & Launch",
    description:
      "Getting your business on Meta the right way. From Business Manager to pixel setup, we handle the foundation so your ads have the best possible chance of working from day one.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    title: "Campaign Creation & Optimization",
    description:
      "We build your campaigns by hand using real platform data and Meta best practices. No templates. No guesswork. Just ads designed to perform — and ongoing optimization to keep them that way.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
  },
  {
    title: "Support & Consultation",
    description:
      "Already running ads but not seeing results? We offer ongoing support, performance reviews, and strategy sessions to help you understand what the data is telling you.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
      </svg>
    ),
  },
];

export default function WhatWeDo() {
  return (
    <section className="bg-cream py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2
          className="font-serif font-bold text-3xl md:text-4xl text-charcoal mb-3"
          data-aos="fade-up"
        >
          What We Do
        </h2>
        <p className="text-charcoal/75 mb-12" data-aos="fade-up" data-aos-delay="50">
          Three ways WGI Marketing helps Ottawa businesses grow.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map(({ title, description, icon }, index) => (
            <div
              key={title}
              className="bg-white border border-gray-100 rounded-xl p-8 hover:-translate-y-1 hover:shadow-md transition-all duration-200"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="text-amber mb-5">{icon}</div>
              <h3 className="font-serif font-bold text-lg text-charcoal mb-3">{title}</h3>
              <p className="text-charcoal/80 text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
