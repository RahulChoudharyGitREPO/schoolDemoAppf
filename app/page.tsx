"use client";

import { useTheme } from "@/components/ThemeProvider";
import ThemeToggle from "@/components/ThemeToggle";

// Classic components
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

// Bold components
import BoldNavbar from "@/components/bold/Navbar";
import BoldAnnouncementBar from "@/components/bold/AnnouncementBar";
import BoldHero from "@/components/bold/Hero";
import BoldWhyChooseUs from "@/components/bold/WhyChooseUs";
import BoldResults from "@/components/bold/Results";
import BoldFacilities from "@/components/bold/Facilities";
import BoldVideoSection from "@/components/bold/VideoSection";
import BoldGallery from "@/components/bold/Gallery";
import BoldNoticeBoard from "@/components/bold/NoticeBoard";
import BoldTestimonials from "@/components/bold/Testimonials";
import BoldFAQ from "@/components/bold/FAQ";
import BoldAdmissionCTA from "@/components/bold/AdmissionCTA";
import BoldContactSection from "@/components/bold/ContactSection";
import BoldFooter from "@/components/bold/Footer";

// Shared utilities
import ChatBot from "@/components/ChatBot";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import BackToTop from "@/components/BackToTop";

export default function Home() {
  const { theme } = useTheme();
  const bold = theme === "bold";

  return (
    <>
      {bold ? <BoldNavbar /> : <Navbar />}
      {bold ? <BoldAnnouncementBar /> : <AnnouncementBar />}
      <main id="main-content">
        {bold ? <BoldHero /> : <Hero />}
        {bold ? <BoldWhyChooseUs /> : <WhyChooseUs />}
        {bold ? <BoldResults /> : <Results />}
        {bold ? <BoldFacilities /> : <Facilities />}
        {bold ? <BoldVideoSection /> : <VideoSection />}
        {bold ? <BoldGallery /> : <Gallery />}
        {bold ? <BoldNoticeBoard /> : <NoticeBoard />}
        {bold ? <BoldTestimonials /> : <Testimonials />}
        {bold ? <BoldFAQ /> : <FAQ />}
        {bold ? <BoldAdmissionCTA /> : <AdmissionCTA />}
        {bold ? <BoldContactSection /> : <ContactSection />}
      </main>
      {bold ? <BoldFooter /> : <Footer />}
      <ChatBot />
      <WhatsAppFloat />
      <BackToTop />
      <ThemeToggle />
    </>
  );
}
