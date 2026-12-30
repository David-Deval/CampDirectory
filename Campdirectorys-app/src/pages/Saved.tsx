import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { CampPlace } from '../data/campData';
import { fetchSavedCamps, toggleSavedCamp } from '../service/savedService';
import { CampCard } from '../components/CampCard';
import { BookingModal } from '../components/BookingModal';

export const Saved: React.FC = () => {
  const [savedCamps, setSavedCamps] = useState<CampPlace[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [needsLogin, setNeedsLogin] = useState<boolean>(false);
  const [togglingId, setTogglingId] = useState<number | null>(null);

  const [bookingCamp, setBookingCamp] = useState<CampPlace | null>(null);

  useEffect(() => {
    let active = true;

    const loadSaved = async () => {
      const token = localStorage.getItem('acc_token');
      if (!token) {
        if (active) {
          setNeedsLogin(true);
          setLoading(false);
        }
        return;
      }

      try {
        const result = await fetchSavedCamps();
        if (!active) return;
        setSavedCamps(result.camps);
        setErrorMessage(null);
        setNeedsLogin(false);
      } catch (error: unknown) {
        if (!active) return;
        const status = (error as { response?: { status?: number } })?.response?.status;
        if (status === 401) {
          setNeedsLogin(true);
        } else {
          console.error('Gagal memuat tempat camping tersimpan:', error);
          setErrorMessage('Gagal memuat daftar tempat camping tersimpan.');
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadSaved();
    return () => {
      active = false;
    };
  }, []);

  const handleToggleSave = async (campId: number) => {
    if (togglingId === campId) return;

    const prevCamps = savedCamps;
    setTogglingId(campId);
    setErrorMessage(null);

    // Optimistic remove di halaman Saved
    setSavedCamps((current) => current.filter((item) => item.id !== campId));

    try {
      const result = await toggleSavedCamp(campId);
      if (result.saved) {
        // Jika backend justru melaporkan masih tersimpan, refresh daftar
        const refreshed = await fetchSavedCamps();
        setSavedCamps(refreshed.camps);
      }
    } catch (error) {
      console.error('Gagal mengubah status tersimpan:', error);
      setSavedCamps(prevCamps);
      setErrorMessage('Gagal menghapus dari daftar tersimpan. Coba lagi.');
    } finally {
      setTogglingId(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 font-serif text-gray-800">
      <h1 className="text-3xl font-bold text-[#33261C] mb-6">Tempat Camp Tersimpan</h1>

      {loading ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-lg">Memuat tempat camping tersimpan...</p>
        </div>
      ) : needsLogin ? (
        <div className="text-center py-16 bg-[#FAF6EE] border border-[#E6DFD3] rounded-2xl px-6">
          <p className="text-lg text-[#33261C] mb-2">Kamu belum login.</p>
          <p className="text-sm text-gray-500 mb-5">
            Masuk dulu untuk melihat dan mengelola tempat camping favoritmu.
          </p>
          <Link
            to="/login"
            className="inline-block px-6 py-2.5 bg-[#FFD43B] hover:bg-[#f0c52f] text-gray-900 font-bold rounded-xl text-sm transition-all"
          >
            Login Sekarang
          </Link>
        </div>
      ) : errorMessage ? (
        <div className="text-center py-12 text-red-500">
          <p className="text-base">{errorMessage}</p>
        </div>
      ) : savedCamps.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-lg">Belum ada tempat camping yang disimpan. 🏕️</p>
          <Link
            to="/explore"
            className="inline-block mt-4 px-5 py-2 bg-[#8F703C] text-white rounded-xl text-sm font-sans hover:opacity-95"
          >
            Jelajahi Tempat Camping
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {savedCamps.map((camp) => (
            <CampCard
              key={camp.id}
              camp={camp}
              variant="horizontal"
              showBookmark={true}
              isSaved={true}
              onToggleSave={handleToggleSave}
              showBookingBtn={true}
            >
              <button
                onClick={() => setBookingCamp(camp)}
                className="w-full mt-3 py-2.5 bg-[#FFD43B] hover:bg-[#f0c52f] text-gray-900 font-bold rounded-xl shadow-xs transition-all text-sm tracking-wide cursor-pointer"
              >
                Booking Sekarang
              </button>
            </CampCard>
          ))}
        </div>
      )}

      <BookingModal
        isOpen={bookingCamp !== null}
        onClose={() => setBookingCamp(null)}
        camp={bookingCamp ?? undefined}
      />
    </div>
  );
};