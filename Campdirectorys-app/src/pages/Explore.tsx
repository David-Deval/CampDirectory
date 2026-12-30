import React, { useEffect, useState } from 'react';
import type { CampPlace } from '../data/campData';
import { fetchCamps } from '../service/campService';
import { fetchSavedCamps, toggleSavedCamp } from '../service/savedService';
import { CampCard } from '../components/CampCard';
import { FilterModal } from '../components/FilterModal';
import { CustomMap } from '../components/CustomMap';

export const Explore: React.FC = () => {
  const [camps, setCamps] = useState<CampPlace[]>([]);
  const [loadingCamps, setLoadingCamps] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [savingId, setSavingId] = useState<number | null>(null);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);

  const [viewMode, setViewMode] = useState<'map' | 'list'>('list');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedFacilities, setSelectedFacilities] = useState<string[]>([]);
  const [selectedAccommodation, setSelectedAccommodation] = useState<string>('');

  const [budgetFilter, setBudgetFilter] = useState<{ min: number; max: number }>({
    min: 0,
    max: 1000000,
  });

  const categories = ['All', 'Gunung', 'Hutan', 'Pantai'];

  useEffect(() => {
    let active = true;

    const loadData = async () => {
      try {
        const list = await fetchCamps();
        if (!active) return;
        setCamps(list);
        setErrorMessage(null);

        const token = localStorage.getItem('acc_token');
        if (token) {
          try {
            const saved = await fetchSavedCamps();
            if (active) setSavedIds(saved.savedIds);
          } catch (savedErr) {
            console.warn('Gagal memuat saved camps:', savedErr);
          }
        }
      } catch (error) {
        if (!active) return;
        console.error('Gagal memuat data explore:', error);
        setErrorMessage('Gagal memuat daftar tempat camping.');
      } finally {
        if (active) setLoadingCamps(false);
      }
    };

    loadData();
    return () => {
      active = false;
    };
  }, []);

  const handleToggleSave = async (campId: number) => {
    if (savingId === campId) return;

    const token = localStorage.getItem('acc_token');
    if (!token) {
      setSaveNotice('Login dulu untuk menyimpan tempat camping ke wishlist.');
      return;
    }

    const prevIds = savedIds;
    const exists = prevIds.includes(campId);
    const optimisticIds = exists
      ? prevIds.filter((id) => id !== campId)
      : [...prevIds, campId];

    setSaveNotice(null);
    setSavingId(campId);
    setSavedIds(optimisticIds);

    try {
      const result = await toggleSavedCamp(campId);
      setSavedIds((current) => {
        const withoutCamp = current.filter((id) => id !== campId);
        return result.saved ? [...withoutCamp, campId] : withoutCamp;
      });
    } catch (error) {
      console.error('Gagal toggle saved camp:', error);
      setSavedIds(prevIds);
      setSaveNotice('Gagal memperbarui status tersimpan. Coba lagi.');
    } finally {
      setSavingId(null);
    }
  };

  const filteredCamps = camps.filter((camp) => {
    const matchCategory = activeCategory === 'All' || camp.category === activeCategory;
    const price = Number(camp.price ?? 0);
    const matchBudget = price >= budgetFilter.min && price <= budgetFilter.max;

    const query = searchQuery.trim().toLowerCase();
    const matchSearch =
      !query ||
      camp.name.toLowerCase().includes(query) ||
      camp.location.toLowerCase().includes(query);

    const campFacilities = [...(camp.facilitiesBasic || []), ...(camp.facilitiesExtra || [])];
    const matchFacilities =
      selectedFacilities.length === 0 ||
      selectedFacilities.every((fac) => campFacilities.includes(fac));

    const matchAccommodation =
      !selectedAccommodation ||
      camp.accommodations?.some(
        (acc) =>
          acc.name.toLowerCase() === selectedAccommodation.split(' (')[0].toLowerCase()
      );

    return (
      matchCategory &&
      matchBudget &&
      matchSearch &&
      matchFacilities &&
      matchAccommodation
    );
  });

  const handleApplyFilters = (
    min: number,
    max: number,
    facilities: string[],
    accommodation: string
  ) => {
    setBudgetFilter({ min, max });
    setSelectedFacilities(facilities);
    setSelectedAccommodation(accommodation);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-6">
      <div className="flex gap-2 max-w-3xl mx-auto mb-6">
        <div className="relative flex-1">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari tempat camping yang sesuai dengan dirimu :)"
            className="w-full bg-[#FAF6EE] border border-gray-300 rounded-full py-2 px-5 text-sm outline-none focus:border-[#8F703C] shadow-inner text-center font-serif"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs font-sans"
            >
              ✕
            </button>
          )}
        </div>

        <button
          onClick={() => setIsFilterOpen(true)}
          className="bg-[#FAF6EE] border border-gray-300 p-2 rounded-xl hover:bg-[#F2ECE0] text-[#8F703C] flex items-center justify-center transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z" />
          </svg>
        </button>
      </div>

      <div className="flex gap-2 justify-center flex-wrap mb-10 font-serif">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-1.5 rounded-full text-sm font-medium transition-all ${
              activeCategory === cat
                ? 'bg-[#8F703C] text-white shadow-sm'
                : 'bg-[#FAF6EE] border border-gray-200 text-gray-400 hover:text-gray-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {saveNotice && (
        <div className="text-center text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-xl py-2 px-4 mb-4">
          {saveNotice}
        </div>
      )}

      {(budgetFilter.min > 0 || budgetFilter.max < 1000000) && (
        <div className="text-center text-xs text-gray-500 font-serif mb-4">
          Menampilkan harga:{' '}
          <span className="text-[#8F703C] font-bold">
            Rp {budgetFilter.min.toLocaleString('id-ID')} - Rp {budgetFilter.max.toLocaleString('id-ID')}
          </span>
          <button
            onClick={() => setBudgetFilter({ min: 0, max: 1000000 })}
            className="ml-2 text-red-500 hover:underline text-[11px]"
          >
            Clear Filter Budget
          </button>
        </div>
      )}

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-serif font-bold text-[#33261C]">
          {viewMode === 'map' ? 'Map View' : 'List View'}
        </h2>
        <div className="flex bg-gray-100 p-1 rounded-xl border border-gray-200 shadow-sm">
          <button onClick={() => setViewMode('map')} className={`px-3 py-1.5 rounded-lg text-sm transition-all ${viewMode === 'map' ? 'bg-[#FFD43B] text-gray-900 shadow-sm' : 'text-gray-400'}`}>🗺️ Map</button>
          <button onClick={() => setViewMode('list')} className={`px-3 py-1.5 rounded-lg text-sm transition-all ${viewMode === 'list' ? 'bg-[#FFD43B] text-gray-900 shadow-sm' : 'text-gray-400'}`}>⣿ List</button>
        </div>
      </div>

      {loadingCamps ? (
        <div className="text-center py-12 text-gray-400 font-serif">
          Memuat tempat camping...
        </div>
      ) : errorMessage ? (
        <div className="text-center py-12 text-red-500 font-serif">
          {errorMessage}
        </div>
      ) : viewMode === 'map' ? (
        <CustomMap camps={filteredCamps} />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredCamps.length === 0 ? (
            <div className="col-span-full text-center py-12 text-gray-400 font-serif">
              Opps! Tidak ada tempat camping yang cocok dengan kata kunci atau filter dirimu. 🏕️
            </div>
          ) : (
            filteredCamps.map((camp) => (
              <CampCard
                key={camp.id}
                camp={camp}
                variant="horizontal"
                showBookmark={true}
                isSaved={savedIds.includes(camp.id)}
                onToggleSave={handleToggleSave}
              />
            ))
          )}
        </div>
      )}

      <FilterModal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onApplyFilters={handleApplyFilters}
      />
    </div>
  );
};