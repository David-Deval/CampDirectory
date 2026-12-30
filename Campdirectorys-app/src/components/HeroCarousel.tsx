import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import type { CampPlace } from '../data/campData';
import { fetchCamps } from '../service/campService';

interface HeroCarouselProps {
  camps?: CampPlace[];
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ camps }) => {
  const navigate = useNavigate();
  const [fetchedCamps, setFetchedCamps] = useState<CampPlace[]>([]);
  const [loading, setLoading] = useState<boolean>(camps === undefined);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const userInteractedRef = useRef(false);

  useEffect(() => {
    if (camps !== undefined) {
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);

    fetchCamps()
      .then((data) => {
        if (active) setFetchedCamps(data);
      })
      .catch((err) => {
        console.error('Gagal memuat data banner camping:', err);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [camps]);

  const slides = useMemo(() => {
    const source = camps ?? fetchedCamps;
    if (!source || source.length === 0) return [];

    return [...source]
      .sort((a, b) => {
        const diffRating = (Number(b.rating) || 0) - (Number(a.rating) || 0);
        if (diffRating !== 0) return diffRating;
        return a.id - b.id;
      })
      .slice(0, 3);
  }, [camps, fetchedCamps]);

  useEffect(() => {
    if (currentSlide >= slides.length) {
      setCurrentSlide(0);
    }
  }, [currentSlide, slides.length]);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;

    const interval = setInterval(() => {
      if (userInteractedRef.current) return;
      setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused, slides.length]);

  const handleMouseEnter = () => setIsPaused(true);
  const handleMouseLeave = () => {
    setIsPaused(false);
    userInteractedRef.current = false;
  };

  const handleTouchStart = () => {
    setIsPaused(true);
    userInteractedRef.current = true;
  };

  const handleTouchEnd = () => {
    setTimeout(() => {
      setIsPaused(false);
      userInteractedRef.current = false;
    }, 3000);
  };

  if (loading && slides.length === 0) {
    return (
      <div className="w-full h-[400px] md:h-[450px] my-8 rounded-3xl bg-[#FAF6EE] border border-[#E6DFD3] animate-pulse flex items-center justify-center text-sm text-gray-400 font-serif">
        Memuat rekomendasi tempat camping...
      </div>
    );
  }

  if (slides.length === 0) {
    return null;
  }

  const activeSlide = slides[currentSlide] ?? slides[0];

  return (
    <div
      className="w-full flex flex-col items-center my-8"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <h2 className="text-xl font-bold text-[#4A3B2C] mb-6 text-center tracking-wide">
        Rekomendasi Tempat Camping
      </h2>

      <div
        onClick={() => navigate(`/campdetail/${activeSlide.id}`)}
        className="w-full relative h-[400px] md:h-[450px] rounded-3xl overflow-hidden shadow-md group cursor-pointer"
      >
        <img
          src={activeSlide.image}
          alt={activeSlide.name}
          className="w-full h-full object-cover transition-all duration-500 ease-in-out group-hover:scale-[1.02]"
        />

        <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-end pb-12 px-6 text-center">
          <h3 className="text-white text-xl md:text-3xl font-serif font-bold tracking-wide drop-shadow-md">
            {activeSlide.name}
          </h3>
          <p className="text-white/90 text-sm md:text-base mt-1 drop-shadow-sm">
            {activeSlide.location} • ⭐ {Number(activeSlide.rating || 0).toFixed(1)}
          </p>
        </div>
      </div>

      <div className="flex gap-2 mt-4">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => {
              setCurrentSlide(index);
              userInteractedRef.current = true;
              setTimeout(() => {
                userInteractedRef.current = false;
              }, 3000);
            }}
            className={`h-3 rounded-full transition-all duration-300 cursor-pointer ${
              currentSlide === index ? 'bg-[#8F703C] w-6' : 'bg-gray-300 w-3'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};