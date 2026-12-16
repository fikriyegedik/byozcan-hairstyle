import React from 'react';
import { MessageCircle, Clock, Scissors } from 'lucide-react';
import type { ServiceItem } from '../types';
import { getWhatsAppUrl } from '../data/siteData';

interface ServicesSectionProps {
  services: ServiceItem[];
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ services }) => {
  const featured = services.find((s) => s.is_featured === 1) || services[0];
  const others = services.filter((s) => !featured || s.id !== featured.id);

  return (
    <section id="hizmetlerimiz" className="border-t border-[#D8C3A5]/60 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold tracking-widest text-[#8B5E3C] uppercase">
            Hizmetlerimiz
          </span>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#1C1B1A] sm:text-4xl">
            Özenli Bakım ve Ustalık Hizmetleri
          </h2>
          <p className="mt-3 text-base text-[#4A4744]">
            Her hizmetimiz temizlik, sabır ve yüzünüze yakışan doğal form anlayışıyla sunulur. Dilediğiniz hizmet için tek tıkla WhatsApp üzerinden randevu alabilirsiniz.
          </p>
        </div>

        {/* Featured Service: Anatomik Saç Kesimi */}
        {featured && (
          <div className="mt-10 rounded-2xl border-2 border-[#8B5E3C] bg-[#F7F4EE] p-6 shadow-sm sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2D2C2A] px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#F7F4EE]">
                  <Scissors className="h-3.5 w-3.5 text-[#D8C3A5]" />
                  Öne Çıkan Uzmanlık
                </span>
                <h3 className="mt-4 font-serif text-2xl font-bold text-[#1C1B1A] sm:text-3xl">
                  {featured.name}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#3A3835]">
                  {featured.description}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-[#4A4744]">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-[#8B5E3C]" />
                    Ortalama {featured.duration_minutes} dakika
                  </span>
                  <span>•</span>
                  <span>Yüz şekli &amp; kafa yapısı analizi dahil</span>
                </div>
              </div>

              <div className="shrink-0">
                <a
                  href={getWhatsAppUrl(`Merhaba By Özcan Hairstyle, "${featured.name}" hizmeti için randevu almak istiyorum.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2D2C2A] px-6 py-3.5 text-sm font-semibold text-[#F7F4EE] transition-colors hover:bg-[#8B5E3C]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {featured.name} İçin Randevu Al
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Other Services Grid */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((service) => (
            <div
              key={service.id}
              className="flex flex-col justify-between rounded-2xl border border-[#D8C3A5]/80 bg-[#F7F4EE]/60 p-6 transition-all hover:border-[#8B5E3C]/60 hover:bg-[#F7F4EE]"
            >
              <div>
                <h3 className="font-serif text-xl font-bold text-[#1C1B1A]">{service.name}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A4744]">{service.description}</p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#D8C3A5]/50 pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C5852]">
                  <Clock className="h-3.5 w-3.5 text-[#8B5E3C]" />
                  {service.duration_minutes} dk
                </span>
                <a
                  href={getWhatsAppUrl(`Merhaba By Özcan Hairstyle, "${service.name}" hizmeti için randevu almak istiyorum.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#2D2C2A] px-3.5 py-2 text-xs font-semibold text-[#F7F4EE] transition-colors hover:bg-[#8B5E3C]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Randevu Al
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
