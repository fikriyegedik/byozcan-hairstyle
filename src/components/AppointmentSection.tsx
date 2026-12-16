import React, { useState } from 'react';
import { MessageCircle, Phone, CheckCircle2 } from 'lucide-react';
import type { ServiceItem } from '../types';
import { CONTACT_INFO, getWhatsAppUrl } from '../data/siteData';

interface AppointmentSectionProps {
  services: ServiceItem[];
}

export const AppointmentSection: React.FC<AppointmentSectionProps> = ({ services }) => {
  const [selectedService, setSelectedService] = useState(services[0]?.name || 'Anatomik Saç Kesimi');
  const [preferredTime, setPreferredTime] = useState('');

  const waMessage = `Merhaba By Özcan Hairstyle, randevu almak istiyorum.\nHizmet: ${selectedService}${
    preferredTime.trim() ? `\nTercih edilen gün/saat: ${preferredTime.trim()}` : ''
  }`;

  return (
    <section id="randevu" className="border-t border-[#D8C3A5]/60 bg-[#EFEAE0]/80 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#D8C3A5] bg-white p-7 shadow-sm sm:p-12">
          <div className="text-center">
            <span className="text-xs font-bold tracking-widest text-[#8B5E3C] uppercase">
              Hızlı Randevu • WhatsApp
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#1C1B1A] sm:text-4xl">
              WhatsApp Üzerinden Hemen Randevu Alın
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#4A4744] sm:text-base">
              Uzun formlarla vakit kaybetmeyin. Almak istediğiniz hizmeti seçip doğrudan WhatsApp hattımıza yazarak müsaitlik bilgisini anında öğrenebilirsiniz.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="wa-service" className="block text-sm font-semibold text-[#1C1B1A]">
                Hizmet Seçimi
              </label>
              <select
                id="wa-service"
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#D8C3A5] bg-[#F7F4EE]/60 px-4 py-3 text-sm text-[#1C1B1A] focus:border-[#8B5E3C] focus:outline-none"
              >
                {services.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="wa-time" className="block text-sm font-semibold text-[#1C1B1A]">
                Tercih Ettiğiniz Gün / Saat <span className="font-normal text-[#5C5852]">(İsteğe bağlı)</span>
              </label>
              <input
                id="wa-time"
                type="text"
                placeholder="Örn: Cumartesi öğleden sonra"
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#D8C3A5] bg-[#F7F4EE]/60 px-4 py-3 text-sm text-[#1C1B1A] focus:border-[#8B5E3C] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href={getWhatsAppUrl(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-7 py-4 text-base font-bold text-white shadow-sm transition-colors hover:bg-[#1FB858]"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp ile Randevu Al ({CONTACT_INFO.phoneDisplay})
            </a>

            <a
              href={CONTACT_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#2D2C2A] bg-white px-6 py-4 text-sm font-semibold text-[#1C1B1A] transition-colors hover:bg-[#F7F4EE]"
            >
              <Phone className="h-4 w-4 text-[#8B5E3C]" />
              Telefonla Ara
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#5C5852]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#8B5E3C]" />
              Anında müsaitlik teyidi
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#8B5E3C]" />
              Hızlı ve doğrudan iletişim
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
