import React, { useState } from 'react';

interface FaceShapeInfo {
  id: 'oval' | 'yuvarlak' | 'kare' | 'dikdortgen' | 'ucgen';
  name: string;
  summary: string;
  hairApproach: string;
  beardApproach: string;
}

const FACE_SHAPES: FaceShapeInfo[] = [
  {
    id: 'oval',
    name: 'Oval Yüz',
    summary: 'Alın ve çene dengeli, elmacık kemikleri hafif belirgin ve oranlı yapıdadır.',
    hairApproach: 'Doğal çıkış yönüne uygun, üstte hafif hacimli ve yanları dengeli kesimler orantıyı korur.',
    beardApproach: 'Yüzün doğal dengesini bozmayan kısa ve temiz hatlı sakal modelleri idealdir.',
  },
  {
    id: 'yuvarlak',
    name: 'Yuvarlak Yüz',
    summary: 'Yüz genişliği ve uzunluğu birbirine yakındır; yanak ve çene hattı yumuşaktır.',
    hairApproach: 'Yanları daha toplu tutup tepe bölgesine dikey hacim kazandırarak yüzü daha uzun gösteririz.',
    beardApproach: 'Yanaklarda net hatlı, çene ucunda hafif uzun bırakılan sakal yüzü ince gösterir.',
  },
  {
    id: 'kare',
    name: 'Kare Yüz',
    summary: 'Alın, elmacık kemikleri ve çene hattı benzer genişlikte; çene köşeleri belirgindir.',
    hairApproach: 'Şakak ve tepe geçişlerini yumuşatan dokulu makas kesimleri güçlü çene yapısını dengeler.',
    beardApproach: 'Köşeleri hafif yuvarlatılmış, çene çizgisini takip eden dengeli sakal tasarımı önerilir.',
  },
  {
    id: 'dikdortgen',
    name: 'Dikdörtgen Yüz',
    summary: 'Yüz boyu enine göre belirgin şekilde uzundur; alın ve çene hattı düz iner.',
    hairApproach: 'Tepeyi aşırı yükseltmeden yanlara kontrollü dolgunluk vererek yüz boyunu dengeleriz.',
    beardApproach: 'Çene altında aşırı uzamayan, yanaklarda hafif dolgunluk bırakan sakal formu uyumludur.',
  },
  {
    id: 'ucgen',
    name: 'Üçgen Yüz',
    summary: 'Çene hattı alına göre daha geniş veya alın geniş çene daha dar yapıdadır.',
    hairApproach: 'Dar olan bölgeye hacim kazandırıp geniş olan bölgeyi toplayarak görsel denge kurarız.',
    beardApproach: 'Çene genişliğini dengeleyen, yanak geçişleri yumuşak tutulmuş sakal kesimi uygulanır.',
  },
];

const FaceSvg: React.FC<{ id: FaceShapeInfo['id']; active: boolean }> = ({ id, active }) => {
  const stroke = active ? '#8B5E3C' : '#2D2C2A';
  const guide = active ? '#A67B5B' : '#9C948A';

  return (
    <svg viewBox="0 0 120 140" className="mx-auto h-28 w-24" aria-hidden="true">
      {/* Anatomical guide lines */}
      <line x1="60" y1="12" x2="60" y2="128" stroke={guide} strokeWidth="1" strokeDasharray="3 3" />
      <line x1="20" y1="52" x2="100" y2="52" stroke={guide} strokeWidth="1" strokeDasharray="3 3" />
      <line x1="24" y1="88" x2="96" y2="88" stroke={guide} strokeWidth="1" strokeDasharray="3 3" />

      {id === 'oval' && (
        <ellipse cx="60" cy="70" rx="33" ry="48" fill="none" stroke={stroke} strokeWidth="2.5" />
      )}
      {id === 'yuvarlak' && (
        <circle cx="60" cy="72" r="39" fill="none" stroke={stroke} strokeWidth="2.5" />
      )}
      {id === 'kare' && (
        <rect x="24" y="26" width="72" height="88" rx="14" fill="none" stroke={stroke} strokeWidth="2.5" />
      )}
      {id === 'dikdortgen' && (
        <rect x="29" y="18" width="62" height="104" rx="14" fill="none" stroke={stroke} strokeWidth="2.5" />
      )}
      {id === 'ucgen' && (
        <path
          d="M60 22 C76 22 86 38 92 66 C96 86 98 104 84 114 C72 121 48 121 36 114 C22 104 24 86 28 66 C34 38 44 22 60 22 Z"
          fill="none"
          stroke={stroke}
          strokeWidth="2.5"
        />
      )}

      {/* Subtle anatomical reference points */}
      <circle cx="60" cy="52" r="2.2" fill={stroke} />
      <circle cx="60" cy="88" r="2.2" fill={stroke} />
    </svg>
  );
};

export const FaceShapeDiagrams: React.FC = () => {
  const [selectedId, setSelectedId] = useState<FaceShapeInfo['id']>('oval');
  const activeShape = FACE_SHAPES.find((s) => s.id === selectedId) || FACE_SHAPES[0];

  return (
    <div className="mt-14 rounded-2xl border border-[#D8C3A5] bg-white p-6 shadow-xs sm:p-8">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold tracking-wider text-[#8B5E3C] uppercase">
            Öğretici Yüz Şekli Rehberi
          </span>
          <h3 className="mt-1 font-serif text-2xl font-bold text-[#1C1B1A]">
            Yüz Şeklinize Göre Anatomik Yaklaşım
          </h3>
        </div>
        <p className="text-sm text-[#4A4744]">
          İncelemek istediğiniz yüz şeklini seçin:
        </p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {FACE_SHAPES.map((shape) => {
          const isActive = shape.id === selectedId;
          return (
            <button
              key={shape.id}
              type="button"
              onClick={() => setSelectedId(shape.id)}
              className={`flex flex-col items-center rounded-xl border p-3 text-center transition-all ${
                isActive
                  ? 'border-[#8B5E3C] bg-[#EFEAE0] shadow-xs'
                  : 'border-[#D8C3A5]/60 bg-[#F7F4EE]/60 hover:border-[#8B5E3C]/50 hover:bg-[#EFEAE0]/50'
              }`}
            >
              <FaceSvg id={shape.id} active={isActive} />
              <span
                className={`mt-2 text-sm font-semibold ${
                  isActive ? 'text-[#8B5E3C]' : 'text-[#1C1B1A]'
                }`}
              >
                {shape.name}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-4 rounded-xl border border-[#D8C3A5]/70 bg-[#F7F4EE] p-5 sm:grid-cols-3">
        <div>
          <p className="text-xs font-bold tracking-wider text-[#8B5E3C] uppercase">Anatomik Yapı</p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#2D2C2A]">{activeShape.summary}</p>
        </div>
        <div>
          <p className="text-xs font-bold tracking-wider text-[#8B5E3C] uppercase">Saç Kesim Yaklaşımı</p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#2D2C2A]">{activeShape.hairApproach}</p>
        </div>
        <div>
          <p className="text-xs font-bold tracking-wider text-[#8B5E3C] uppercase">Sakal Tasarımı</p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#2D2C2A]">{activeShape.beardApproach}</p>
        </div>
      </div>
    </div>
  );
};
