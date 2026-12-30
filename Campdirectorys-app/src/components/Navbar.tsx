import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const location = useLocation();

  // Helper untuk mengecek apakah link aktif agar gaya teks/garis bawahnya sesuai
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="w-full bg-[#FCF9F2] border-b border-gray-200 py-4 px-8 md:px-16 flex justify-between items-center sticky top-0 z-50">
      {/* Kiri: Logo (Mengarah ke Home) */}
      <Link to="/" className="flex items-center gap-2 cursor-pointer">
        <img 
           src="/Logo.png"
           alt="Camp Directory Logo"
           className="h-10 w-auto object-contain"
        />
      </Link>

      {/* Kanan: Menu Navigasi */}
      <div className="flex items-center gap-8 font-medium">
        <Link 
          to="/home" 
          className={`transition-colors pb-1 ${
            isActive('/home') 
              ? 'text-gray-900 border-b-2 border-[#8F703C]' 
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          Home
        </Link>
        
        <Link 
          to="/explore" 
          className={`transition-colors pb-1 ${
            isActive('/explore') 
              ? 'text-gray-900 border-b-2 border-[#8F703C]' 
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          Explore
        </Link>

        {/* Placeholder untuk halaman Saved & Profile (bisa disesuaikan nanti jika halamannya sudah ada) */}
        <Link 
          to="/saved" 
          className={`transition-colors pb-1 ${
            isActive('/saved')
            ? 'text-gray-900 border-b-2 border-[#8F703C]'
            : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          Saved
        </Link>
        
        <Link 
          to="/profile" 
          className={`transition-colors pb-1 ${
            isActive('/profile')
            ? 'text-gray-900 border-b-2 border-[#8F703C]'
            : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          Profile
        </Link>
      </div>
    </nav>
  );
};