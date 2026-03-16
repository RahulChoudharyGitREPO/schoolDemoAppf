import Navbar from "@/components/Navbar";
import AnnouncementBar from "@/components/AnnouncementBar";
import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import Results from "@/components/Results";
import Facilities from "@/components/Facilities";
import VideoSection from "@/components/VideoSection";
import Gallery from "@/components/Gallery";
import NoticeBoard from "@/components/NoticeBoard";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import AdmissionCTA from "@/components/AdmissionCTA";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import BackToTop from "@/components/BackToTop";

export default function Home() {
  return (
    <>
      <Navbar />
      <AnnouncementBar />
      <main id="main-content">
        <Hero />
        <WhyChooseUs />
        <Results />
        <Facilities />
        <VideoSection />
        <Gallery />
        <NoticeBoard />
        <Testimonials />
        <FAQ />
        <AdmissionCTA />
        <ContactSection />
      </main>
      <Footer />
      <ChatBot />
      <WhatsAppFloat />
      <BackToTop />
    </>
  );
}
