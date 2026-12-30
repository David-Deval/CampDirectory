import React, { useRef, useState, useEffect } from 'react';
import { HeroCarousel } from '../components/HeroCarousel';
import { CampCard } from '../components/CampCard';
import type { CampPlace } from '../data/campData';
import { fetchCamps } from '../service/campService';

export const Home: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const [isMouseDown, setIsMouseDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftState, setScrollLeftState] = useState(0);

  const [camps, setCamps] = useState<CampPlace[]>([]);
  const [loadingCamps, setLoadingCamps] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const loadCamps = async () => {
      try {
        const list = await fetchCamps();
        if (!active) return;
        setCamps(list);
        setErrorMessage(null);
      } catch (error) {
        if (!active) return;
        console.error('Gagal memuat data camping:', error);
        setErrorMessage('Gagal memuat data tempat camping.');
      } finally {
        if (active) setLoadingCamps(false);
      }
    };

    loadCamps();
    return () => {
      active = false;
    };
  }, []);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 360;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    setIsMouseDown(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeftState(scrollContainerRef.current.scrollLeft);
  };

  const handleMouseLeave = () => setIsMouseDown(false);
  const handleMouseUp = () => setIsMouseDown(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isMouseDown || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollContainerRef.current.scrollLeft = scrollLeftState - walk;
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-serif font-bold text-[#4A3B2C] mb-2">
        Halo, Petualang! Mau camping ke mana weekend ini?
      </h1>

      <HeroCarousel camps={camps} />

      <div className="mt-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-serif font-bold text-[#33261C]">
            Terpopuler Saat Ini
          </h2>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleScroll('left')}
              className="w-10 h-10 rounded-full bg-white border border-[#E6DFD3] text-[#33261C] flex items-center justify-center shadow-xs hover:bg-[#FFD43B] transition-all cursor-pointer active:scale-90"
              aria-label="Geser Kiri"
            >
              ❮
            </button>
            <button
              onClick={() => handleScroll('right')}
              className="w-10 h-10 rounded-full bg-white border border-[#E6DFD3] text-[#33261C] flex items-center justify-center shadow-xs hover:bg-[#FFD43B] transition-all cursor-pointer active:scale-90"
              aria-label="Geser Kanan"
            >
              ❯
            </button>
          </div>
        </div>

        <div
          ref={scrollContainerRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          className={`flex gap-6 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scroll-smooth w-full ${
            isMouseDown ? 'cursor-grabbing select-none' : 'cursor-grab'
          }`}
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {loadingCamps ? (
            <p className="text-sm text-gray-500 py-6">Memuat tempat camping...</p>
          ) : errorMessage ? (
            <p className="text-sm text-red-500 py-6">{errorMessage}</p>
          ) : camps.length === 0 ? (
            <p className="text-sm text-gray-500 py-6">Belum ada data tempat camping.</p>
          ) : (
            camps.map((camp) => (
              <div
                key={camp.id}
                className="w-[300px] sm:w-[320px] flex-shrink-0 snap-start flex flex-col"
              >
                <div className="h-full">
                  <CampCard camp={camp} variant="vertical" />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};