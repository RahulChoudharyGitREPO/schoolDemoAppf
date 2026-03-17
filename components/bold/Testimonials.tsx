import ScrollReveal from "../ScrollReveal";

const testimonials = [
  { name: "Ashutosh Kumar", role: "Excise Inspector", review: "I have seen a drastic change in my child both in studies and extracurricular activities. The teachers are very supportive and caring.", color: "from-blue-400 to-indigo-500" },
  { name: "Dr. Arun Prasad Singh", role: "Professor", review: "The school provides an excellent learning environment. My child has developed confidence and a love for learning since joining.", color: "from-emerald-400 to-teal-500" },
  { name: "Punam Singh", role: "Parent", review: "Mount Litera Zee School truly focuses on holistic development. The smart classrooms and extracurricular activities are impressive.", color: "from-purple-400 to-pink-500" },
  { name: "Kumar Vivek", role: "NTPC Deputy Manager", review: "The school's teaching methodology (Litera Octave) is unique and very effective. My child enjoys going to school every day.", color: "from-amber-400 to-orange-500" },
];

export default function BoldTestimonials() {
  return (
    <section className="py-24 md:py-32 bg-[#faf8f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="text-center mb-16">
            <span className="text-[#d4a853] text-sm font-medium tracking-[0.3em] uppercase flex items-center justify-center gap-3 mb-6">
              <span className="w-8 h-px bg-[#d4a853]" />
              Testimonials
              <span className="w-8 h-px bg-[#d4a853]" />
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#052e2b] mb-4" style={{ fontFamily: "var(--font-display), sans-serif" }}>
              What Parents Say
            </h2>
          </div>
        </ScrollReveal>

        {/* Stacked full-width testimonials */}
        <div className="space-y-6">
          {testimonials.map((t, index) => (
            <ScrollReveal key={t.name} direction={index % 2 === 0 ? "left" : "right"} delay={index * 100}>
              <div className={`group flex flex-col md:flex-row items-start gap-6 md:gap-10 p-8 bg-white border border-slate-100 hover:shadow-lg hover:border-[#0f766e]/10 transition-all duration-500 ${
                index % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}>
                {/* Avatar + Info */}
                <div className={`flex items-center gap-4 shrink-0 ${index % 2 !== 0 ? "md:flex-row-reverse" : ""}`}>
                  <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center shadow-lg`}>
                    <span className="text-white font-bold text-xl">{t.name.charAt(0)}</span>
                  </div>
                  <div className={index % 2 !== 0 ? "md:text-right" : ""}>
                    <p className="font-semibold text-[#052e2b]" style={{ fontFamily: "var(--font-display), sans-serif" }}>{t.name}</p>
                    <p className="text-[#0f766e] text-sm">{t.role}</p>
                  </div>
                </div>

                {/* Quote */}
                <div className="flex-1">
                  <svg className="w-8 h-8 text-[#d4a853]/30 mb-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H0z" />
                  </svg>
                  <p className="text-slate-600 text-base leading-relaxed italic">
                    &ldquo;{t.review}&rdquo;
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
