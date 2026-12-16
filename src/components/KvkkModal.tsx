import React from 'react';
import { X, ShieldCheck } from 'lucide-react';

interface KvkkModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const KvkkModal: React.FC<KvkkModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1B1A]/75 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#D8C3A5] bg-[#F7F4EE] p-6 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#D8C3A5] pb-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-6 w-6 text-[#8B5E3C]" />
            <h3 className="font-serif text-xl font-bold text-[#1C1B1A]">
              KVKK Aydınlatma Metni ve Gizlilik Politikası
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#4A4744] hover:bg-[#EFEAE0] hover:text-[#1C1B1A]"
            aria-label="Kapat"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#2D2C2A]">
          <p>
            <strong>1. Veri Sorumlusu:</strong> 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca kişisel verileriniz, veri sorumlusu sıfatıyla <strong>By Özcan Hairstyle</strong> tarafından aşağıda açıklanan kapsamda işlenmektedir.
          </p>
          <p>
            <strong>2. İşlenen Kişisel Veriler ve Amaçları:</strong> Randevu talebi oluşturduğunuzda paylaştığınız ad-soyad, telefon numarası, seçilen hizmet, tarih/saat ve ek not bilgileriniz; yalnızca randevunuzun planlanması, onaylanması, gerektiğinde sizinle iletişime geçilmesi ve hizmet kalitemizin sürdürülmesi amacıyla işlenir.
          </p>
          <p>
            <strong>3. Kişisel Verilerin Aktarılması:</strong> Kişisel verileriniz üçüncü kişi veya kurumlarla ticari amaçla paylaşılmaz, satılmaz. Yalnızca yasal yükümlülüklerin gerektirdiği durumlarda yetkili mercilerle paylaşılabilir.
          </p>
          <p>
            <strong>4. Saklama Süresi ve Güvenlik:</strong> Verileriniz, randevu ve müşteri iletişimi amacının gerektirdiği makul süre boyunca güvenli sunucu ortamında saklanır; yetkisiz erişime karşı teknik önlemlerle korunur.
          </p>
          <p>
            <strong>5. Haklarınız:</strong> KVKK’nın 11. maddesi kapsamında kişisel verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini talep etme haklarına sahipsiniz. Taleplerinizi iletişim kanallarımız üzerinden bize iletebilirsiniz.
          </p>
        </div>

        <div className="mt-6 flex justify-end border-t border-[#D8C3A5] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#2D2C2A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#8B5E3C]"
          >
            Anladım, Kapat
          </button>
        </div>
      </div>
    </div>
  );
};
