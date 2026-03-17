import ScrollReveal from "../ScrollReveal";

const galleryItems = [
  { title: "Annual Day Celebration", color: "from-blue-500 to-indigo-600", span: "col-span-2 row-span-2" },
  { title: "Science Exhibition", color: "from-emerald-500 to-teal-600", span: "" },
  { title: "Sports Day", color: "from-orange-500 to-red-600", span: "" },
  { title: "Classroom Activity", color: "from-purple-500 to-pink-600", span: "" },
  { title: "Art Workshop", color: "from-amber-500 to-orange-600", span: "" },
  { title: "Republic Day", color: "from-teal-500 to-cyan-600", span: "col-span-2" },
];

export default function BoldGallery() {
  return (
    <section id="gallery" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="text-center mb-16">
            <span className="text-[#d4a853] text-sm font-medium tracking-[0.3em] uppercase flex items-center justify-center gap-3 mb-6">
              <span className="w-8 h-px bg-[#d4a853]" />
              Life at School
              <span className="w-8 h-px bg-[#d4a853]" />
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#052e2b] mb-4" style={{ fontFamily: "var(--font-display), sans-serif" }}>
              Photo Gallery
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3">
          {galleryItems.map((item, index) => (
            <ScrollReveal key={item.title} direction="none" delay={index * 120}>
              <div className={`group relative overflow-hidden cursor-pointer h-full ${item.span}`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} transition-transform duration-700 group-hover:scale-110`} />
                <div className="absolute inset-0 bg-[#052e2b]/0 group-hover:bg-[#052e2b]/60 transition-all duration-500 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 text-center">
                    <svg className="w-8 h-8 text-[#d4a853] mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                    <p className="text-white font-medium text-sm">{item.title}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal direction="up" delay={300}>
          <div className="text-center mt-10">
            <a href="#" className="group inline-flex items-center gap-3 bg-[#052e2b] text-white font-semibold px-8 py-3 hover:bg-[#0f766e] transition-all duration-300 hover:-translate-y-0.5 text-sm tracking-wide uppercase">
              View Full Gallery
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
