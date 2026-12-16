import React from 'react';
import { Award, Scissors, Compass, ArrowRight, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../data/siteData';

interface HeroSectionProps {
  settings: Record<string, string>;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ settings }) => {
  const badge = settings.hero_badge || '1992’DEN BERİ USTALIKLA';
  const title = settings.hero_title || 'Her Saç Bir Hikaye, Biz Ustalığını Yazıyoruz.';
  const subtitle =
    settings.hero_subtitle ||
    'Yüz hatlarınıza, kafa yapınıza ve saç karakterinize uygun anatomik saç kesimi. Geleneksel berberlik kültürüyle modern saç tasarımını bir araya getiriyoruz.';

  const waHref = getWhatsAppUrl('Merhaba By Özcan Hairstyle, randevu almak istiyorum.');

  return (
    <section id="ana-sayfa" className="relative overflow-hidden bg-[#F7F4EE] pt-8 pb-16 sm:pt-12 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D8C3A5] bg-[#EFEAE0] px-4 py-1.5 text-xs font-bold tracking-widest text-[#8B5E3C] uppercase">
              <span>{badge}</span>
            </div>

            <h1 className="mt-5 font-serif text-3xl leading-tight font-bold tracking-tight text-[#1C1B1A] sm:text-5xl sm:leading-[1.15]">
              {title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#3A3835] sm:text-lg">
              {subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2D2C2A] px-6 py-3.5 text-sm font-semibold text-[#F7F4EE] shadow-sm transition-all hover:bg-[#8B5E3C]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp ile Randevu Al
              </a>
              <a
                href="#hizmetlerimiz"
                className="inline-flex items-center gap-2 rounded-xl border border-[#8B5E3C]/40 bg-white px-6 py-3.5 text-sm font-semibold text-[#1C1B1A] transition-all hover:border-[#8B5E3C] hover:bg-[#EFEAE0]"
              >
                Hizmetlerimizi Keşfet
                <ArrowRight className="h-4 w-4 text-[#8B5E3C]" />
              </a>
            </div>
          </div>

          {/* Right Visual */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="overflow-hidden rounded-2xl border border-[#D8C3A5] bg-white p-2.5 shadow-md">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#EFEAE0]">
                  <img
                    src="/images/salon-editorial.png"
                    alt="By Özcan Hairstyle Zeytinburnu erkek kuaförü salonu"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Clean Brand Emblem Badge */}
              <div className="mt-4 flex items-center gap-4 rounded-xl border border-[#D8C3A5] bg-white p-3.5 shadow-sm sm:absolute sm:-bottom-6 sm:-left-6 sm:mt-0 sm:max-w-xs">
                <img
                  src="/images/logo-clean.jpg"
                  alt="By Özcan 1992 Amblemi"
                  className="h-14 w-14 shrink-0 rounded-full border border-[#2D2C2A] object-cover"
                />
                <div>
                  <p className="text-xs font-bold tracking-wider text-[#8B5E3C] uppercase">Kuruluş 1992</p>
                  <p className="text-sm font-semibold text-[#1C1B1A]">
                    Geleneksel Mahalle Berberi &amp; Anatomik Kesim
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Core Brand Features */}
        <div className="mt-14 grid gap-4 sm:mt-20 sm:grid-cols-3 sm:gap-6">
          <div className="flex items-start gap-4 rounded-2xl border border-[#D8C3A5]/80 bg-white p-6 shadow-xs">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFEAE0] text-[#8B5E3C]">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold text-[#1C1B1A]">1992’den Gelen Ustalık</h2>
              <p className="mt-1 text-sm leading-relaxed text-[#4A4744]">
                Yıllara dayanan mahalle berberi tecrübesi, samimi sohbet ve değişmeyen özen.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-2xl border border-[#D8C3A5]/80 bg-white p-6 shadow-xs">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFEAE0] text-[#8B5E3C]">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold text-[#1C1B1A]">Anatomik Saç Kesimi Uzmanlığı</h2>
              <p className="mt-1 text-sm leading-relaxed text-[#4A4744]">
                Kafa yapısı, yüz hatları ve saç çıkış yönünü esas alan bilinçli kesim tekniği.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-2xl border border-[#D8C3A5]/80 bg-white p-6 shadow-xs">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFEAE0] text-[#8B5E3C]">
              <Scissors className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold text-[#1C1B1A]">Kişiye Özel Saç Tasarımı</h2>
              <p className="mt-1 text-sm leading-relaxed text-[#4A4744]">
                Kalıp modeller yerine karakterinize ve günlük kullanımınıza yakışan doğal form.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
