import React from 'react';
import { ExternalLink, MessageSquareQuote, Star } from 'lucide-react';
import type { GoogleReview } from '../types';

interface ReviewsSectionProps {
  reviews: GoogleReview[];
  googleReviewUrl: string;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ reviews, googleReviewUrl }) => {
  return (
    <section className="border-t border-[#D8C3A5]/60 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold tracking-widest text-[#8B5E3C] uppercase">
              Google Müşteri Yorumları
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#1C1B1A]">
              Misafirlerimizin Gerçek Deneyimleri
            </h2>
          </div>
          {googleReviewUrl && (
            <a
              href={googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#D8C3A5] bg-[#F7F4EE] px-4 py-2.5 text-sm font-semibold text-[#1C1B1A] transition-colors hover:border-[#8B5E3C] hover:bg-[#EFEAE0]"
            >
              Google’da Yorumları Gör / Yorum Yap
              <ExternalLink className="h-4 w-4 text-[#8B5E3C]" />
            </a>
          )}
        </div>

        {reviews.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#D8C3A5] bg-[#F7F4EE] p-8 text-center">
            <MessageSquareQuote className="mx-auto h-10 w-10 text-[#8B5E3C]" />
            <h3 className="mt-3 font-serif text-lg font-bold text-[#1C1B1A]">
              Doğrulanmış Google Yorumları
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#4A4744]">
              By Özcan Hairstyle olarak yalnızca gerçek Google müşteri yorumlarını paylaşıyoruz. Doğrulanmış yorumları incelemek veya deneyiminizi paylaşmak için Google sayfamızı ziyaret edebilirsiniz.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="flex flex-col justify-between rounded-2xl border border-[#D8C3A5]/80 bg-[#F7F4EE] p-6"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#8B5E3C]">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#2D2C2A]">“{rev.review_text}”</p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#D8C3A5]/50 pt-3 text-xs text-[#5C5852]">
                  <span className="font-semibold text-[#1C1B1A]">{rev.author_name}</span>
                  <span>{rev.review_date}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
