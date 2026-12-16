import React from 'react';
import { CONTACT_INFO } from '../data/siteData';

interface FooterProps {
  onOpenKvkk: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenKvkk }) => {
  return (
    <footer className="border-t border-[#D8C3A5] bg-[#2D2C2A] py-12 text-[#EFEAE0]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <img
              src="/images/logo-clean.jpg"
              alt="By Özcan Hairstyle 1992 Logosu"
              className="h-14 w-14 rounded-full border-2 border-[#D8C3A5] bg-white object-cover"
            />
            <div>
              <p className="font-serif text-xl font-bold text-white">By Özcan Hairstyle</p>
              <p className="text-xs text-[#D8C3A5]">
                1992’den Beri • Her Saç Bir Hikaye, Biz Ustalığını Yazıyoruz.
              </p>
              <p className="mt-1 text-xs text-[#D8C3A5]/80">{CONTACT_INFO.address}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <a href="#ana-sayfa" className="hover:text-[#D8C3A5]">
              Ana Sayfa
            </a>
            <a href="#anatomik-kesim" className="hover:text-[#D8C3A5]">
              Anatomik Saç Kesimi
            </a>
            <a href="#hizmetlerimiz" className="hover:text-[#D8C3A5]">
              Hizmetlerimiz
            </a>
            <a href="#galeri" className="hover:text-[#D8C3A5]">
              Galeri
            </a>
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D8C3A5]"
            >
              Instagram
            </a>
            <button type="button" onClick={onOpenKvkk} className="hover:text-[#D8C3A5]">
              KVKK &amp; Gizlilik Politikası
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 text-center text-xs text-[#D8C3A5]/80 sm:text-left">
          © {new Date().getFullYear()} By Özcan Hairstyle. Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  );
};
