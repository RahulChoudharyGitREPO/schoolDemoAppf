"use client";

import { useState } from "react";
import ScrollReveal from "../ScrollReveal";

interface FormErrors { parentName?: string; phone?: string; childClass?: string; }

export default function BoldContactSection() {
  const [formData, setFormData] = useState({ parentName: "", phone: "", childClass: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [showModal, setShowModal] = useState(false);

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!formData.parentName.trim()) e.parentName = "Please enter your name";
    if (!formData.phone.trim()) e.phone = "Please enter your phone number";
    else if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) e.phone = "Enter a valid 10-digit number";
    if (!formData.childClass) e.childClass = "Please select a class";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setShowModal(true);
    setFormData({ parentName: "", phone: "", childClass: "", message: "" });
    setErrors({});
  };

  const inputClass = (err?: string) =>
    `w-full px-4 py-3 border outline-none transition-all duration-300 text-sm ${
      err ? "border-red-300 focus:border-red-400 focus:ring-2 focus:ring-red-500/20" : "border-slate-200 focus:border-[#0f766e] focus:ring-2 focus:ring-[#0f766e]/20 hover:border-slate-300"
    }`;

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#faf8f5]">
      {/* Success Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="relative bg-white shadow-2xl p-8 max-w-sm w-full text-center animate-[scaleIn_0.3s_ease-out]">
            <div className="w-16 h-16 bg-[#0f766e] flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2" style={{ fontFamily: "var(--font-display), sans-serif" }}>Inquiry Submitted!</h3>
            <p className="text-slate-500 text-sm mb-6">Thank you! We&apos;ll contact you within 24 hours.</p>
            <button onClick={() => setShowModal(false)} className="bg-[#0f766e] hover:bg-[#0d6660] text-white font-semibold px-8 py-3 transition-all text-sm uppercase tracking-wide">
              Done
            </button>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="text-center mb-16">
            <span className="text-[#d4a853] text-sm font-medium tracking-[0.3em] uppercase flex items-center justify-center gap-3 mb-6">
              <span className="w-8 h-px bg-[#d4a853]" />
              Get in Touch
              <span className="w-8 h-px bg-[#d4a853]" />
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#052e2b] mb-4" style={{ fontFamily: "var(--font-display), sans-serif" }}>
              Contact Us
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Left - Contact cards stacked vertically */}
          <div className="lg:col-span-2">
            <ScrollReveal direction="left">
              <div className="space-y-4">
                {[
                  { label: "Phone", lines: ["07033338888", "07033339999"], icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" },
                  { label: "Email", lines: ["admission@mountliterabarh.com"], icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
                  { label: "Address", lines: ["5th Milestone, NH-31, Achuara", "Barh, Patna-803213, Bihar"], icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4 p-5 bg-white border border-slate-100">
                    <div className="w-10 h-10 bg-[#0f766e] text-white flex items-center justify-center shrink-0">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-[#052e2b] text-sm mb-1" style={{ fontFamily: "var(--font-display), sans-serif" }}>{item.label}</p>
                      {item.lines.map((l) => <p key={l} className="text-slate-500 text-sm">{l}</p>)}
                    </div>
                  </div>
                ))}

                <a href="https://wa.me/917033339999" target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 transition-all text-sm">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                  Chat on WhatsApp
                </a>

                <div className="overflow-hidden border border-slate-200">
                  <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.6!2d85.71!3d25.48!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f2a5c1e1e1e1e1%3A0x1234567890abcdef!2sMount%20Litera%20Zee%20School%2C%20Barh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%" height="180" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="School Location" className="w-full" />
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right - Form */}
          <div className="lg:col-span-3">
            <ScrollReveal direction="right" delay={200}>
              <div className="bg-white p-6 md:p-8 border border-slate-100 hover:shadow-lg transition-shadow duration-500">
                <h3 className="text-xl font-bold text-[#052e2b] mb-1" style={{ fontFamily: "var(--font-display), sans-serif" }}>Quick Inquiry</h3>
                <p className="text-slate-400 text-sm mb-6">Fill in the details and we&apos;ll get back to you shortly.</p>

                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="b-name" className="block text-sm font-medium text-slate-700 mb-1.5">Parent Name <span className="text-red-400">*</span></label>
                      <input type="text" id="b-name" value={formData.parentName} onChange={(e) => { setFormData({ ...formData, parentName: e.target.value }); if (errors.parentName) setErrors({ ...errors, parentName: undefined }); }} placeholder="Full name" className={inputClass(errors.parentName)} />
                      {errors.parentName && <p className="mt-1 text-xs text-red-500">{errors.parentName}</p>}
                    </div>
                    <div>
                      <label htmlFor="b-phone" className="block text-sm font-medium text-slate-700 mb-1.5">Phone <span className="text-red-400">*</span></label>
                      <input type="tel" id="b-phone" value={formData.phone} onChange={(e) => { setFormData({ ...formData, phone: e.target.value }); if (errors.phone) setErrors({ ...errors, phone: undefined }); }} placeholder="Phone number" className={inputClass(errors.phone)} />
                      {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="b-class" className="block text-sm font-medium text-slate-700 mb-1.5">Class Applying For <span className="text-red-400">*</span></label>
                    <select id="b-class" value={formData.childClass} onChange={(e) => { setFormData({ ...formData, childClass: e.target.value }); if (errors.childClass) setErrors({ ...errors, childClass: undefined }); }} className={`${inputClass(errors.childClass)} ${formData.childClass ? "text-slate-800" : "text-slate-400"}`}>
                      <option value="">Select class</option>
                      <option>Nursery</option><option>LKG</option><option>UKG</option>
                      <option>Class I</option><option>Class II</option><option>Class III</option><option>Class IV</option><option>Class V</option>
                      <option>Class VI</option><option>Class VII</option><option>Class VIII</option><option>Class IX</option><option>Class X</option>
                      <option>Class XI</option><option>Class XII</option>
                    </select>
                    {errors.childClass && <p className="mt-1 text-xs text-red-500">{errors.childClass}</p>}
                  </div>
                  <div>
                    <label htmlFor="b-msg" className="block text-sm font-medium text-slate-700 mb-1.5">Message (Optional)</label>
                    <textarea id="b-msg" rows={3} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder="Any questions?" className="w-full px-4 py-3 border border-slate-200 focus:border-[#0f766e] focus:ring-2 focus:ring-[#0f766e]/20 outline-none transition-all duration-300 text-sm resize-none hover:border-slate-300" />
                  </div>
                  <button type="submit" className="w-full bg-[#0f766e] hover:bg-[#0d6660] text-white font-semibold py-3 transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 text-sm uppercase tracking-wide active:scale-95">
                    Submit Inquiry
                  </button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
