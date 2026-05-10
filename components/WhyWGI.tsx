const statements = [
  "Every step — strategy, setup, and optimization — has a person behind it.",
  "Real Meta platform experience. Not textbook theory.",
  "You work directly with someone who knows the platform — no hand-offs, no junior staff.",
];

const stats = [
  { value: "3+", label: "Years of hands-on Meta platform experience" },
  { value: "100+", label: "Client accounts managed monthly" },
];

export default function WhyWGI() {
  return (
    <section className="bg-warm-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left — statements + paragraph */}
          <div>
            <h2
              className="font-serif font-bold text-3xl md:text-4xl text-charcoal mb-10"
              data-aos="fade-up"
            >
              Why WGI Marketing
            </h2>
            <ul className="flex flex-col gap-6 mb-10">
              {statements.map((s, index) => (
                <li
                  key={s}
                  className="flex gap-4 items-start"
                  data-aos="fade-left"
                  data-aos-delay={index * 100}
                >
                  <span className="text-amber font-bold text-lg mt-0.5 flex-shrink-0">—</span>
                  <span className="text-charcoal/85 leading-relaxed">{s}</span>
                </li>
              ))}
            </ul>
            <p
              className="text-charcoal/75 leading-relaxed text-sm border-l-2 border-amber/40 pl-5"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              We use the best tools available — AI included — but every strategy
              and optimization decision is made by someone who understands your business
              and has worked inside Meta systems at scale.
              That&apos;s not a constraint. It&apos;s the whole point.
            </p>
          </div>

          {/* Right — stats + Ottawa callout */}
          <div className="flex flex-col gap-4">

            {/* Number stats */}
            <div className="bg-cream rounded-xl p-8" data-aos="fade-up">
              <div className="flex flex-col gap-6">
                {stats.map(({ value, label }, i) => (
                  <div
                    key={value}
                    className={`flex gap-5 items-start ${
                      i < stats.length - 1 ? "border-b border-charcoal/10 pb-6" : ""
                    }`}
                  >
                    <span className="font-serif font-bold text-3xl text-amber leading-none flex-shrink-0 w-20">
                      {value}
                    </span>
                    <span className="text-charcoal/80 text-sm leading-relaxed pt-1">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Ottawa — styled as a bonus, not a stat */}
            <div
              className="rounded-xl border border-amber/30 bg-amber/5 px-6 py-4 flex items-center gap-4"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-amber flex-shrink-0"
                aria-hidden="true"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <div>
                <p className="font-semibold text-charcoal text-sm">Ottawa-based</p>
                <p className="text-charcoal/65 text-xs mt-0.5 leading-relaxed">
                  Available for in-person meetings — because some conversations work better face to face.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
