import React, { useState } from 'react';
import Map, { Marker, Popup, NavigationControl } from 'react-map-gl/maplibre';
import maplibregl from 'maplibre-gl';
import { useNavigate } from 'react-router-dom'; // <-- 1. Import useNavigate
import type { CampPlace } from '../data/campData';

import 'maplibre-gl/dist/maplibre-gl.css';

interface CustomMapProps {
  camps: CampPlace[];
}

export const CustomMap: React.FC<CustomMapProps> = ({ camps }) => {
  const [selectedCamp, setSelectedCamp] = useState<CampPlace | null>(null);
  const navigate = useNavigate(); // <-- 2. Inisialisasi navigate

  const indonesiaBounds: [number, number, number, number] = [
    95.0, -11.0, 
    141.0, 6.0    
  ];

  const validCamps = camps.filter(
  (camp) =>
    Array.isArray(camp.position) &&
    camp.position.length === 2 &&
    Number.isFinite(Number(camp.position[0])) &&
    Number.isFinite(Number(camp.position[1]))
  );

  const getMarkerColor = (category: string) => {
    if (category === 'Gunung') return '#E63946'; 
    if (category === 'Hutan') return '#2A9D8F';  
    if (category === 'Glamping') return '#F4A261'; 
    return '#457B9D'; 
  };

  return (
    <div className="w-full h-[500px] rounded-2xl overflow-hidden border border-[#E6DFD3] shadow-md relative z-10">
      <Map
        mapLib={maplibregl}
        initialViewState={{
          longitude: 118.0,
          latitude: -2.5,
          zoom: 4.5
        }}
        minZoom={4}
        maxZoom={16}
        maxBounds={indonesiaBounds}
        mapStyle="https://demotiles.maplibre.org/style.json"
        style={{ width: '100%', height: '100%' }}
      >
        <NavigationControl position="top-right" showCompass={false} />

        {/* LOOPING MARKER */}
        {validCamps.map((camp) => (
        <Marker
          key={camp.id}
          longitude={Number(camp.position![1])}
          latitude={Number(camp.position![0])}
          anchor="bottom"
        >
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedCamp(camp);
              }}
              className="relative cursor-pointer flex items-center justify-center group focus:outline-none"
            >
              <span className="absolute w-8 h-8 rounded-full bg-black/5 scale-0 group-hover:scale-120 transition-transform duration-200" />
              
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 24 24" 
                fill={getMarkerColor(camp.category)} 
                className="w-8 h-8 filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.15)] transition-transform group-hover:scale-110 active:scale-95"
              >
                <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 4.146-8.81.023-.476.03-.943.03-1.398 0-4.982-4.077-9-9-9s-9 4.018-9 9c0 .455.007.922.03 1.398.183 3.83 2.202 6.82 4.146 8.81a19.58 19.58 0 0 0 2.683 2.282c.397.296.78.544 1.145.742zM12 13.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7z" clipRule="evenodd" />
              </svg>
            </button>
          </Marker>
        ))}

        {/* POPUP DENGAN FITUR KLIK UNTUK MENUJU KE DETAIL */}
        {selectedCamp &&
        Array.isArray(selectedCamp.position) &&
        selectedCamp.position.length === 2 && (
          <Popup
            longitude={Number(selectedCamp.position[1])}
            latitude={Number(selectedCamp.position[0])}
            anchor="bottom"
            offset={[0, -35]}
            onClose={() => setSelectedCamp(null)}
            closeButton={false}
            closeOnClick={true}
          >
            {/* 3. KARTU MINI YANG BISA DIKLIK DI BAGIAN MANA SAJA UNTUK KE CAMP DETAIL */}
            <div 
              onClick={() => navigate(`/campdetail/${selectedCamp.id}`)}
              className="p-1 w-44 bg-[#FCF9F2] text-gray-800 rounded-lg font-serif cursor-pointer group/popup hover:bg-[#FAF3E0] transition-colors"
              title="Klik untuk melihat detail"
            >
              <div className="relative rounded-md overflow-hidden mb-2 shadow-xs">
                <img src={selectedCamp.image} alt={selectedCamp.name} className="w-full h-24 object-cover group-hover/popup:scale-105 transition-transform duration-300" />
                <span className="absolute top-1.5 right-1.5 text-[9px] bg-black/60 text-white px-2 py-0.5 rounded-full backdrop-blur-xs font-sans">
                  {selectedCamp.category}
                </span>
              </div>
              
              <div className="px-0.5">
                <h4 className="font-bold text-xs text-[#33261C] m-0 line-clamp-1 mb-0.5 group-hover/popup:text-[#8F703C] transition-colors">
                  {selectedCamp.name}
                </h4>
                <p className="text-[10px] text-gray-500 m-0 truncate mb-1.5">📍 {selectedCamp.location}</p>
                <div className="flex justify-between items-center pt-1 border-t border-gray-200/60">
                  <span className="text-[9px] text-gray-400 font-sans">Mulai dari</span>
                  <p className="text-xs font-bold text-[#8F703C] m-0">
                    Rp {selectedCamp.price.toLocaleString('id-ID')}
                  </p>
                </div>
              </div>
            </div>
          </Popup>
        )}
      </Map>
    </div>
  );
};