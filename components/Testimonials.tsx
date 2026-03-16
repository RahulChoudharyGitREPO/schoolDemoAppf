import ScrollReveal from "./ScrollReveal";

const testimonials = [
  {
    name: "Ashutosh Kumar",
    role: "Excise Inspector",
    review:
      "I have seen a drastic change in my child both in studies and extracurricular activities. The teachers are very supportive and caring.",
    color: "from-blue-400 to-indigo-500",
  },
  {
    name: "Dr. Arun Prasad Singh",
    role: "Professor",
    review:
      "The school provides an excellent learning environment. My child has developed confidence and a love for learning since joining.",
    color: "from-emerald-400 to-teal-500",
  },
  {
    name: "Punam Singh",
    role: "Parent",
    review:
      "Mount Litera Zee School truly focuses on holistic development. The smart classrooms and extracurricular activities are impressive.",
    color: "from-purple-400 to-pink-500",
  },
  {
    name: "Kumar Vivek",
    role: "NTPC Deputy Manager",
    review:
      "The school's teaching methodology (Litera Octave) is unique and very effective. My child enjoys going to school every day.",
    color: "from-amber-400 to-orange-500",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <ScrollReveal direction="up">
          <div className="text-center mb-16">
            <span className="text-accent-500 font-semibold text-sm uppercase tracking-wider">
              Testimonials
            </span>
            <h2 className="section-heading mt-3">What Parents Say</h2>
            <p className="section-subheading">
              Hear from parents whose children thrive at Mount Litera Zee School.
            </p>
          </div>
        </ScrollReveal>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={testimonial.name} direction="up" delay={index * 150}>
              <div className="group bg-slate-50 rounded-2xl p-6 md:p-8 border border-slate-100 hover:shadow-xl hover:border-accent-200 transition-all duration-500 flex flex-col hover:-translate-y-2">
                {/* Quote icon */}
                <svg
                  className="w-8 h-8 text-accent-400 mb-4 shrink-0 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H0z" />
                </svg>

                <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-1">
                  &ldquo;{testimonial.review}&rdquo;
                </p>

                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center shrink-0 transition-transform duration-500 group-hover:scale-110`}
                  >
                    <span className="text-white font-bold text-sm">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-primary-500 text-sm">
                      {testimonial.name}
                    </p>
                    <p className="text-slate-400 text-xs">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
