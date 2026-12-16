import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import type { GalleryItem } from '../types';

interface GallerySectionProps {
  items: GalleryItem[];
}

const CATEGORIES = [
  { id: 'all', label: 'Tümü' },
  { id: 'anatomik', label: 'Anatomik saç kesimleri' },
  { id: 'sac_modelleri', label: 'Saç modelleri' },
  { id: 'sakal', label: 'Sakal tasarımları' },
  { id: 'oncesi_sonrasi', label: 'Öncesi ve sonrası' },
  { id: 'salonumuz', label: 'Salonumuz' },
];

export const GallerySection: React.FC<GallerySectionProps> = ({ items }) => {
  const [activeCat, setActiveCat] = useState('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filtered = activeCat === 'all' ? items : items.filter((item) => item.category === activeCat);

  return (
    <section id="galeri" className="border-t border-[#D8C3A5]/60 bg-[#F7F4EE] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <span className="text-xs font-bold tracking-widest text-[#8B5E3C] uppercase">Galeri</span>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#1C1B1A] sm:text-4xl">
            Çalışmalarımız ve Salonumuz
          </h2>
        </div>

        {/* Category Filter */}
        <div className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const isSelected = activeCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCat(cat.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isSelected
                    ? 'bg-[#2D2C2A] text-[#F7F4EE]'
                    : 'border border-[#D8C3A5] bg-white text-[#2D2C2A] hover:bg-[#EFEAE0]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-[#D8C3A5] bg-white p-10 text-center text-sm text-[#5C5852]">
            Bu kategoride henüz görsel bulunmamaktadır.
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group relative overflow-hidden rounded-2xl border border-[#D8C3A5] bg-white text-left shadow-xs transition-all hover:shadow-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EFEAE0]">
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-[#1C1B1A]/0 transition-colors group-hover:bg-[#1C1B1A]/25">
                    <span className="flex h-11 w-11 scale-90 items-center justify-center rounded-full bg-white/90 text-[#1C1B1A] opacity-0 shadow-sm transition-all group-hover:scale-100 group-hover:opacity-100">
                      <ZoomIn className="h-5 w-5" />
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-serif text-base font-bold text-[#1C1B1A]">{item.title}</h3>
                  {item.description && (
                    <p className="mt-1 line-clamp-2 text-xs text-[#5C5852]">{item.description}</p>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1B1A]/85 p-4 backdrop-blur-xs"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute top-3 right-3 z-10 rounded-full bg-[#1C1B1A]/80 p-2 text-white hover:bg-[#1C1B1A]"
              aria-label="Görseli kapat"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="max-h-[70vh] overflow-hidden bg-[#EFEAE0]">
              <img
                src={lightboxItem.image_url}
                alt={lightboxItem.title}
                className="mx-auto max-h-[70vh] w-full object-contain"
              />
            </div>
            <div className="p-5">
              <h3 className="font-serif text-xl font-bold text-[#1C1B1A]">{lightboxItem.title}</h3>
              {lightboxItem.description && (
                <p className="mt-1.5 text-sm text-[#4A4744]">{lightboxItem.description}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
