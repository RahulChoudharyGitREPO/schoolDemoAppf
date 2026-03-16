"use client";

import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

const faqs = [
  {
    question: "What is the admission process?",
    answer:
      "Admissions for 2025-26 are open for classes Nursery to XI. Parents need to fill the admission form (available online and at the school office), submit required documents (birth certificate, Aadhar card, previous report card, passport photos), and attend an interaction session. For detailed steps, contact our admission office at 07033338888.",
  },
  {
    question: "What is the fee structure?",
    answer:
      "Our fee structure is designed to be affordable while maintaining high education standards. Fees vary by class and include tuition, development charges, and activity fees. Transport fees are separate based on distance. Contact our admission office at 07033338888 or email admission@mountliterabarh.com for the detailed fee chart.",
  },
  {
    question: "Does the school provide transport facility?",
    answer:
      "Yes, we provide GPS-enabled school transport covering all major routes in Barh and surrounding areas including Bakhtiyarpur, Mokama, and Harnaut. Our buses are equipped with safety features, CCTV cameras, and trained drivers. Route-wise details and fees are available at the school office.",
  },
  {
    question: "What are the school timings?",
    answer:
      "Summer session (April-September): 7:30 AM to 1:30 PM. Winter session (October-March): 8:00 AM to 2:00 PM. Pre-Primary (Nursery to UKG) follows half-day timings. The school operates Monday to Saturday with alternate Saturdays off.",
  },
  {
    question: "What extracurricular activities are offered?",
    answer:
      "We offer a wide range of activities including sports (cricket, football, basketball, athletics), performing arts (music, dance, drama), visual arts (painting, craft), clubs (science, math, literary, eco), yoga and meditation, and inter-school competitions. Our Litera Octave methodology ensures holistic development.",
  },
  {
    question: "Is there a scholarship programme?",
    answer:
      "Yes, we offer merit-based scholarships for academically outstanding students, sports achievers, and students from economically weaker sections. Scholarships are awarded based on performance in entrance tests and previous academic records. Contact the admission office for eligibility criteria and application process.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="text-center mb-16">
            <span className="text-accent-500 font-semibold text-sm uppercase tracking-wider">
              Have Questions?
            </span>
            <h2 className="section-heading mt-3">Frequently Asked Questions</h2>
            <p className="section-subheading">
              Find answers to the most common questions from parents about our school.
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <ScrollReveal key={index} direction="up" delay={index * 80}>
              <div
                className={`rounded-2xl border transition-all duration-300 ${
                  openIndex === index
                    ? "border-accent-200 bg-accent-50/50 shadow-md"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 md:p-6 text-left gap-4"
                  aria-expanded={openIndex === index}
                >
                  <span
                    className={`font-semibold text-sm md:text-base transition-colors ${
                      openIndex === index ? "text-primary-500" : "text-slate-700"
                    }`}
                  >
                    {faq.question}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                      openIndex === index
                        ? "bg-accent-500 text-white rotate-45"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <p className="px-5 md:px-6 pb-5 md:pb-6 text-slate-500 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal direction="up" delay={500}>
          <div className="text-center mt-10">
            <p className="text-slate-500 text-sm">
              Still have questions?{" "}
              <a
                href="#contact"
                className="text-primary-500 font-semibold hover:text-accent-500 transition-colors"
              >
                Contact us
              </a>{" "}
              or use our{" "}
              <span className="text-primary-500 font-semibold">
                AI Chat Assistant
              </span>{" "}
              for instant answers.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
