import React, { useState } from 'react';

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  // Perbarui interface agar menerima fasilitas dan akomodasi
  onApplyFilters: (min: number, max: number, facilities: string[], accommodation: string) => void;
}

export const FilterModal: React.FC<FilterModalProps> = ({ isOpen, onClose, onApplyFilters }) => {
  // 1. State untuk menyimpan budget min dan max (Default: 0 sampai 500k)
  const [minPrice, setMinPrice] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(500000);

  // State baru untuk fasilitas & akomodasi
  const [selectedFacilities, setSelectedFacilities] = useState<string[]>([]);
  const [selectedAccommodation, setSelectedAccommodation] = useState<string>('');

  // Batas absolut slider
  const minLimit = 0;
  const maxLimit = 1000000; // Batas atas 1 Juta
  const stepValue = 10000;  // Skala kelipatan 10.000

  if (!isOpen) return null;

  // Fungsi handle perubahan input minimum
  const handleMinChange = (value: number) => {
    if (value <= maxPrice) {
      setMinPrice(value);
    }
  };

  // Fungsi handle perubahan input maksimum
  const handleMaxChange = (value: number) => {
    if (value >= minPrice) {
      setMaxPrice(value);
    }
  };

  // Fungsi untuk handle centang fasilitas (Checkbox multiple)
  const handleFacilityToggle = (facility: string) => {
    if (selectedFacilities.includes(facility)) {
      // Jika sudah ada, hapus dari list (uncheck)
      setSelectedFacilities(selectedFacilities.filter((item) => item !== facility));
    } else {
      // Jika belum ada, tambahkan ke list (check)
      setSelectedFacilities([...selectedFacilities, facility]);
    }
  };

  const handleApply = () => {
    // Kirim data harga, fasilitas, dan akomodasi ke parent
    onApplyFilters(minPrice, maxPrice, selectedFacilities, selectedAccommodation); 
    onClose(); // Tutup modal
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-xs" onClick={onClose} />

      {/* Konten Utama Pop-up */}
      <div className="relative bg-[#FCF9F2] w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 md:p-8 shadow-2xl border border-[#E6DFD3] text-gray-800">
        
        {/* --- SECTION 1: FILTER BUDGET (DYNAMIC) --- */}
        <div className="mb-6">
          <h3 className="font-serif font-bold text-xl text-[#33261C] mb-3">Filter Budget</h3>
          <p className="text-xs font-semibold text-gray-600 mb-2">Input Range</p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-5 text-sm">
            {/* Input Minimum */}
            <div className="flex-1 flex items-center gap-2">
              <span className="w-16 font-medium text-xs">Minimum</span>
              <input 
                type="number" 
                step={stepValue}
                min={minLimit}
                max={maxLimit}
                value={minPrice}
                onChange={(e) => handleMinChange(Number(e.target.value))}
                placeholder="input your minimum price ...." 
                className="w-full bg-[#FAF6EE] border border-gray-300 rounded-md py-1.5 px-3 text-xs outline-none focus:border-[#8F703C]" 
              />
            </div>
            {/* Input Maksimum */}
            <div className="flex-1 flex items-center gap-2">
              <span className="w-16 font-medium text-xs">Maximum</span>
              <input 
                type="number" 
                step={stepValue}
                min={minLimit}
                max={maxLimit}
                value={maxPrice}
                onChange={(e) => handleMaxChange(Number(e.target.value))}
                placeholder="input your maximum price ...." 
                className="w-full bg-[#FAF6EE] border border-gray-300 rounded-md py-1.5 px-3 text-xs outline-none focus:border-[#8F703C]" 
              />
            </div>
          </div>

          {/* Slider Ganda Interaktif */}
          <div className="relative h-5 flex items-center mb-2">
            <div className="absolute h-1 bg-amber-100 rounded-full w-full pointer-events-none" />
            <div 
              className="absolute h-1 bg-[#FFD43B] rounded-full pointer-events-none" 
              style={{
                left: `${(minPrice / maxLimit) * 100}%`,
                right: `${100 - (maxPrice / maxLimit) * 100}%`
              }}
            />
            <input 
              type="range"
              min={minLimit}
              max={maxLimit}
              step={stepValue}
              value={minPrice}
              onChange={(e) => handleMinChange(Number(e.target.value))}
              className="absolute w-full h-1 appearance-none bg-transparent pointer-events-none appearance-none-thumb:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#FFD43B] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:pointer-events-auto"
            />
            <input 
              type="range"
              min={minLimit}
              max={maxLimit}
              step={stepValue}
              value={maxPrice}
              onChange={(e) => handleMaxChange(Number(e.target.value))}
              className="absolute w-full h-1 appearance-none bg-transparent pointer-events-none appearance-none-thumb:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#FFD43B] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:pointer-events-auto"
            />
          </div>

          <div className="flex justify-between text-[10px] text-gray-400 font-semibold mb-3">
            <span>Min</span>
            <span>Max</span>
          </div>

          <p className="text-[11px] italic font-serif text-[#8F703C]">
            Rp. {minPrice.toLocaleString('id-ID')} - Rp. {maxPrice.toLocaleString('id-ID')}
          </p>
        </div>

        <hr className="border-[#E6DFD3] my-6" />

        {/* --- SECTION 2: FILTER FASILITAS --- */}
        <div className="mb-6">
          <h3 className="font-serif font-bold text-xl text-[#33261C] mb-4">Filter Fasilitas</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm font-serif">
            <div className="space-y-2">
              <p className="font-bold text-gray-700 text-sm mb-1">Fasilitas Dasar</p>
              {['Sumber air bersih', 'Pos P3K', 'Kamar mandi', 'Sumber listrik', 'Sinyal Handphone', 'Mushola'].map((item) => (
                <label key={item} className="flex items-center gap-3 cursor-pointer text-xs md:text-sm">
                  <input 
                    type="checkbox" 
                    checked={selectedFacilities.includes(item)}
                    onChange={() => handleFacilityToggle(item)}
                    className="w-4 h-4 accent-[#8F703C]" 
                  />
                  <span>{item}</span>
                </label>
              ))}
            </div>
            <div className="space-y-2">
              <p className="font-bold text-gray-700 text-sm mb-1">Fasilitas Tambahan</p>
              {['Cafetaria', 'Akses Sungai', 'Api Unggun'].map((item) => (
                <label key={item} className="flex items-center gap-3 cursor-pointer text-xs md:text-sm">
                  <input 
                    type="checkbox" 
                    checked={selectedFacilities.includes(item)}
                    onChange={() => handleFacilityToggle(item)}
                    className="w-4 h-4 accent-[#8F703C]" 
                  />
                  <span>{item}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <hr className="border-[#E6DFD3] my-6" />

        {/* --- SECTION 3: FILTER AKOMODASI --- */}
        <div className="mb-8">
          <h3 className="font-serif font-bold text-xl text-[#33261C] mb-4">Filter Akomodasi</h3>
          <div className="space-y-3 text-xs md:text-sm font-serif">
            {[
              'Sewa Tenda di Lokasi ( Bayar harga sewa tenda dan lahanya )',
              'Bawa Tenda Sendiri ( Bayar sewa lahan )',
              'Campervan Area ( Bisa parkir mobil di samping tenda )'
            ].map((item) => (
              <label key={item} className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="radio" 
                  name="akomodasi" 
                  checked={selectedAccommodation === item}
                  onChange={() => setSelectedAccommodation(item)}
                  className="w-4 h-4 accent-[#FFD43B]" 
                />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </div>

        {/* TOMBOL AKSI */}
        <div className="flex justify-center gap-6 pt-2">
          <button 
            onClick={onClose} 
            className="px-8 py-2 bg-[#D1C2A5] text-[#FCF9F2] font-bold rounded-lg hover:brightness-95 transition-all text-sm md:text-base shadow-xs"
          >
            Batalkan
          </button>
          <button 
            onClick={handleApply} 
            className="px-8 py-2 bg-[#FFD43B] text-gray-900 font-bold rounded-lg hover:brightness-95 transition-all text-sm md:text-base shadow-xs"
          >
            Terapkan
          </button>
        </div>

      </div>
    </div>
  );
};