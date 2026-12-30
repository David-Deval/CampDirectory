import React from 'react';

interface CampGalleryProps {
  galleryImages: (string | undefined)[];
  activeImgIndex: number;
  setActiveImgIndex: (index: number) => void;
  campName: string;
}

export const CampGallery: React.FC<CampGalleryProps> = ({
  galleryImages,
  activeImgIndex,
  setActiveImgIndex,
  campName,
}) => {
  return (
    <div className="mb-8 space-y-3">
      {/* Gambar Utama Besar */}
      <div className="w-full h-72 md:h-[450px] rounded-3xl overflow-hidden shadow-md border border-[#E6DFD3] relative bg-black/5">
        <img 
          src={galleryImages[activeImgIndex]} 
          alt={`${campName} - View ${activeImgIndex + 1}`} 
          className="w-full h-full object-cover transition-all duration-300 ease-in-out" 
        />
        <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-xs text-white text-xs px-3 py-1 rounded-full font-sans">
          Foto {activeImgIndex + 1} dari {galleryImages.length}
        </div>
      </div>

      {/* Thumbnail Kecil */}
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
        {galleryImages.map((imgUrl, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setActiveImgIndex(index)}
            className={`relative flex-shrink-0 w-24 h-20 md:w-32 md:h-24 rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${
              activeImgIndex === index
                ? 'border-[#8F703C] ring-2 ring-[#8F703C]/30 scale-105 shadow-md'
                : 'border-transparent opacity-60 hover:opacity-100 hover:scale-100'
            }`}
          >
            <img 
              src={imgUrl} 
              alt={`Thumbnail ${index + 1}`} 
              className="w-full h-full object-cover" 
            />
          </button>
        ))}
      </div>
    </div>
  );
};