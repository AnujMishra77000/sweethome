import { AboutSection } from "@/sections/home/about-section";
import { ActivitiesSection } from "@/sections/home/activities-section";
import { AdmissionCTASection } from "@/sections/home/admission-cta-section";
import { ContactSection } from "@/sections/home/contact-section";
import { DailyRhythmSection } from "@/sections/home/daily-rhythm-section";
import { EnquirySection } from "@/sections/home/enquiry-section";
import { FAQSection } from "@/sections/home/faq-section";
import { FacilitiesSection } from "@/sections/home/facilities-section";
import { GalleryPreviewSection } from "@/sections/home/gallery-preview-section";
import { HeroSection } from "@/sections/home/hero-section";
import { LearningApproachSection } from "@/sections/home/learning-approach-section";
import { MapSection } from "@/sections/home/map-section";
import { ProgramsSection } from "@/sections/home/programs-section";
import { SafetySection } from "@/sections/home/safety-section";
import { TeachersSection } from "@/sections/home/teachers-section";
import { TestimonialsSection } from "@/sections/home/testimonials-section";
import { TrustStripSection } from "@/sections/home/trust-strip-section";
import { WhyChooseSection } from "@/sections/home/why-choose-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStripSection />
      <AboutSection />
      <WhyChooseSection />
      <ProgramsSection />
      <LearningApproachSection />
      <DailyRhythmSection />
      <FacilitiesSection />
      <ActivitiesSection />
      <GalleryPreviewSection />
      <TeachersSection />
      <TestimonialsSection />
      <AdmissionCTASection />
      <EnquirySection />
      <SafetySection />
      <FAQSection />
      <ContactSection />
      <MapSection />
    </>
  );
}
