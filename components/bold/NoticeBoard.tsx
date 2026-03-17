import ScrollReveal from "../ScrollReveal";

const downloads = [
  { title: "Admission Form", type: "PDF", icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>, description: "Download the admission form for 2025-26" },
  { title: "Holiday Homework", type: "PDF", icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>, description: "Class-wise holiday homework assignments" },
  { title: "Exam Date Sheet", type: "PDF", icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>, description: "PT & Pre-Board exam schedule" },
  { title: "School Prospectus", type: "PDF", icon: <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>, description: "Complete school information brochure" },
];

export default function BoldNoticeBoard() {
  return (
    <section className="py-24 md:py-32 bg-[#052e2b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="text-center mb-16">
            <span className="text-[#d4a853] text-sm font-medium tracking-[0.3em] uppercase flex items-center justify-center gap-3 mb-6">
              <span className="w-8 h-px bg-[#d4a853]" />
              Downloads & Notices
              <span className="w-8 h-px bg-[#d4a853]" />
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "var(--font-display), sans-serif" }}>
              Important Resources
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {downloads.map((item, index) => (
            <ScrollReveal key={item.title} direction="up" delay={index * 100}>
              <a href="#" className="group flex items-center gap-5 p-5 border border-white/10 hover:border-[#d4a853]/30 hover:bg-white/5 transition-all duration-300">
                <div className="w-12 h-12 bg-[#d4a853] text-[#052e2b] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="font-semibold text-white text-sm" style={{ fontFamily: "var(--font-display), sans-serif" }}>{item.title}</h3>
                    <span className="text-[10px] font-bold bg-red-500/20 text-red-400 px-1.5 py-0.5 uppercase">{item.type}</span>
                  </div>
                  <p className="text-white/40 text-xs">{item.description}</p>
                </div>
                <svg className="w-5 h-5 text-white/20 group-hover:text-[#d4a853] transition-all group-hover:translate-y-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
