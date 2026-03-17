export default function BoldHero() {
  return (
    <section className="relative min-h-screen bg-[#052e2b] overflow-hidden">
      {/* Subtle texture */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full" style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Ccircle cx='1' cy='1' r='1'/%3E%3C/g%3E%3C/svg%3E\")",
        }} />
      </div>

      {/* Gold accent line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#d4a853] to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 min-h-screen flex flex-col justify-center pt-32 pb-20">
        {/* Top badge */}
        <div className="animate-hero-badge mb-12">
          <span className="inline-flex items-center gap-3 text-[#d4a853] text-sm font-medium tracking-[0.3em] uppercase">
            <span className="w-12 h-px bg-[#d4a853]" />
            Admissions Open 2025-26
            <span className="w-12 h-px bg-[#d4a853]" />
          </span>
        </div>

        {/* Main heading - oversized */}
        <h1 className="animate-hero-title mb-8">
          <span className="block text-7xl sm:text-8xl md:text-9xl font-extralight text-white/90 leading-[0.85] tracking-tight" style={{ fontFamily: "var(--font-display), sans-serif" }}>
            Mount Litera
          </span>
          <span className="block text-7xl sm:text-8xl md:text-9xl font-bold text-[#d4a853] leading-[0.85] tracking-tight" style={{ fontFamily: "var(--font-display), sans-serif" }}>
            Zee School
          </span>
        </h1>

        <div className="animate-hero-subtitle flex flex-col sm:flex-row items-start gap-8 mb-12">
          <div className="w-px h-16 bg-[#d4a853]/40 hidden sm:block" />
          <div>
            <p className="text-white/60 text-lg sm:text-xl font-light">
              Barh, Patna &mdash; CBSE Affiliated Upto +2
            </p>
            <p className="text-white/30 text-sm mt-1">
              Affiliation No. 330745 &bull; Nursery to Class XII
            </p>
          </div>
        </div>

        {/* CTA Buttons - minimal */}
        <div className="animate-hero-buttons flex flex-col sm:flex-row gap-4 mb-20">
          <a
            href="#admissions"
            className="group inline-flex items-center gap-3 bg-[#d4a853] hover:bg-[#c49a48] text-[#052e2b] font-semibold px-8 py-4 transition-all duration-300 hover:-translate-y-0.5 text-sm tracking-wide uppercase"
          >
            Apply for Admission
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 border border-white/20 text-white/80 hover:text-white hover:border-white/40 font-medium px-8 py-4 transition-all duration-300 hover:-translate-y-0.5 text-sm tracking-wide uppercase"
          >
            Book Campus Visit
          </a>
        </div>

        {/* Metrics - horizontal strip */}
        <div className="animate-hero-metrics flex flex-wrap gap-12 sm:gap-16 border-t border-white/10 pt-8">
          {[
            { value: "1200+", label: "Students" },
            { value: "95%", label: "Board Results" },
            { value: "50+", label: "Expert Teachers" },
          ].map((metric) => (
            <div key={metric.label}>
              <p className="text-3xl sm:text-4xl font-bold text-[#d4a853]" style={{ fontFamily: "var(--font-display), sans-serif" }}>
                {metric.value}
              </p>
              <p className="text-white/40 text-xs uppercase tracking-widest mt-1">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
