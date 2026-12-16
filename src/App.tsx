import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import {
  CONTACT_INFO,
  GALLERY_ITEMS,
  SERVICES,
  SITE_TEXTS,
  WORKING_HOURS,
  getWhatsAppUrl,
} from './data/siteData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AnatomicalSection } from './components/AnatomicalSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { AppointmentSection } from './components/AppointmentSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { KvkkModal } from './components/KvkkModal';

export function App() {
  const [kvkkOpen, setKvkkOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#1C1B1A]">
      <Navbar />

      <main>
        <HeroSection settings={SITE_TEXTS} />
        <AboutSection settings={SITE_TEXTS} />
        <AnatomicalSection settings={SITE_TEXTS} />
        <ServicesSection services={SERVICES} />
        <GallerySection items={GALLERY_ITEMS} />
        <AppointmentSection services={SERVICES} />
        <ReviewsSection reviews={[]} googleReviewUrl={CONTACT_INFO.googleReviewUrl} />
        <ContactSection workingHours={WORKING_HOURS} />
      </main>

      <Footer onOpenKvkk={() => setKvkkOpen(true)} />

      {/* Sabit WhatsApp İletişim Butonu */}
      <a
        href={getWhatsAppUrl('Merhaba By Özcan Hairstyle, bilgi ve randevu almak istiyorum.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp ile randevu al"
        className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#1FB858]"
      >
        <MessageCircle className="h-5 w-5" />
        <span>WhatsApp Randevu</span>
      </a>

      <KvkkModal isOpen={kvkkOpen} onClose={() => setKvkkOpen(false)} />
    </div>
  );
}

export default App;
