import React from 'react';
import { Phone, MessageCircle, MapPin, Clock, Navigation } from 'lucide-react';
import type { WorkingHour } from '../types';
import { CONTACT_INFO, getWhatsAppUrl } from '../data/siteData';

interface ContactSectionProps {
  workingHours: WorkingHour[];
}

export const ContactSection: React.FC<ContactSectionProps> = ({ workingHours }) => {
  return (
    <section id="iletisim" className="border-t border-[#D8C3A5]/60 bg-[#F7F4EE] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold tracking-widest text-[#8B5E3C] uppercase">İletişim</span>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#1C1B1A] sm:text-4xl">
            Salonumuza Bekleriz
          </h2>
          <p className="mt-3 text-base text-[#4A4744]">
            Sorularınız, randevu talepleriniz veya yol tarifi için bize dilediğiniz kanaldan ulaşabilirsiniz.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Contact Details + Hours */}
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-4 rounded-2xl border border-[#D8C3A5] bg-white p-6 shadow-xs">
              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-start gap-3.5 rounded-xl p-2 transition-colors hover:bg-[#F7F4EE]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EFEAE0] text-[#8B5E3C]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wider text-[#8B5E3C] uppercase">Telefon</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#1C1B1A]">{CONTACT_INFO.phoneDisplay}</p>
                </div>
              </a>

              <a
                href={getWhatsAppUrl('Merhaba By Özcan Hairstyle, bilgi ve randevu almak istiyorum.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 rounded-xl p-2 transition-colors hover:bg-[#F7F4EE]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EFEAE0] text-[#8B5E3C]">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wider text-[#8B5E3C] uppercase">WhatsApp</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#1C1B1A]">
                    Hızlı Mesaj &amp; Randevu ({CONTACT_INFO.phoneDisplay})
                  </p>
                </div>
              </a>

              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 rounded-xl p-2 transition-colors hover:bg-[#F7F4EE]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EFEAE0] text-[#8B5E3C]">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wider text-[#8B5E3C] uppercase">Instagram</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#1C1B1A]">{CONTACT_INFO.instagramHandle}</p>
                </div>
              </a>

              <div className="flex items-start gap-3.5 rounded-xl p-2">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EFEAE0] text-[#8B5E3C]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wider text-[#8B5E3C] uppercase">Açık Adres</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#2D2C2A]">{CONTACT_INFO.address}</p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={CONTACT_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2D2C2A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8B5E3C]"
                >
                  <Navigation className="h-4 w-4" />
                  Yol Tarifi Al (Haritada Aç)
                </a>
              </div>
            </div>

            {/* Working Hours */}
            <div className="rounded-2xl border border-[#D8C3A5] bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2.5">
                <Clock className="h-5 w-5 text-[#8B5E3C]" />
                <h3 className="font-serif text-lg font-bold text-[#1C1B1A]">Çalışma Saatleri</h3>
              </div>
              <div className="mt-4 divide-y divide-[#D8C3A5]/40 text-sm">
                {workingHours.map((wh) => (
                  <div key={wh.day_of_week} className="flex items-center justify-between py-2">
                    <span className="font-medium text-[#2D2C2A]">{wh.day_name}</span>
                    <span className={wh.is_open ? 'font-semibold text-[#1C1B1A]' : 'text-[#8B5E3C]'}>
                      {wh.is_open ? `${wh.open_time} - ${wh.close_time}` : 'Kapalı'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="lg:col-span-7">
            <div className="h-full min-h-[380px] overflow-hidden rounded-2xl border border-[#D8C3A5] bg-white p-2 shadow-xs">
              <iframe
                title="By Özcan Hairstyle Konum Haritası - Zeytinburnu, İstanbul"
                src={CONTACT_INFO.mapsEmbedUrl}
                className="h-full min-h-[360px] w-full rounded-xl border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
