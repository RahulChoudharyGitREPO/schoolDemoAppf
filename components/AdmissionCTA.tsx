import ScrollReveal from "./ScrollReveal";

export default function AdmissionCTA() {
  return (
    <section
      id="admissions"
      className="relative py-20 md:py-28 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-500 via-primary-600 to-primary-800" />
      <div className="absolute inset-0 opacity-10">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.3' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />
      </div>

      {/* Animated decorative blobs */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent-500/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <ScrollReveal direction="none">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-white/90 text-sm font-medium">
              Limited Seats Available
            </span>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={100}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
            Admissions Open{" "}
            <span className="text-accent-400">2025–26</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={200}>
          <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Give your child the gift of quality education. Join the Mount Litera
            Zee School family and watch them flourish.
          </p>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={300}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="animate-btn-pulse w-full sm:w-auto bg-accent-500 hover:bg-accent-600 text-white font-bold px-10 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-accent-500/30 hover:shadow-2xl hover:-translate-y-1 text-lg"
            >
              Apply Now
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto border-2 border-white/40 text-white hover:bg-white hover:text-primary-500 font-semibold px-10 py-4 rounded-xl transition-all duration-300 hover:-translate-y-1 text-lg"
            >
              Schedule Campus Visit
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={400}>
          <p className="text-white/50 text-sm mt-8">
            Classes Nursery to XII &bull; CBSE Affiliated &bull; Call: 07033338888
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
