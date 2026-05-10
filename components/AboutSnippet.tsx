import Image from "next/image";

export default function AboutSnippet() {
  return (
    <section className="bg-cream py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-serif font-bold text-2xl text-charcoal mb-6">
          The Team
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* Founder placeholder */}
          <div className="bg-white border border-gray-100 rounded-xl p-7 flex items-start gap-5">
            <div className="w-20 h-20 rounded-full bg-charcoal/10 flex items-center justify-center flex-shrink-0">
              <svg
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-charcoal/40"
                aria-hidden="true"
              >
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <div>
              <p className="font-serif font-bold text-charcoal">The Founder</p>
              <p className="text-charcoal/50 text-xs mt-0.5">Photo and bio coming soon</p>
              <p className="text-charcoal/70 text-sm mt-3 leading-relaxed">
                Three years inside Meta&apos;s advertising platform — experience, philosophy,
                and the reason WGI exists. Full story coming soon.
              </p>
            </div>
          </div>

          {/* Dean */}
          <div className="bg-white border border-gray-100 rounded-xl p-7 flex items-center gap-5">
            <div className="relative w-24 h-24 rounded-full overflow-hidden flex-shrink-0 border-2 border-amber/20">
              <Image src="/Dean4.jpg" alt="Dean, Chief Morale Officer" fill className="object-cover" />
            </div>
            <div>
              <p className="font-serif font-bold text-charcoal">Dean</p>
              <p className="text-charcoal/40 text-xs mt-0.5">Also goes by Beanzers</p>
              <p className="text-amber text-sm font-medium mt-1">Chief Morale Officer</p>
              <p className="text-charcoal/65 text-sm mt-1">
                Ottawa&apos;s most enthusiastic team member. Our good boy.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
