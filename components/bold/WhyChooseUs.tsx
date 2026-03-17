import ScrollReveal from "../ScrollReveal";

const features = [
  {
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>,
    title: "CBSE Curriculum",
    description: "Comprehensive CBSE curriculum designed to build strong academic foundations and critical thinking skills.",
    num: "01",
  },
  {
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
    title: "Smart Classrooms",
    description: "Technology-enabled classrooms with interactive boards and digital learning tools for engaging education.",
    num: "02",
  },
  {
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
    title: "Experienced Teachers",
    description: "Dedicated faculty with years of experience committed to nurturing every child's potential.",
    num: "03",
  },
  {
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    title: "Sports & Activities",
    description: "Wide range of sports, arts, and extracurricular activities for holistic development of every student.",
    num: "04",
  },
];

export default function BoldWhyChooseUs() {
  return (
    <section id="about" className="py-24 md:py-32 bg-[#faf8f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left - Heading */}
          <div className="lg:col-span-4">
            <ScrollReveal direction="left">
              <span className="text-[#d4a853] text-sm font-medium tracking-[0.3em] uppercase flex items-center gap-3 mb-6">
                <span className="w-8 h-px bg-[#d4a853]" />
                Why Choose Us
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-[#052e2b] leading-tight mb-6" style={{ fontFamily: "var(--font-display), sans-serif" }}>
                Shaping Future Leaders
              </h2>
              <p className="text-slate-500 text-base leading-relaxed">
                We provide a nurturing environment where every child discovers their unique potential through world-class education and holistic development.
              </p>
            </ScrollReveal>
          </div>

          {/* Right - Feature list */}
          <div className="lg:col-span-8">
            <div className="space-y-0 divide-y divide-slate-200">
              {features.map((feature, index) => (
                <ScrollReveal key={feature.title} direction="right" delay={index * 100}>
                  <div className="group flex items-start gap-6 py-8 first:pt-0 last:pb-0 cursor-default hover:pl-4 transition-all duration-500">
                    <span className="text-4xl font-extralight text-[#d4a853]/40 shrink-0 w-14 text-right" style={{ fontFamily: "var(--font-display), sans-serif" }}>
                      {feature.num}
                    </span>
                    <div className="w-12 h-12 bg-[#0f766e]/10 text-[#0f766e] flex items-center justify-center shrink-0 group-hover:bg-[#0f766e] group-hover:text-white transition-all duration-500">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[#052e2b] mb-1 group-hover:text-[#0f766e] transition-colors" style={{ fontFamily: "var(--font-display), sans-serif" }}>
                        {feature.title}
                      </h3>
                      <p className="text-slate-500 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
