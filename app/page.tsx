import Link from "next/link";
import Image from "next/image";
import ServicesCarousel from "@/components/ServicesCarousel";

export default function HomePage() {
  return (
    <div className="flex flex-col">

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-brand-deep via-[#0e2f55] to-brand-mid text-white py-28 px-6 overflow-hidden">
        {/* Subtle depth orbs */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" aria-hidden="true">
          <div className="absolute top-16 left-8 w-80 h-80 bg-brand-light rounded-full blur-3xl" />
          <div className="absolute bottom-16 right-8 w-96 h-96 bg-brand-mid rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-3xl mx-auto text-center">
          {/* Location pill */}
          <div className="fade-in-up inline-block mb-6">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span className="text-sm text-blue-100">Ottawa, Ontario</span>
            </div>
          </div>

          <h1 className="fade-in-up text-4xl sm:text-5xl font-bold leading-tight mb-3">
            Meta advertising for Ottawa small businesses
          </h1>
          <p className="fade-in-up-delay-1 font-script text-4xl sm:text-5xl text-blue-200 mb-10">
            Because We Get It
          </p>
          <p className="fade-in-up-delay-2 text-lg text-blue-100 mb-10 max-w-xl mx-auto leading-relaxed">
            Helping Ottawa businesses navigate Meta advertising with clarity —
            no jargon, no pressure, no agency overhead.
          </p>
          <div className="fade-in-up-delay-3">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 bg-white text-brand-deep font-semibold px-9 py-3.5 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
            >
              Get Started
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-200">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Who This Is For */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-brand-deep mb-3">
            Who This Is For
          </h2>
          <p className="text-gray-500 mb-10">
            If any of these describe you, you&apos;re in the right place.
          </p>
          <ul className="flex flex-col gap-4">
            {[
              "You're a small business who is ready to expand their clientele with the power and reach of online advertising",
              "You're a small business who is interested in online advertising but does not have the time to commit to it",
              "You're a small business that does not know where to start — Business Manager, pixels, audiences all feel overwhelming",
            ].map((item, i) => (
              <li
                key={item}
                className="flex gap-5 items-start bg-brand-light rounded-xl px-7 py-6 border-l-4 border-brand-mid shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200"
              >
                <span className="text-4xl font-black text-brand-mid/20 leading-none select-none flex-shrink-0 pt-0.5">
                  0{i + 1}
                </span>
                <span className="text-gray-700 leading-relaxed pt-1">{item}</span>
              </li>
            ))}
          </ul>

          {/* Support tagline */}
          <div className="mt-8 py-6 text-center">
            <p className="font-script text-3xl sm:text-4xl text-brand-mid">
              No matter where you are in your advertising journey, we will be there to support you
            </p>
          </div>
        </div>
      </section>

      <ServicesCarousel />

      {/* Why WGI Marketing */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-brand-deep mb-3">
            Why WGI Marketing
          </h2>
          <p className="text-gray-500 mb-10">
            There&apos;s no shortage of marketing agencies. Here&apos;s what makes this
            different.
          </p>
          <ul className="grid sm:grid-cols-2 gap-5">
            {[
              {
                heading: "Real Meta Platform Experience",
                detail:
                  "Worked inside Meta systems as a consultant — not just as an advertiser, but supporting agencies and clients at scale.",
              },
              {
                heading: "Local to Ottawa",
                detail:
                  "We're here. Available for in-person collaboration and familiar with the local business environment.",
              },
              {
                heading: "Personal, Hands-On Approach",
                detail:
                  "No account hand-offs, no junior staff. You work directly with someone who knows what they're doing.",
              },
              {
                heading: "No Agency Complexity",
                detail:
                  "No retainers you don't understand, no layers of process. Just clear work and honest communication.",
              },
            ].map(({ heading, detail }) => (
              <li
                key={heading}
                className="bg-brand-deep text-white rounded-xl px-6 py-6 shadow-md hover:bg-brand-mid transition-colors duration-200"
              >
                <p className="font-bold text-white mb-2">{heading}</p>
                <p className="text-blue-200 text-sm leading-relaxed">{detail}</p>
              </li>
            ))}

            {/* Full-width fifth card */}
            <li className="sm:col-span-2 bg-brand-light rounded-xl px-6 py-6 shadow-sm border-l-4 border-brand-mid">
              <p className="font-bold text-brand-deep mb-1">Consistent Communication, Always Included</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Regular email correspondence and scheduled calls up to one hour are a standard part of every engagement — not an add-on, not something you have to ask for. You stay informed and you stay in control.
              </p>
            </li>
          </ul>
        </div>
      </section>

      {/* Free Audit & Consultation */}
      <section className="bg-gradient-to-br from-brand-mid to-brand-deep text-white py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          {/* FREE attention badge */}
          <div className="badge-pop inline-flex items-center gap-2 bg-white text-brand-mid font-bold px-5 py-2 rounded-full shadow-lg text-sm mb-6">
            <span aria-hidden="true">✦</span>
            No Cost &nbsp;·&nbsp; No Commitment &nbsp;·&nbsp; Zero Obligation
            <span aria-hidden="true">✦</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">
            Start With Something Free
          </h2>
          <p className="text-blue-100 mb-10 max-w-xl mx-auto leading-relaxed">
            Not sure if this is right for your business? That&apos;s exactly why we
            offer these at no cost and no obligation.
          </p>
          <div className="grid sm:grid-cols-2 gap-5 text-left mb-10">
            {[
              {
                title: "Free Meta Business Audit",
                points: [
                  "Review of your current pages and ad accounts",
                  "Identify setup issues",
                  "Honest readiness assessment",
                ],
              },
              {
                title: "Free Strategy Call",
                points: [
                  "Up to 1 hour — no hard sell",
                  "Talk through your business and goals",
                  "We'll tell you honestly if ads make sense for you",
                ],
              },
            ].map(({ title, points }) => (
              <div
                key={title}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-6 py-6 hover:bg-white/15 transition-colors duration-200"
              >
                <h3 className="font-bold text-lg mb-4">{title}</h3>
                <ul className="flex flex-col gap-2.5">
                  {points.map((p) => (
                    <li key={p} className="flex gap-2.5 items-start text-sm text-blue-100">
                      <span className="mt-0.5 text-blue-300 font-bold flex-shrink-0">✓</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Link
            href="/contact"
            className="inline-block bg-white text-brand-mid font-semibold px-9 py-3.5 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
          >
            Contact Us
          </Link>
        </div>
      </section>

      {/* The Team */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-brand-deep mb-6">
            The Team
          </h2>

          {/* Renato */}
          <div className="bg-brand-light rounded-xl overflow-hidden shadow-sm border-l-4 border-brand-mid mb-4">
            {/* Headshot placeholder — replace with <Image src="/renato.jpg" ... /> when photo is ready */}
            <div className="w-full bg-brand-mid/10 flex items-center justify-center py-14 border-b border-brand-mid/15">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-brand-mid/20 flex items-center justify-center mx-auto mb-3">
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-brand-mid/50" aria-hidden="true">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                </div>
                <p className="text-brand-mid/50 text-xs font-medium tracking-widest uppercase">Headshot Coming Soon</p>
              </div>
            </div>
            <div className="px-8 py-8">
              <p className="text-gray-700 mb-4 leading-relaxed">
                I spent three years working as a marketing consultant at Accenture
                on Facebook and Meta contracts — advising agencies on their ad
                strategies, supporting high-profile clients, and working inside
                Meta&apos;s platform tools at a level most advertisers never see.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                I know what gets flagged, what actually performs, and what
                businesses consistently get wrong when they try to run ads on
                their own. I started WGI Marketing to apply that knowledge
                directly — working with small and local businesses who need clear
                guidance, not another agency pitch.
              </p>
              <p className="text-gray-700 leading-relaxed">
                If you&apos;re building something real and want someone who actually
                understands the platform in your corner — that&apos;s what this is.
              </p>
              <div className="mt-6 pt-5 border-t border-brand-mid/20">
                <p className="font-bold text-brand-deep">Renato Perocchio</p>
                <p className="text-sm text-gray-500 mt-0.5">
                  Meta Certified Media Buying Professional · Ottawa, Ontario
                </p>
              </div>
            </div>
          </div>

          {/* Dean */}
          <div className="flex gap-5 items-center bg-white rounded-xl px-6 py-5 shadow-sm border border-gray-100">
            <div className="relative w-[120px] h-[120px] rounded-full overflow-hidden flex-shrink-0 border-2 border-brand-mid/20 shadow-md">
              <Image src="/Dean4.jpg" alt="Dean" fill className="object-cover" />
            </div>
            <div>
              <p className="font-bold text-brand-deep">Dean</p>
              <p className="text-xs text-gray-400 mt-0.5">Also goes by (Beanzers)</p>
              <p className="text-sm text-brand-mid font-medium mt-1">
                Chief Morale Officer · Ottawa, Ontario
              </p>
              <p className="text-sm text-gray-500 mt-1.5">
                Our most valued team member and our good boy
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-brand-deep text-white py-12 px-6">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Let&apos;s See If This Is Right For Your Business
          </h2>
          <p className="text-blue-200 mb-8 leading-relaxed">
            No pressure. No commitment. Just an honest conversation about where
            you&apos;re at and what might actually help.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-brand-deep font-semibold px-9 py-3.5 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
          >
            Contact Us
          </Link>
        </div>
      </section>

    </div>
  );
}
