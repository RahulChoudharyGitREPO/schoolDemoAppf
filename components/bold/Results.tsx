import ScrollReveal from "../ScrollReveal";

const toppers10th = [
  { name: "Anish Kumar", score: "98%", color: "from-amber-400 to-orange-500" },
  { name: "Nikita Kumari", score: "96%", color: "from-blue-400 to-indigo-500" },
  { name: "Manjeet Raj", score: "95%", color: "from-emerald-400 to-teal-500" },
  { name: "Sudarshan Kumar", score: "95%", color: "from-purple-400 to-pink-500" },
  { name: "Keshav Kanak Kumar", score: "95%", color: "from-rose-400 to-red-500" },
  { name: "Rishabh Kumar", score: "95%", color: "from-cyan-400 to-blue-500" },
  { name: "Saksham Raj", score: "94.4%", color: "from-teal-400 to-emerald-500" },
  { name: "Tejasvi Dev", score: "94.2%", color: "from-indigo-400 to-blue-500" },
  { name: "Asmit Raj", score: "93.8%", color: "from-orange-400 to-amber-500" },
  { name: "Apoorv Kumar Singh", score: "93.2%", color: "from-pink-400 to-rose-500" },
  { name: "Sonu Sharma", score: "92.6%", color: "from-violet-400 to-purple-500" },
  { name: "Shahil Samrat", score: "91.8%", color: "from-sky-400 to-cyan-500" },
];

export default function BoldResults() {
  return (
    <section id="results" className="py-24 md:py-32 bg-[#052e2b] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="text-center mb-16">
            <span className="text-[#d4a853] text-sm font-medium tracking-[0.3em] uppercase flex items-center justify-center gap-3 mb-6">
              <span className="w-8 h-px bg-[#d4a853]" />
              Academic Excellence
              <span className="w-8 h-px bg-[#d4a853]" />
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "var(--font-display), sans-serif" }}>
              Our Toppers — CBSE 2024-25
            </h2>
            <p className="text-white/50 max-w-2xl mx-auto text-base">
              Another year of success! Celebrating the outstanding achievements of our students.
            </p>
          </div>
        </ScrollReveal>

        {/* Horizontal scrollable on mobile, grid on desktop */}
        <ScrollReveal direction="up" delay={100}>
          <div className="mb-6">
            <h3 className="text-base font-semibold text-[#d4a853] mb-6 text-center tracking-wider uppercase">
              Class X Board Results
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {toppers10th.map((student, index) => (
                <ScrollReveal key={student.name} direction="up" delay={index * 60}>
                  <div className="group flex items-center gap-4 bg-white/5 border border-white/10 p-4 hover:bg-white/10 hover:border-[#d4a853]/30 transition-all duration-300">
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${student.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                      <span className="text-lg font-bold text-white">{student.name.charAt(0)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-white text-sm truncate">{student.name}</h4>
                      <p className="text-white/40 text-xs">Class X, CBSE</p>
                    </div>
                    <span className="text-[#d4a853] font-bold text-lg shrink-0" style={{ fontFamily: "var(--font-display), sans-serif" }}>
                      {student.score}
                    </span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={200}>
          <div className="text-center mt-10">
            <a href="#" className="group inline-flex items-center gap-3 bg-[#d4a853] text-[#052e2b] font-semibold px-8 py-3 hover:bg-[#c49a48] transition-all duration-300 hover:-translate-y-0.5 text-sm tracking-wide uppercase">
              View All Results
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
