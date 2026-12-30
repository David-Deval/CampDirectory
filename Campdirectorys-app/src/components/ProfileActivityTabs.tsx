import React, { useState } from 'react';

export interface ProfileBookingItem {
  id: number | string;
  campName: string;
  location: string;
  visitDate: string;
}

export interface ProfileReviewItem {
  id: number | string;
  campName: string;
  comment: string;
  rating: number | string;
}

interface ProfileActivityTabsProps {
  bookings: ProfileBookingItem[];
  reviews: ProfileReviewItem[];
  loading?: boolean;
  onRebook?: (campName: string) => void;
}

export const ProfileActivityTabs: React.FC<ProfileActivityTabsProps> = ({
  bookings,
  reviews,
  loading = false,
  onRebook,
}) => {
  const [activeTab, setActiveTab] = useState<'history' | 'review'>('history');

  return (
    <div className="mt-8 bg-[#FAF6EE] border border-[#E6DFD3] rounded-3xl shadow-sm overflow-hidden w-full">
      <div className="bg-[#8F703C]/90 px-6 pt-4 pb-0 flex items-center justify-between border-b border-[#E6DFD3]">
        <div className="flex gap-8">
          <button
            type="button"
            onClick={() => setActiveTab('history')}
            className={`pb-3 font-serif font-bold text-sm md:text-base relative transition-colors cursor-pointer ${
              activeTab === 'history' ? 'text-white' : 'text-white/60 hover:text-white/90'
            }`}
          >
            Riwayat Kunjungan
            {activeTab === 'history' && (
              <span className="absolute bottom-0 left-0 w-full h-1 bg-[#FFD43B] rounded-t-full shadow-xs" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('review')}
            className={`pb-3 font-serif font-bold text-sm md:text-base relative transition-colors cursor-pointer ${
              activeTab === 'review' ? 'text-white' : 'text-white/60 hover:text-white/90'
            }`}
          >
            Ulasan Sebelumnya
            {activeTab === 'review' && (
              <span className="absolute bottom-0 left-0 w-full h-1 bg-[#FFD43B] rounded-t-full shadow-xs" />
            )}
          </button>
        </div>

        <span className="text-xs font-semibold text-white/80 bg-black/15 px-3 py-1 rounded-full mb-2">
          {activeTab === 'history' ? `${bookings.length} Kunjungan` : `${reviews.length} Ulasan`}
        </span>
      </div>

      <div className="p-6">
        {loading ? (
          <p className="text-xs text-gray-500 text-center py-6">Memuat aktivitas...</p>
        ) : activeTab === 'history' ? (
          bookings.length === 0 ? (
            <p className="text-xs text-gray-500 text-center py-6">Belum ada riwayat kunjungan.</p>
          ) : (
            <div className="space-y-3">
              {bookings.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center bg-white/80 p-4 rounded-2xl border border-gray-200/60 hover:border-[#8F703C]/30 transition-all shadow-xs"
                >
                  <div>
                    <h4 className="font-serif font-bold text-gray-900 text-base">{item.campName}</h4>
                    <p className="text-xs text-gray-500 mt-0.5">{item.location}</p>
                  </div>
                  <div className="text-center">
                    <span className="text-[10px] text-gray-400 block font-medium">Tanggal Kunjungan</span>
                    <span className="text-xs font-semibold text-gray-800">{item.visitDate}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRebook?.(item.campName)}
                    className="px-4 py-2 bg-[#FFD43B] hover:bg-[#f0c52f] text-gray-900 text-xs font-bold rounded-xl shadow-xs transition-transform active:scale-95 cursor-pointer"
                  >
                    Booking Lagi !
                  </button>
                </div>
              ))}
            </div>
          )
        ) : reviews.length === 0 ? (
          <p className="text-xs text-gray-500 text-center py-6">Belum ada ulasan yang diberikan.</p>
        ) : (
          <div className="space-y-3">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white/80 p-4 rounded-2xl border border-gray-200/60 flex justify-between items-center hover:border-[#8F703C]/30 transition-all shadow-xs"
              >
                <div>
                  <h4 className="font-serif font-bold text-gray-900 text-base">{rev.campName}</h4>
                  <p className="text-xs text-gray-600 italic mt-1">"{rev.comment}"</p>
                </div>
                <div className="flex items-center gap-1.5 bg-[#FFEFA8]/70 px-3 py-1 rounded-xl border border-[#E6DFD3]">
                  <span className="text-amber-500 text-sm">⭐</span>
                  <span className="font-bold text-xs text-gray-900">{rev.rating} / 5</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};