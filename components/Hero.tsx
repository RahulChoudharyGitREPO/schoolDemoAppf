export default function Hero() {
  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500 via-primary-600 to-primary-900" />
      <div className="absolute inset-0 opacity-20">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />
      </div>

      {/* Animated decorative circles */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-accent-500/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-28">
        {/* Badge */}
        <div className="animate-hero-badge inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          <span className="text-white/90 text-sm font-medium">
            Admissions Open 2025–26
          </span>
        </div>

        {/* Heading */}
        <h1 className="animate-hero-title text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
          Mount Litera
          <br />
          <span className="text-accent-400">Zee School</span>, Barh
        </h1>

        <p className="animate-hero-subtitle text-lg sm:text-xl md:text-2xl text-white/80 font-light mb-4 max-w-2xl mx-auto">
          Affiliated to CBSE Upto +2, New Delhi
        </p>
        <p className="animate-hero-subtitle text-sm sm:text-base text-white/50 mb-10">
          Affiliation No. 330745 &bull; Nursery to Class XII
        </p>

        {/* CTA Buttons */}
        <div className="animate-hero-buttons flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#admissions"
            className="animate-btn-pulse w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-emerald-500/30 hover:shadow-2xl hover:-translate-y-1 text-lg"
          >
            Apply for Admission
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto border-2 border-white/40 text-white hover:bg-white hover:text-primary-500 font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:-translate-y-1 text-lg"
          >
            Book Campus Visit
          </a>
        </div>

        {/* Trust Metrics */}
        <div className="animate-hero-metrics grid grid-cols-3 gap-4 sm:gap-8 max-w-xl mx-auto">
          {[
            { value: "1200+", label: "Students" },
            { value: "95%", label: "Board Results" },
            { value: "50+", label: "Expert Teachers" },
          ].map((metric) => (
            <div key={metric.label} className="text-center">
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                {metric.value}
              </p>
              <p className="text-white/60 text-xs sm:text-sm mt-1">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
