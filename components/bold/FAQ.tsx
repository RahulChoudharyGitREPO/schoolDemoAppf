"use client";

import { useState } from "react";
import ScrollReveal from "../ScrollReveal";

const faqs = [
  { question: "What is the admission process?", answer: "Admissions for 2025-26 are open for classes Nursery to XI. Parents need to fill the admission form (available online and at the school office), submit required documents (birth certificate, Aadhar card, previous report card, passport photos), and attend an interaction session. For detailed steps, contact our admission office at 07033338888." },
  { question: "What is the fee structure?", answer: "Our fee structure is designed to be affordable while maintaining high education standards. Fees vary by class and include tuition, development charges, and activity fees. Transport fees are separate based on distance. Contact our admission office at 07033338888 or email admission@mountliterabarh.com for the detailed fee chart." },
  { question: "Does the school provide transport facility?", answer: "Yes, we provide GPS-enabled school transport covering all major routes in Barh and surrounding areas including Bakhtiyarpur, Mokama, and Harnaut. Our buses are equipped with safety features, CCTV cameras, and trained drivers. Route-wise details and fees are available at the school office." },
  { question: "What are the school timings?", answer: "Summer session (April-September): 7:30 AM to 1:30 PM. Winter session (October-March): 8:00 AM to 2:00 PM. Pre-Primary (Nursery to UKG) follows half-day timings. The school operates Monday to Saturday with alternate Saturdays off." },
  { question: "What extracurricular activities are offered?", answer: "We offer a wide range of activities including sports (cricket, football, basketball, athletics), performing arts (music, dance, drama), visual arts (painting, craft), clubs (science, math, literary, eco), yoga and meditation, and inter-school competitions. Our Litera Octave methodology ensures holistic development." },
  { question: "Is there a scholarship programme?", answer: "Yes, we offer merit-based scholarships for academically outstanding students, sports achievers, and students from economically weaker sections. Scholarships are awarded based on performance in entrance tests and previous academic records. Contact the admission office for eligibility criteria and application process." },
];

export default function BoldFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left heading */}
          <div className="lg:col-span-4">
            <ScrollReveal direction="left">
              <span className="text-[#d4a853] text-sm font-medium tracking-[0.3em] uppercase flex items-center gap-3 mb-6">
                <span className="w-8 h-px bg-[#d4a853]" />
                FAQ
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-[#052e2b] leading-tight mb-6" style={{ fontFamily: "var(--font-display), sans-serif" }}>
                Frequently Asked Questions
              </h2>
              <p className="text-slate-500 text-base leading-relaxed mb-6">
                Find answers to the most common questions from parents about our school.
              </p>
              <p className="text-slate-400 text-sm">
                Still have questions?{" "}
                <a href="#contact" className="text-[#0f766e] font-semibold hover:text-[#d4a853] transition-colors">Contact us</a>
              </p>
            </ScrollReveal>
          </div>

          {/* Right - Accordion */}
          <div className="lg:col-span-8">
            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <ScrollReveal key={index} direction="right" delay={index * 60}>
                  <div className={`border transition-all duration-300 ${
                    openIndex === index ? "border-[#0f766e] bg-[#0f766e]/5" : "border-slate-200 hover:border-slate-300"
                  }`}>
                    <button
                      onClick={() => setOpenIndex(openIndex === index ? null : index)}
                      className="w-full flex items-center justify-between p-5 text-left gap-4"
                      aria-expanded={openIndex === index}
                    >
                      <span className={`font-semibold text-sm transition-colors ${openIndex === index ? "text-[#0f766e]" : "text-slate-700"}`} style={{ fontFamily: "var(--font-display), sans-serif" }}>
                        {faq.question}
                      </span>
                      <span className={`w-8 h-8 flex items-center justify-center shrink-0 transition-all duration-300 ${
                        openIndex === index ? "bg-[#0f766e] text-white rotate-45" : "bg-slate-100 text-slate-500"
                      }`}>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </span>
                    </button>
                    <div className={`overflow-hidden transition-all duration-300 ${openIndex === index ? "max-h-96" : "max-h-0"}`}>
                      <p className="px-5 pb-5 text-slate-500 text-sm leading-relaxed">{faq.answer}</p>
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
