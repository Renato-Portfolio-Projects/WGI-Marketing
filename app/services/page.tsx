import type { Metadata } from "next";
import CTABanner from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Services We Offer — WGI Marketing",
  description:
    "Meta Ads setup, campaign creation, optimization, Business Manager security, and free audits for Ottawa businesses. Here's exactly what you get.",
};

const services = [
  {
    title: "Meta Ads Setup & Launch",
    intro:
      "Most businesses jump into Meta advertising before the foundation is properly in place. A misconfigured ad account, a missing pixel, or a disorganized Business Manager can quietly drain your budget before a single real customer ever sees your ad. The frustrating part is that most people never know it is happening.\n\nWe make sure everything is built correctly from the start, or we clean up what is already broken, so your ads have the best possible chance of working on day one.",
    bullets: [
      "Business Manager setup or cleanup",
      "Ad account configuration",
      "Pixel installation (the tool that tracks what happens after someone clicks your ad, when applicable)",
      "Campaign structure setup",
      "First campaign launch",
    ],
    tagline: "A strong foundation is the difference between ads that spend money and ads that make it.",
  },
  {
    title: "Campaign Creation",
    intro:
      "Running an ad is easy. Running an ad that reaches the right people, says the right thing, and moves them to act is a different skill entirely. And beyond the click, beyond the conversion, there is something more important at stake: how your business is perceived by the people who see it.\n\nEvery campaign we build is treated as a piece of your brand, not just a transaction. The words, the structure, the audience, the objective — all of it shapes how potential customers feel about your business the moment they encounter it. We want that feeling to be one worth coming back to.\n\nWe do not use templates or recycled structures. Every campaign starts with your business, your audience, and your goal.",
    bullets: [
      "Audience targeting setup so your ads reach people most likely to care",
      "Ad copy guidance to help you say the right thing in the right way",
      "Creative structure planning because how your ad looks and flows matters more than most people think",
      "Campaign objective selection so Meta optimizes for real results, not vanity numbers",
      "Launch-ready campaign build",
    ],
    tagline: "The right message, in front of the right people, builds more than revenue. It builds recognition.",
  },
  {
    title: "Campaign Optimization",
    intro:
      "Launching a campaign is just the beginning. The real work happens after — reading the data, understanding what it is telling you, and making smart adjustments before small inefficiencies become expensive ones.\n\nMost business owners do not have the time or platform experience to do this well. We monitor your campaigns on an ongoing basis and make decisions based on what the numbers are actually saying, not gut feel. The goal is never just short-term performance. It is learning what your audience responds to so every campaign builds on the last.",
    bullets: [
      "Performance monitoring to keep a close eye on how your ads are doing",
      "Budget adjustments that shift spend toward what is working",
      "Audience refinement based on real results, not assumptions",
      "Ad iteration and creative testing to find what resonates",
      "Ongoing performance improvements",
    ],
    tagline: "Good advertising does not just convert. It compounds.",
  },
  {
    title: "Meta Business Setup & Security",
    intro:
      "Your Meta Business Manager is the backbone of everything — your pages, your ad accounts, your billing, your team access. When it is set up incorrectly, things break. When it is not secured properly, you risk losing access to your own business assets entirely.\n\nWe have seen what happens when this goes wrong. We set it up right, lock it down, and make sure you are always in control of your own presence on the platform.",
    bullets: [
      "Business Manager setup",
      "Facebook Page and ad account linking",
      "Admin permissions and access setup so the right people have the right level of access",
      "Security best practices to protect your account from common threats and lockouts",
      "Fixing broken or flagged setups",
    ],
    tagline: "Your Meta presence is a business asset. We make sure it stays yours.",
  },
  {
    title: "Free Meta Audit",
    intro:
      "Not sure if your current Meta setup is working the way it should? Most businesses we speak with have at least one thing misconfigured, and many have several. The problem is you usually cannot tell from the outside.\n\nWe will take a thorough look at your existing setup and give you an honest, plain-language assessment of what is in good shape and what needs attention. No sales pitch. No obligation to work with us after. We would rather tell you the truth upfront than sell you something you do not need yet.",
    bullets: [
      "Full review of your current Meta Business Manager, pages, and ad accounts",
      "Issue and gap identification",
      "Clear, jargon-free improvement suggestions",
      "An honest assessment of whether you are ready to run ads effectively",
    ],
    tagline: "Sometimes the most valuable thing we can offer is a straight answer.",
  },
];

export default function ServicesPage() {
  return (
    <div className="flex flex-col">

      {/* Page header */}
      <section className="bg-warm-white py-16 px-6 border-b border-gray-100">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-serif font-bold text-4xl md:text-5xl text-charcoal mb-3">
            Services We Offer
          </h1>
          <p className="text-charcoal/70 text-lg leading-relaxed">
            Here is exactly what you get. No fluff — just a clear breakdown of
            what each service covers, and what it means for your business.
          </p>
        </div>
      </section>

      {/* Stacked service blocks */}
      {services.map(({ title, intro, bullets, tagline }, i) => (
        <section
          key={title}
          className={`py-16 px-6 ${i % 2 === 0 ? "bg-cream" : "bg-warm-white"}`}
        >
          <div className="max-w-3xl mx-auto">

            <h2 className="font-serif font-bold text-2xl md:text-3xl text-charcoal mb-6">
              {title}
            </h2>

            {/* Intro — shaded box contrasts with section background; amber left bar ties to brand */}
            <div
              className={`border-l-4 border-amber rounded-r-xl px-6 py-5 mb-8 flex flex-col gap-4 ${
                i % 2 === 0 ? "bg-warm-white" : "bg-cream"
              }`}
            >
              {intro.split("\n\n").map((para, j) => (
                <p key={j} className="text-charcoal/75 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>

            <ul className="flex flex-col gap-3 mb-8">
              {bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-amber mt-2.5 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-charcoal/80 leading-relaxed">{bullet}</span>
                </li>
              ))}
            </ul>

            <p className="font-serif italic text-charcoal/60 text-sm border-l-2 border-amber pl-4">
              {tagline}
            </p>

          </div>
        </section>
      ))}

      <CTABanner />
    </div>
  );
}
