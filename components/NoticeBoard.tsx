import ScrollReveal from "./ScrollReveal";

const downloads = [
  {
    title: "Admission Form",
    type: "PDF",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    color: "from-blue-500 to-indigo-500",
    description: "Download the admission form for 2025-26",
  },
  {
    title: "Holiday Homework",
    type: "PDF",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    color: "from-emerald-500 to-teal-500",
    description: "Class-wise holiday homework assignments",
  },
  {
    title: "Exam Date Sheet",
    type: "PDF",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    color: "from-amber-500 to-orange-500",
    description: "PT & Pre-Board exam schedule",
  },
  {
    title: "School Prospectus",
    type: "PDF",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    color: "from-purple-500 to-pink-500",
    description: "Complete school information brochure",
  },
];

export default function NoticeBoard() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="text-center mb-16">
            <span className="text-accent-500 font-semibold text-sm uppercase tracking-wider">
              Downloads & Notices
            </span>
            <h2 className="section-heading mt-3">Important Resources</h2>
            <p className="section-subheading">
              Download important documents and stay updated with school notices.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {downloads.map((item, index) => (
            <ScrollReveal key={item.title} direction="up" delay={index * 120}>
              <a
                href="#"
                className="group block bg-slate-50 hover:bg-white rounded-2xl p-5 border border-slate-100 hover:border-accent-200 hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} text-white flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}
                >
                  {item.icon}
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-bold text-primary-500 text-sm">
                    {item.title}
                  </h3>
                  <span className="text-[10px] font-bold bg-red-100 text-red-600 px-1.5 py-0.5 rounded uppercase">
                    {item.type}
                  </span>
                </div>

                <p className="text-slate-500 text-xs leading-relaxed mb-3">
                  {item.description}
                </p>

                <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent-600 group-hover:text-accent-500 transition-colors">
                  <svg className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download
                </span>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
