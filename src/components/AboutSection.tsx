import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface AboutSectionProps {
  settings: Record<string, string>;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ settings }) => {
  const title = settings.about_title || 'Gelenekten Gelen Ustalık';
  const p1 =
    settings.about_p1 ||
    'By Özcan Hairstyle olarak geleneksel mahalle berberi kültürünü modern saç kesim teknikleriyle birleştiriyoruz.';
  const p2 =
    settings.about_p2 ||
    'Anatomik saç kesimi uzmanlığımızla her müşterimizin kendine özgü yüz hatlarını, saç yapısını ve tarzını dikkate alıyoruz. Bizim için saç kesimi yalnızca bir bakım işlemi değil, kişinin karakterini yansıtan bir ustalık işidir.';
  const p3 = settings.about_p3 || 'Samimi ortamımızda, özenli ve kişiye özel hizmet sunuyoruz.';

  return (
    <section id="hakkimizda" className="bg-[#F7F4EE] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#D8C3A5] bg-white p-2.5 shadow-sm">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <img
                  src="/images/barber-tools.png"
                  alt="Doğal ahşap tezgâh üzerinde geleneksel berber ekipmanları"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <span className="text-xs font-bold tracking-widest text-[#8B5E3C] uppercase">
              Hakkımızda • 1992’den Beri
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#1C1B1A] sm:text-4xl">
              {title}
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#3A3835]">
              <p>{p1}</p>
              <p>{p2}</p>
              <p className="font-medium text-[#1C1B1A]">{p3}</p>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                'Sıcak mahalle berberi samimiyeti',
                'Doğal gün ışığı ve temiz çalışma alanı',
                'Kişiye özel anatomik analiz',
                '1992’den gelen köklü ustalık',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-sm font-medium text-[#2D2C2A]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#8B5E3C]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
