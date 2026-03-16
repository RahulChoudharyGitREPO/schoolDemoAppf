import ScrollReveal from "./ScrollReveal";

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

export default function Results() {
  return (
    <section id="results" className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <ScrollReveal direction="up">
          <div className="text-center mb-16">
            <span className="text-accent-500 font-semibold text-sm uppercase tracking-wider">
              Academic Excellence
            </span>
            <h2 className="section-heading mt-3">Our Toppers — CBSE 2024–25</h2>
            <p className="section-subheading">
              Another year of success! Celebrating the outstanding achievements of our
              students in CBSE Board Examinations.
            </p>
          </div>
        </ScrollReveal>

        {/* 10th Toppers */}
        <ScrollReveal direction="up" delay={100}>
          <div className="mb-8">
            <h3 className="text-xl font-bold text-primary-500 mb-6 text-center">
              <span className="inline-flex items-center gap-2">
                <svg className="w-6 h-6 text-accent-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                Class X Board Results
              </span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-5">
              {toppers10th.map((student, index) => (
                <ScrollReveal key={student.name} direction="up" delay={index * 80}>
                  <div className="group bg-white rounded-2xl p-4 md:p-5 text-center shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100 hover:border-accent-200 hover:-translate-y-2">
                    {/* Avatar */}
                    <div
                      className={`w-16 h-16 md:w-20 md:h-20 mx-auto rounded-full bg-gradient-to-br ${student.color} flex items-center justify-center mb-3 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}
                    >
                      <span className="text-xl md:text-2xl font-bold text-white">
                        {student.name.charAt(0)}
                      </span>
                    </div>

                    {/* Score Badge */}
                    <div className="inline-flex items-center bg-accent-50 text-accent-700 font-bold text-xs md:text-sm px-2.5 py-1 rounded-full mb-2 group-hover:bg-accent-500 group-hover:text-white transition-colors duration-300">
                      {student.score}
                    </div>

                    <h4 className="font-semibold text-primary-500 text-xs md:text-sm leading-tight">
                      {student.name}
                    </h4>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* View All Results */}
        <ScrollReveal direction="up" delay={200}>
          <div className="text-center mt-10">
            <a
              href="#"
              className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-semibold px-8 py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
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
