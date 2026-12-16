import React, { useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../data/siteData';

const NAV_LINKS = [
  { label: 'Ana Sayfa', href: '#ana-sayfa' },
  { label: 'Hakkımızda', href: '#hakkimizda' },
  { label: 'Anatomik Saç Kesimi', href: '#anatomik-kesim' },
  { label: 'Hizmetlerimiz', href: '#hizmetlerimiz' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'İletişim', href: '#iletisim' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const waHref = getWhatsAppUrl('Merhaba By Özcan Hairstyle, randevu almak istiyorum.');

  return (
    <header className="sticky top-0 z-40 border-b border-[#D8C3A5]/60 bg-[#F7F4EE]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#ana-sayfa" className="flex items-center gap-3 group">
          <div className="h-12 w-12 overflow-hidden rounded-full border-2 border-[#2D2C2A] bg-white shadow-sm transition-transform group-hover:scale-105">
            <img
              src="/images/logo-clean.jpg"
              alt="By Özcan Hairstyle 1992 Logosu"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="leading-tight">
            <span className="block font-serif text-lg font-bold tracking-tight text-[#1C1B1A]">
              By Özcan Hairstyle
            </span>
            <span className="block text-[11px] font-medium tracking-wider text-[#8B5E3C] uppercase">
              1992’den Beri • Anatomik Saç Kesimi
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Ana menü">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#2D2C2A] transition-colors hover:text-[#8B5E3C]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#2D2C2A] px-4 py-2.5 text-sm font-semibold text-[#F7F4EE] transition-colors hover:bg-[#8B5E3C]"
          >
            <MessageCircle className="h-4 w-4" />
            Randevu Al
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center justify-center rounded-lg border border-[#D8C3A5] bg-white p-2 text-[#1C1B1A] lg:hidden"
          aria-label="Menüyü aç veya kapat"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#D8C3A5]/60 bg-[#F7F4EE] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-base font-medium text-[#2D2C2A] hover:bg-[#EFEAE0]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#2D2C2A] px-4 py-3 text-base font-semibold text-[#F7F4EE]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp ile Randevu Al
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
