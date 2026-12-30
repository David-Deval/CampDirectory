import React, { useState } from 'react';
import type { CampPlace } from '../data/campData';
import { Link } from 'react-router-dom';

interface CampCardProps {
  camp: CampPlace;
  variant?: 'vertical' | 'horizontal' | 'hero';
  showBookmark?: boolean;
  isSaved?: boolean;
  onToggleSave?: (campId: number) => void;
  showBookingBtn?: boolean;
  heroText?: string;
  children?: React.ReactNode;
}

export const CampCard: React.FC<CampCardProps> = ({
  camp,
  variant = 'vertical',
  showBookmark = false,
  isSaved,
  onToggleSave,
  heroText,
  children,
}) => {
  const [localSaved, setLocalSaved] = useState<boolean>(false);
  const savedState = isSaved !== undefined ? isSaved : localSaved;

  const handleBookmarkClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onToggleSave) {
      onToggleSave(camp.id);
    } else {
      setLocalSaved((prev) => !prev);
    }
  };

  const safeRating = Math.max(0, Math.min(5, Math.round(Number(camp.rating) || 0)));
  const renderStars = (rating: number) => '⭐'.repeat(rating);

  const getBadgeColor = (category: string) => {
    switch (category) {
      case 'Gunung': return 'bg-[#8F703C] text-white';
      case 'Hutan': return 'bg-[#5C6E46] text-white';
      case 'Pantai': return 'bg-[#3A7D8C] text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  if (variant === 'hero') {
    return (
      <div className="relative w-full h-64 md:h-80 rounded-3xl overflow-hidden shadow-lg group cursor-pointer">
        <img
          src={camp.image}
          alt={camp.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center p-6 text-center">
          <h2 className="text-white text-xl md:text-3xl font-serif font-bold drop-shadow-md">
            {heroText || camp.name}
          </h2>
        </div>
      </div>
    );
  }

  if (variant === 'horizontal') {
    return (
      <div className="bg-[#FAF6EE] border border-[#E6DFD3] rounded-2xl overflow-hidden shadow-sm flex flex-col sm:flex-row hover:shadow-md transition-shadow duration-300">
        <div className="w-full sm:w-2/5 h-48 sm:h-auto min-h-[180px]">
          <img src={camp.image} alt={camp.name} className="w-full h-full object-cover" />
        </div>

        <div className="p-5 flex-1 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex justify-between items-start">
              <h3 className="font-serif font-bold text-xl text-[#33261C]">{camp.name}</h3>
              <span className="text-xs text-gray-500">{camp.location}</span>
            </div>

            <div className="space-y-1 text-sm text-gray-800">
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#554335]">Rating:</span>
                <span className="text-amber-500">{renderStars(safeRating)}</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="font-bold text-[#554335]">Tags:</span>
                <span className={`text-xs px-2.5 py-0.5 rounded-md font-medium ${getBadgeColor(camp.category)}`}>
                  {camp.category}
                </span>
              </div>

              <div className="pt-2">
                <p className="text-[10px] text-gray-400">Harga:</p>
                <p className="text-base font-serif font-bold text-[#8F703C]">
                  Rp {Number(camp.price ?? 0).toLocaleString('id-ID')} <span className="text-xs font-sans font-normal text-gray-500">/ malam</span>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-gray-200/60 flex justify-between items-center">
            {showBookmark && (
              <button
                onClick={handleBookmarkClick}
                className={`transition-colors p-2 rounded-full flex items-center gap-1 text-xs ${
                  savedState
                    ? 'text-amber-500 bg-amber-50'
                    : 'text-gray-400 hover:text-[#8F703C]'
                }`}
                title={savedState ? 'Tersimpan' : 'Simpan tempat ini'}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill={savedState ? 'currentColor' : 'none'}
                  viewBox="0 0 24 24"
                  strokeWidth={1.8}
                  stroke="currentColor"
                  className="w-5 h-5 inline-block"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
                </svg>
                <span className="font-medium">{savedState ? 'Tersimpan' : 'Simpan'}</span>
              </button>
            )}

            <Link to={`/campdetail/${camp.id}`} className="text-xs font-semibold text-blue-600 hover:underline">
              See Details
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF6EE] border border-[#E6DFD3] rounded-2xl p-4 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow duration-300">
      <div>
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-serif font-bold text-lg text-[#33261C] truncate">{camp.name}</h3>
          <span className={`text-xs px-3 py-1 rounded-full font-medium ${getBadgeColor(camp.category)}`}>
            {camp.category}
          </span>
        </div>

        <div className="w-full h-44 rounded-xl overflow-hidden mb-4 relative">
          <img src={camp.image} alt={camp.name} className="w-full h-full object-cover" />

          {showBookmark && (
            <button
              onClick={handleBookmarkClick}
              className={`absolute top-3 right-3 transition-colors p-2 rounded-full backdrop-blur-xs shadow-xs ${
                savedState
                  ? 'text-amber-500 bg-white/95'
                  : 'text-gray-500 bg-white/70 hover:text-[#8F703C]'
              }`}
              title={savedState ? 'Tersimpan' : 'Simpan tempat ini'}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill={savedState ? 'currentColor' : 'none'}
                viewBox="0 0 24 24"
                strokeWidth={1.8}
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
              </svg>
            </button>
          )}
        </div>

        <div className="space-y-1.5 text-sm text-gray-800">
          <div className="flex items-center">
            <span className="font-bold text-[#554335] w-16 flex justify-between">Rating<span>:</span></span>
            <span className="text-xs ml-2">{renderStars(safeRating)}</span>
          </div>
          <div className="flex items-start">
            <span className="font-bold text-[#554335] w-16 flex justify-between shrink-0">Lokasi<span>:</span></span>
            <span className="text-xs ml-2 truncate">{camp.location}</span>
          </div>
        </div>
      </div>

      {children && <div className="mt-3">{children}</div>}

      <div className="mt-5 pt-3 border-t border-[#EDF2F7] flex justify-between items-end">
        <div>
          <p className="text-[10px] text-gray-500">Mulai dari</p>
          <p className="text-sm md:text-base font-serif font-bold text-[#8F703C]">
            Rp {Number(camp.price ?? 0).toLocaleString('id-ID')} <span className="text-[10px] font-sans font-normal text-gray-500">/ malam</span>
          </p>
        </div>
        <Link to={`/campdetail/${camp.id}`} className="text-xs font-semibold text-blue-600 hover:underline">
          See Details
        </Link>
      </div>
    </div>
  );
};