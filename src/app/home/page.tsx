import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/home/components/HeroSection';
import HighlightsSection from '@/app/home/components/HighlightsSection';
import TreatmentsSection from '@/app/home/components/TreatmentsSection';
import AboutSection from '@/app/home/components/AboutSection';
import BenefitsSection from '@/app/home/components/BenefitsSection';
import TestimonialsSection from '@/app/home/components/TestimonialsSection';
import FAQSection from '@/app/home/components/FAQSection';
import CTASection from '@/app/home/components/CTASection';
import FloatingWhatsApp from '@/app/home/components/FloatingWhatsApp';
import SmoothScrollProvider from '@/app/home/components/SmoothScrollProvider';

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <main className="min-h-screen bg-white overflow-x-hidden">
        <Header />
        <HeroSection />
        <HighlightsSection />
        <TreatmentsSection />
        <AboutSection />
        <BenefitsSection />
        <TestimonialsSection />
        <FAQSection />
        <CTASection />
        <Footer />
        <FloatingWhatsApp />
      </main>
    </SmoothScrollProvider>
  );
}