import React from 'react';
import { ScanFace, Compass, Wind, Layers, Sparkles, UserCheck, MessageCircle } from 'lucide-react';
import { FaceShapeDiagrams } from './FaceShapeDiagrams';
import { getWhatsAppUrl } from '../data/siteData';

interface AnatomicalSectionProps {
  settings: Record<string, string>;
}

const ANATOMICAL_PILLARS = [
  {
    icon: ScanFace,
    title: 'Yüz şekline uygun saç kesimi',
    description:
      'Alın genişliği, elmacık kemikleri ve çene hattının oranları analiz edilerek yüzünüzle doğal uyum yakalayan kesim belirlenir.',
  },
  {
    icon: Compass,
    title: 'Kafa yapısına uygun model belirleme',
    description:
      'Tepe, ense ve şakak bölgelerindeki kemik yapısı dikkate alınarak baş formunu dengeli gösteren hacim dağılımı oluşturulur.',
  },
  {
    icon: Wind,
    title: 'Saçın doğal çıkış yönünün değerlendirilmesi',
    description:
      'Dönüm noktaları ve doğal çıkış açısı incelenir; saçın zorlanmadan, kendiliğinden formda kalacağı kesim tekniği uygulanır.',
  },
  {
    icon: Layers,
    title: 'Saç yoğunluğuna uygun kesim',
    description:
      'İnce, kalın, seyrek veya gür saç yapısına göre makas ve katman dengesi ayarlanarak uzun süre bozulmayan bir görünüm sağlanır.',
  },
  {
    icon: Sparkles,
    title: 'Yüz hatlarıyla uyumlu sakal tasarımı',
    description:
      'Sakal uzunluğu, yanak çizgisi ve çene altı geçişleri saç kesiminin devamı olarak planlanır; bütünlüklü bir duruş elde edilir.',
  },
  {
    icon: UserCheck,
    title: 'Kişisel tarza uygun model seçimi',
    description:
      'Günlük bakım alışkanlıklarınız, giyim tarzınız ve mesleki beklentiniz dinlenerek size en rahat kullanacağınız model tasarlanır.',
  },
];

export const AnatomicalSection: React.FC<AnatomicalSectionProps> = ({ settings }) => {
  const title = settings.anatomical_title || 'Her Yüze Aynı Kesim Olmaz.';
  const p1 =
    settings.anatomical_p1 ||
    'Anatomik saç kesimi; kişinin yüz hatları, kafa yapısı, saç yoğunluğu, saçın doğal çıkış yönü ve kişisel tarzı dikkate alınarak gerçekleştirilen kişiye özel bir saç kesimi yaklaşımıdır.';
  const p2 =
    settings.anatomical_p2 ||
    'By Özcan Hairstyle’da Özcan’ın anatomik saç kesimi uzmanlığıyla, yalnızca günümüz trendlerine değil, kişinin kendi anatomisine ve karakterine uygun saç modellerine odaklanıyoruz.';

  const waHref = getWhatsAppUrl('Merhaba By Özcan Hairstyle, Anatomik Saç Kesimi için randevu almak istiyorum.');

  return (
    <section id="anatomik-kesim" className="border-y border-[#D8C3A5]/60 bg-[#EFEAE0]/70 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold tracking-widest text-[#8B5E3C] uppercase">
              Uzmanlık Alanımız • Anatomik Saç Kesimi
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#1C1B1A] sm:text-4xl">
              {title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#2D2C2A]">{p1}</p>
            <p className="mt-4 text-base leading-relaxed text-[#3A3835]">{p2}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#8B5E3C] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2D2C2A]"
              >
                <MessageCircle className="h-4 w-4" />
                Anatomik Kesim İçin WhatsApp Randevusu
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="overflow-hidden rounded-2xl border border-[#D8C3A5] bg-white p-2 shadow-sm">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                  <img
                    src="/images/haircut-editorial.png"
                    alt="Anatomik saç kesimi formu"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="overflow-hidden rounded-2xl border border-[#D8C3A5] bg-white p-2 shadow-sm sm:mt-8">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                  <img
                    src="/images/styling-essentials.png"
                    alt="Saç ve sakal tasarımı ekipmanları"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 6 Pillars */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ANATOMICAL_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-[#D8C3A5]/80 bg-white p-6 shadow-xs transition-transform hover:-translate-y-0.5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EFEAE0] text-[#8B5E3C]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-bold text-[#1C1B1A]">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A4744]">{pillar.description}</p>
              </div>
            );
          })}
        </div>

        {/* Interactive Educational Face Shape Diagrams */}
        <FaceShapeDiagrams />
      </div>
    </section>
  );
};
