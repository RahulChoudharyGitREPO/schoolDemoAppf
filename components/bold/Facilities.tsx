import ScrollReveal from "../ScrollReveal";

const facilities = [
  { icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>, title: "Smart Classrooms", description: "Interactive digital boards and modern learning tools for an engaging classroom experience." },
  { icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>, title: "Science Labs", description: "Well-equipped Physics, Chemistry, and Biology labs for hands-on practical learning." },
  { icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>, title: "Library", description: "A vast collection of books, journals, and digital resources to inspire young minds." },
  { icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>, title: "Sports Ground", description: "Spacious playground with facilities for cricket, football, basketball, and athletics." },
  { icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>, title: "Transport Facility", description: "Safe and reliable GPS-enabled school transport covering all major routes in Barh." },
  { icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" /></svg>, title: "Art & Music", description: "Dedicated spaces for art, music, and dance to nurture creativity and self-expression." },
];

export default function BoldFacilities() {
  return (
    <section id="facilities" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="text-center mb-16">
            <span className="text-[#d4a853] text-sm font-medium tracking-[0.3em] uppercase flex items-center justify-center gap-3 mb-6">
              <span className="w-8 h-px bg-[#d4a853]" />
              Our Campus
              <span className="w-8 h-px bg-[#d4a853]" />
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#052e2b] mb-4" style={{ fontFamily: "var(--font-display), sans-serif" }}>
              World-Class Facilities
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-base">
              Our campus is equipped with modern amenities to provide the best learning environment.
            </p>
          </div>
        </ScrollReveal>

        {/* Alternating left-right layout */}
        <div className="space-y-6">
          {facilities.map((facility, index) => (
            <ScrollReveal key={facility.title} direction={index % 2 === 0 ? "left" : "right"} delay={index * 80}>
              <div className={`group flex items-center gap-6 p-6 border border-slate-100 hover:border-[#0f766e]/20 hover:shadow-lg transition-all duration-500 ${
                index % 2 === 0 ? "" : "flex-row-reverse text-right"
              }`}>
                <div className="w-14 h-14 bg-[#0f766e] text-white flex items-center justify-center shrink-0 group-hover:bg-[#d4a853] group-hover:text-[#052e2b] transition-all duration-500">
                  {facility.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-[#052e2b] text-lg mb-1" style={{ fontFamily: "var(--font-display), sans-serif" }}>
                    {facility.title}
                  </h3>
                  <p className="text-slate-500 text-sm">{facility.description}</p>
                </div>
                <span className="text-6xl font-extralight text-slate-100 shrink-0 hidden md:block" style={{ fontFamily: "var(--font-display), sans-serif" }}>
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
