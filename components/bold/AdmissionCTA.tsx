import ScrollReveal from "../ScrollReveal";

export default function BoldAdmissionCTA() {
  return (
    <section id="admissions" className="py-24 md:py-32 bg-[#0f766e] relative overflow-hidden">
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full" style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Ccircle cx='1' cy='1' r='1'/%3E%3C/g%3E%3C/svg%3E\")",
        }} />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <div>
            <ScrollReveal direction="left">
              <span className="text-[#d4a853] text-sm font-medium tracking-[0.3em] uppercase flex items-center gap-3 mb-6">
                <span className="w-8 h-px bg-[#d4a853]" />
                Limited Seats
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6" style={{ fontFamily: "var(--font-display), sans-serif" }}>
                Admissions Open<br />
                <span className="text-[#d4a853]">2025-26</span>
              </h2>
              <p className="text-white/60 text-base leading-relaxed mb-8">
                Give your child the gift of quality education. Join the Mount Litera Zee School family and watch them flourish.
              </p>
              <p className="text-white/30 text-sm">
                Classes Nursery to XII &bull; CBSE Affiliated &bull; Call: 07033338888
              </p>
            </ScrollReveal>
          </div>

          {/* Right - CTA Cards */}
          <div>
            <ScrollReveal direction="right" delay={200}>
              <div className="space-y-4">
                <a href="#contact" className="group block bg-[#d4a853] p-6 hover:bg-[#c49a48] transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[#052e2b] font-bold text-lg" style={{ fontFamily: "var(--font-display), sans-serif" }}>Apply Now</p>
                      <p className="text-[#052e2b]/60 text-sm">Start your admission process today</p>
                    </div>
                    <svg className="w-6 h-6 text-[#052e2b] transition-transform group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </a>
                <a href="#contact" className="group block border border-white/20 p-6 hover:border-white/40 hover:bg-white/5 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-bold text-lg" style={{ fontFamily: "var(--font-display), sans-serif" }}>Schedule Campus Visit</p>
                      <p className="text-white/50 text-sm">See our facilities in person</p>
                    </div>
                    <svg className="w-6 h-6 text-white/50 transition-transform group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
