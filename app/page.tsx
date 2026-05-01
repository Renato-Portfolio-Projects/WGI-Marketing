import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex flex-col">

      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-deep via-[#0e2f55] to-brand-mid text-white py-28 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="fade-in-up text-4xl sm:text-5xl font-bold leading-tight mb-3">
            Marketing that understands your business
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
              className="inline-block bg-white text-brand-deep font-semibold px-9 py-3.5 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
            >
              Get Started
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

      {/* What We Do */}
      <section className="bg-brand-light py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-brand-deep mb-3">
            What We Do
          </h2>
          <p className="text-gray-500 mb-10">
            We handle the Meta advertising side so you can focus on running your
            business.
          </p>
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              {
                num: "01",
                title: "Meta Ads Manager Onboarding",
                desc: "Ad account creation, pixel setup, campaign structure — everything configured correctly from the start.",
              },
              {
                num: "02",
                title: "Campaign Creation",
                desc: "Audience targeting, ad copy structure, and a launch-ready campaign built for your goals.",
              },
              {
                num: "03",
                title: "Campaign Optimization",
                desc: "Ongoing monitoring, budget adjustments, and improvements to keep performance strong.",
              },
            ].map(({ num, title, desc }) => (
              <div
                key={title}
                className="bg-white rounded-xl px-6 pt-6 pb-7 shadow-sm border-t-4 border-brand-mid hover:-translate-y-1 hover:shadow-md transition-all duration-200"
              >
                <p className="text-3xl font-black text-brand-mid/20 mb-3 leading-none">{num}</p>
                <h3 className="font-bold text-brand-deep mb-2">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/services"
              className="text-brand-mid font-semibold hover:underline underline-offset-4"
            >
              See All Services →
            </Link>
          </div>
        </div>
      </section>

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
          <div className="bg-brand-light rounded-xl px-8 py-8 shadow-sm border-l-4 border-brand-mid mb-4">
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
            <div className="mt-6 pt-5 border-t border-blue-200">
              <p className="font-bold text-brand-deep">Renato Perocchio</p>
              <p className="text-sm text-gray-500 mt-0.5">
                Meta Certified Media Buying Professional · Ottawa, Ontario
              </p>
            </div>
          </div>

          {/* Dean */}
          <div className="flex gap-5 items-center bg-white rounded-xl px-6 py-5 shadow-sm border border-gray-100">
            {/* Photo placeholder — swap this div for an <img> when Dean's photo is ready */}
            <div className="w-16 h-16 rounded-full bg-gray-100 flex-shrink-0 flex items-center justify-center text-2xl select-none">
              🐾
            </div>
            <div>
              <p className="font-bold text-brand-deep">Dean</p>
              <p className="text-xs text-gray-400 mt-0.5">Also goes by Beanzers</p>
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
      <section className="bg-brand-deep text-white py-20 px-6">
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
