import type { GalleryItem, ServiceItem, WorkingHour } from '../types';

export const CONTACT_INFO = {
  phoneDisplay: '+90 537 466 00 20',
  phoneHref: 'tel:+905374660020',
  whatsappNumber: '905374660020',
  instagramHandle: '@byozcanhairstyle',
  instagramUrl: 'https://www.instagram.com/byozcanhairstyle/',
  address: 'Sümer Mah., Şehit Er Yavuz Bahar Sok. No: 59-61B, Zeytinburnu, İstanbul',
  directionsUrl:
    'https://yandex.com.tr/maps/11508/istanbul/house/sehit_er_yavuz_bahar_sok_no_59_61b/ZkEYfg5lTUUAQFpqfXV5eXxrYQ==/',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=S%C3%BCmer+Mahallesi+%C5%9Eehit+Er+Yavuz+Bahar+Sokak+59-61B+Zeytinburnu+%C4%B0stanbul&output=embed',
  googleReviewUrl:
    'https://www.google.com/maps/search/?api=1&query=By+%C3%96zcan+Hairstyle+Zeytinburnu+%C4%B0stanbul',
};

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const SITE_TEXTS: Record<string, string> = {
  hero_badge: '1992’DEN BERİ USTALIKLA',
  hero_title: 'Her Saç Bir Hikaye, Biz Ustalığını Yazıyoruz.',
  hero_subtitle:
    'Yüz hatlarınıza, kafa yapınıza ve saç karakterinize uygun anatomik saç kesimi. Geleneksel berberlik kültürüyle modern saç tasarımını bir araya getiriyoruz.',
  about_title: 'Gelenekten Gelen Ustalık',
  about_p1:
    'By Özcan Hairstyle olarak geleneksel mahalle berberi kültürünü modern saç kesim teknikleriyle birleştiriyoruz.',
  about_p2:
    'Anatomik saç kesimi uzmanlığımızla her müşterimizin kendine özgü yüz hatlarını, saç yapısını ve tarzını dikkate alıyoruz. Bizim için saç kesimi yalnızca bir bakım işlemi değil, kişinin karakterini yansıtan bir ustalık işidir.',
  about_p3: 'Samimi ortamımızda, özenli ve kişiye özel hizmet sunuyoruz.',
  anatomical_title: 'Her Yüze Aynı Kesim Olmaz.',
  anatomical_p1:
    'Anatomik saç kesimi; kişinin yüz hatları, kafa yapısı, saç yoğunluğu, saçın doğal çıkış yönü ve kişisel tarzı dikkate alınarak gerçekleştirilen kişiye özel bir saç kesimi yaklaşımıdır.',
  anatomical_p2:
    'By Özcan Hairstyle’da Özcan’ın anatomik saç kesimi uzmanlığıyla, yalnızca günümüz trendlerine değil, kişinin kendi anatomisine ve karakterine uygun saç modellerine odaklanıyoruz.',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 1,
    slug: 'anatomik-sac-kesimi',
    name: 'Anatomik Saç Kesimi',
    description:
      'Yüz şekli, kafa yapısı, saç yoğunluğu ve doğal çıkış yönü analiz edilerek kişiye özel tasarlanan imza kesimimiz.',
    price: 450,
    duration_minutes: 45,
    image_url: '/images/haircut-editorial.png',
    is_featured: 1,
    is_active: 1,
    sort_order: 1,
  },
  {
    id: 2,
    slug: 'erkek-sac-kesimi',
    name: 'Erkek Saç Kesimi',
    description:
      'Geleneksel berber ustalığıyla temiz, dengeli ve günlük kullanıma uygun klasik veya modern kesim.',
    price: 300,
    duration_minutes: 30,
    image_url: '/images/haircut-editorial.png',
    is_featured: 0,
    is_active: 1,
    sort_order: 2,
  },
  {
    id: 3,
    slug: 'sakal-kesimi-ve-tasarimi',
    name: 'Sakal Kesimi ve Tasarımı',
    description:
      'Çene ve elmacık kemiklerinize uyumlu hat belirleme, ustura ile netleştirme ve sıcak havlu bakımı.',
    price: 200,
    duration_minutes: 20,
    image_url: '/images/styling-essentials.png',
    is_featured: 0,
    is_active: 1,
    sort_order: 3,
  },
  {
    id: 4,
    slug: 'sac-ve-sakal-kesimi',
    name: 'Saç ve Sakal Kesimi',
    description:
      'Saç ve sakalın yüz oranlarıyla bütünleştiği, yıkama ve şekillendirme dahil eksiksiz bakım.',
    price: 450,
    duration_minutes: 45,
    image_url: '/images/haircut-editorial.png',
    is_featured: 0,
    is_active: 1,
    sort_order: 4,
  },
  {
    id: 5,
    slug: 'cocuk-sac-kesimi',
    name: 'Çocuk Saç Kesimi',
    description:
      'Minik misafirlerimiz için sabırlı, samimi ve konforlu bir ortamda özenli saç kesimi.',
    price: 250,
    duration_minutes: 25,
    image_url: '/images/salon-editorial.png',
    is_featured: 0,
    is_active: 1,
    sort_order: 5,
  },
  {
    id: 6,
    slug: 'sac-yikama-ve-fon',
    name: 'Saç Yıkama ve Fön',
    description:
      'Saç tipine uygun şampuanla ferahlatıcı yıkama, kafa derisi masajı ve doğal formda fön.',
    price: 150,
    duration_minutes: 20,
    image_url: '/images/styling-essentials.png',
    is_featured: 0,
    is_active: 1,
    sort_order: 6,
  },
  {
    id: 7,
    slug: 'sac-bakimi',
    name: 'Saç Bakımı',
    description:
      'Saç telini güçlendiren, nem dengesini koruyan ve canlılık kazandıran profesyonel bakım uygulaması.',
    price: 250,
    duration_minutes: 25,
    image_url: '/images/barber-tools.png',
    is_featured: 0,
    is_active: 1,
    sort_order: 7,
  },
  {
    id: 8,
    slug: 'sac-boyama',
    name: 'Saç Boyama',
    description:
      'Doğal tonları koruyan, beyazları dengeli şekilde kapatan ve saçı yıpratmayan renklendirme.',
    price: 400,
    duration_minutes: 40,
    image_url: '/images/haircut-editorial.png',
    is_featured: 0,
    is_active: 1,
    sort_order: 8,
  },
  {
    id: 9,
    slug: 'yuz-ve-cilt-bakimi',
    name: 'Yüz ve Cilt Bakımı',
    description:
      'Buhar, arındırıcı maske ve rahatlatıcı masaj ile cildi tazeleyen geleneksel bakım seansı.',
    price: 300,
    duration_minutes: 30,
    image_url: '/images/styling-essentials.png',
    is_featured: 0,
    is_active: 1,
    sort_order: 9,
  },
  {
    id: 10,
    slug: 'damat-tirasi',
    name: 'Damat Tıraşı',
    description:
      'En özel gününüz için anatomik saç kesimi, sakal tasarımı, cilt bakımı ve rahatlatıcı hazırlık paketi.',
    price: 900,
    duration_minutes: 90,
    image_url: '/images/salon-editorial.png',
    is_featured: 0,
    is_active: 1,
    sort_order: 10,
  },
];

