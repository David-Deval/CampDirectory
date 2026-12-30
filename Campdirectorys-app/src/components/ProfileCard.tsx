import React from 'react';
import type { UserProfileData } from './EditProfileModal';

interface ProfileCardProps {
  userData: UserProfileData;
  onEditClick: () => void;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ userData, onEditClick }) => {
  return (
    <div className="bg-[#FAF6EE] border border-[#E6DFD3] rounded-3xl p-6 md:p-8 shadow-md flex flex-col md:flex-row items-center gap-8 relative overflow-hidden w-full">
      {/* Garis Aksen Emas Atas */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-[#8F703C]/80" />

      {/* Foto Profil + Badge Dinamis */}
      <div className="relative group shrink-0 mt-2 md:mt-0">
        <button
          onClick={onEditClick}
          title="Klik untuk edit profil & badge"
          className="w-32 h-32 md:w-36 md:h-36 rounded-full bg-[#EED8A2] border-4 border-white flex items-center justify-center shadow-md overflow-hidden relative cursor-pointer group-hover:ring-4 group-hover:ring-[#8F703C]/40 transition-all"
        >
          <span className="font-serif text-4xl font-bold text-[#5C4010] select-none group-hover:scale-90 transition-transform">
            {userData.name ? userData.name.charAt(0).toUpperCase() : 'U'}
          </span>

          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-xs font-semibold gap-1">
            <span className="text-base">📷</span>
            <span>Edit Profile</span>
          </div>
        </button>

        {/* Badge Dinamis Sesuai Pilihan Pengguna */}
        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-[#8F703C] text-white text-[10px] font-bold px-3 py-0.5 rounded-full shadow-xs whitespace-nowrap">
          {userData.badge || '🏕️ Pro Camper'}
        </span>
      </div>

      {/* Detail Data Diri */}
      <div className="flex-1 w-full bg-white/80 border border-[#E6DFD3] rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between shadow-xs">
        <div className="mb-4 border-b border-gray-100 pb-3">
          <h3 className="font-serif font-bold text-2xl text-[#33261C]">
            {userData.name}
          </h3>
          <p className="text-xs text-gray-500 font-medium mt-0.5">@{userData.username}</p>
        </div>

        <div className="space-y-3 text-sm text-gray-800 pr-10">
          <div className="flex items-center">
            <span className="w-32 font-semibold text-gray-500">Email</span>
            <span className="mx-2 text-gray-400">:</span>
            <span className="text-blue-600 font-medium truncate">{userData.email}</span>
          </div>
          <div className="flex items-center">
            <span className="w-32 font-semibold text-gray-500">No. Telephone</span>
            <span className="mx-2 text-gray-400">:</span>
            <span className="font-medium text-gray-900">{userData.phone || '-'}</span>
          </div>
        </div>

        <button 
          onClick={onEditClick}
          className="absolute top-0 right-0 h-full bg-[#FFD43B] hover:bg-[#f0c52f] active:bg-[#e0b525] text-gray-900 font-bold px-3.5 py-2 flex items-center justify-center shadow-xs transition-all text-xs cursor-pointer tracking-wide"
          style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
        >
          Edit Profile
        </button>
      </div>
    </div>
  );
};