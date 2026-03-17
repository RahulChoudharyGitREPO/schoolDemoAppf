"use client";

import { useState, useEffect, useRef } from "react";

interface DropdownItem { name: string; href: string; }
interface NavLink { name: string; href: string; dropdown?: DropdownItem[]; }

const navLinks: NavLink[] = [
  { name: "Home", href: "#" },
  { name: "About", href: "#about", dropdown: [
    { name: "About MLZS", href: "#about" }, { name: "Chairman's Message", href: "#about" },
    { name: "Principal Message", href: "#about" }, { name: "Litera Octave", href: "#about" },
    { name: "Mission & Vision", href: "#about" },
  ]},
  { name: "Academics", href: "#results", dropdown: [
    { name: "CBSE Curriculum", href: "#results" }, { name: "Our Faculty", href: "#results" },
    { name: "Academic Calendar", href: "#results" }, { name: "Student Council", href: "#results" },
  ]},
  { name: "Admissions", href: "#admissions", dropdown: [
    { name: "Admission Process", href: "#admissions" }, { name: "Scholarship Programme", href: "#admissions" },
    { name: "Admission Form", href: "#admissions" },
  ]},
  { name: "Facilities", href: "#facilities", dropdown: [
    { name: "Classrooms", href: "#facilities" }, { name: "Laboratories", href: "#facilities" },
    { name: "Library", href: "#facilities" }, { name: "Transport", href: "#facilities" },
  ]},
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

function DropdownMenu({ items, isOpen }: { items: DropdownItem[]; isOpen: boolean }) {
  return (
    <div className={`absolute top-full left-0 mt-1 w-56 bg-white shadow-xl border border-slate-100 py-2 transition-all duration-200 ${
      isOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
    }`}>
      {items.map((item) => (
        <a key={item.name} href={item.href} className="block px-5 py-2.5 text-sm text-slate-600 hover:text-teal-700 hover:bg-teal-50 transition-colors">
          {item.name}
        </a>
      ))}
    </div>
  );
}

export default function BoldNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseEnter = (name: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(name);
  };
  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveDropdown(null), 150);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-transparent"
    }`}>
      {/* Minimal top bar */}
      <div className={`text-xs py-1.5 hidden md:block transition-colors ${scrolled ? "bg-[#0f766e] text-white" : "bg-transparent text-white/60"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              07033338888 / 07033339999
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              admission@mountliterabarh.com
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-[#d4a853] transition-colors">Parents Login</a>
            <span className="opacity-30">|</span>
            <a href="#" className="hover:text-[#d4a853] transition-colors">Staff Login</a>
          </div>
        </div>
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#" className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 md:w-11 md:h-11 bg-[#0f766e] flex items-center justify-center">
              <span className={`font-bold text-lg ${scrolled ? "text-white" : "text-[#d4a853]"}`} style={{ fontFamily: "var(--font-display), sans-serif" }}>M</span>
            </div>
            <div className="hidden sm:block">
              <p className={`font-semibold text-sm leading-tight ${scrolled ? "text-slate-800" : "text-white"}`} style={{ fontFamily: "var(--font-display), sans-serif" }}>
                Mount Litera Zee School
              </p>
              <p className={`text-[10px] leading-tight ${scrolled ? "text-slate-400" : "text-white/40"}`}>Barh | CBSE Affiliated</p>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <div key={link.name} className="relative"
                onMouseEnter={() => link.dropdown ? handleMouseEnter(link.name) : undefined}
                onMouseLeave={link.dropdown ? handleMouseLeave : undefined}
              >
                <a href={link.href} className={`flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors ${
                  scrolled ? "text-slate-600 hover:text-teal-700" : "text-white/80 hover:text-[#d4a853]"
                }`}>
                  {link.name}
                  {link.dropdown && (
                    <svg className={`w-3 h-3 transition-transform ${activeDropdown === link.name ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </a>
                {link.dropdown && <DropdownMenu items={link.dropdown} isOpen={activeDropdown === link.name} />}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a href="#admissions" className={`hidden sm:inline-flex font-semibold text-sm px-5 py-2.5 transition-all duration-300 tracking-wide uppercase ${
              scrolled
                ? "bg-[#0f766e] text-white hover:bg-[#0d6660]"
                : "bg-[#d4a853] text-[#052e2b] hover:bg-[#c49a48]"
            }`}>
              Apply Now
            </a>
            <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2" aria-label="Toggle menu">
              <svg className={`w-6 h-6 ${scrolled ? "text-slate-700" : "text-white"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ${isOpen ? "max-h-[80vh] pb-4 overflow-y-auto" : "max-h-0"}`}>
          <div className={`flex flex-col gap-0.5 pt-2 border-t ${scrolled ? "border-slate-100" : "border-white/10"}`}>
            {navLinks.map((link) => (
              <div key={link.name}>
                <div className="flex items-center">
                  <a href={link.href} onClick={() => !link.dropdown && setIsOpen(false)}
                    className={`flex-1 px-4 py-2.5 text-sm font-medium transition-colors ${
                      scrolled ? "text-slate-600 hover:text-teal-700" : "text-white/80 hover:text-[#d4a853]"
                    }`}>{link.name}</a>
                  {link.dropdown && (
                    <button onClick={() => setMobileExpanded(mobileExpanded === link.name ? null : link.name)}
                      className={`p-2.5 ${scrolled ? "text-slate-400" : "text-white/40"}`}>
                      <svg className={`w-4 h-4 transition-transform ${mobileExpanded === link.name ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  )}
                </div>
                {link.dropdown && (
                  <div className={`overflow-hidden transition-all duration-200 ${mobileExpanded === link.name ? "max-h-96" : "max-h-0"}`}>
                    <div className="pl-6 pb-1">
                      {link.dropdown.map((item) => (
                        <a key={item.name} href={item.href} onClick={() => setIsOpen(false)}
                          className={`block px-4 py-2 text-sm transition-colors ${scrolled ? "text-slate-500 hover:text-teal-700" : "text-white/60 hover:text-[#d4a853]"}`}>
                          {item.name}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <a href="#admissions" onClick={() => setIsOpen(false)}
              className="mx-4 mt-2 text-center bg-[#d4a853] text-[#052e2b] text-sm font-semibold px-5 py-2.5 sm:hidden uppercase tracking-wide">
              Apply Now
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