export const WORKING_HOURS: WorkingHour[] = [
  { day_of_week: 1, day_name: 'Pazartesi', is_open: 1, open_time: '09:00', close_time: '21:00' },
  { day_of_week: 2, day_name: 'Salı', is_open: 1, open_time: '09:00', close_time: '21:00' },
  { day_of_week: 3, day_name: 'Çarşamba', is_open: 1, open_time: '09:00', close_time: '21:00' },
  { day_of_week: 4, day_name: 'Perşembe', is_open: 1, open_time: '09:00', close_time: '21:00' },
  { day_of_week: 5, day_name: 'Cuma', is_open: 1, open_time: '09:00', close_time: '21:00' },
  { day_of_week: 6, day_name: 'Cumartesi', is_open: 1, open_time: '09:00', close_time: '21:00' },
  { day_of_week: 0, day_name: 'Pazar', is_open: 0, open_time: '10:00', close_time: '18:00' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    title: 'Anatomik Form ve Doğal Geçiş',
    category: 'anatomik',
    image_url: '/images/haircut-editorial.png',
    description: 'Kafa yapısı ve saç çıkış yönüne göre şekillendirilmiş modern kesim.',
    is_sample: 1,
    created_at: '',
  },
  {
    id: 2,
    title: 'Doğal Doku ve Hacim Dengesi',
    category: 'sac_modelleri',
    image_url: '/images/haircut-editorial.png',
    description: 'Günlük kullanımda kolay şekil alan, yüz oranlarıyla uyumlu model.',
    is_sample: 1,
    created_at: '',
  },
  {
    id: 3,
    title: 'Bakım ve Şekillendirme Ekipmanları',
    category: 'sakal',
    image_url: '/images/styling-essentials.png',
    description: 'Yüz hatlarına uyumlu sakal ve saç şekillendirme hazırlığı.',
    is_sample: 1,
    created_at: '',
  },
  {
    id: 4,
    title: 'Temiz ve Dengeli Kesim Detayı',
    category: 'oncesi_sonrasi',
    image_url: '/images/barber-tools.png',
    description: 'Hassas makas ve tarak çalışmasıyla elde edilen net form.',
    is_sample: 1,
    created_at: '',
  },
  {
    id: 5,
    title: 'Sade, Ferah ve Doğal Ahşap Salonumuz',
    category: 'salonumuz',
    image_url: '/images/salon-editorial.png',
    description: 'Doğal gün ışığı ve özenli çalışma düzeniyle mahalle berberi atmosferi.',
    is_sample: 1,
    created_at: '',
  },
  {
    id: 6,
    title: 'Klasik Berber Koltuğu ve Tezgâh',
    category: 'salonumuz',
    image_url: '/images/salon-interior.png',
    description: 'Temiz, düzenli ve samimi salon alanımız.',
    is_sample: 1,
    created_at: '',
  },
];
