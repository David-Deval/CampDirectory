import React from 'react';

interface ProfileStatsProps {
  visitedCount: number;
  reviewCount: number;
}

export const ProfileStats: React.FC<ProfileStatsProps> = ({
  visitedCount,
  reviewCount,
}) => {
  return (
    <div className="bg-[#FFEFA8]/90 border border-[#E6DFD3] rounded-2xl p-3 shadow-sm flex justify-around items-center max-w-md mx-auto backdrop-blur-xs">
      <div className="text-center px-4">
        <p className="text-xs text-gray-700 font-medium">Dikunjungi</p>
        <span className="inline-block mt-1 px-3 py-0.5 bg-white rounded-full text-xs font-bold text-gray-800 shadow-xs">
          {visitedCount} Tempat
        </span>
      </div>
      <div className="h-7 w-[1px] bg-[#D1C5B3]"></div>
      <div className="text-center px-4">
        <p className="text-xs text-gray-700 font-medium">Ulasan diberikan</p>
        <span className="inline-block mt-1 px-3 py-0.5 bg-white rounded-full text-xs font-bold text-gray-800 shadow-xs">
          {reviewCount} Tempat
        </span>
      </div>
    </div>
  );
};