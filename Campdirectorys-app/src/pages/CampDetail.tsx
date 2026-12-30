import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { CampPlace } from '../data/campData';
import { fetchCampById } from '../service/campService';
import { fetchSavedCamps, toggleSavedCamp } from '../service/savedService';
import { BookingModal } from '../components/BookingModal';
import { CampGallery } from '../components/CampGallery';
import { CampAccommodation } from '../components/CampAccommodation';
import { ReviewSection } from '../components/ReviewSection';
import type { ReviewItem } from '../components/ReviewSection';
import api from '../service/api';

export const CampDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const currentId = id ? Number(id) : NaN;

  const [camp, setCamp] = useState<CampPlace | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [activeImgIndex, setActiveImgIndex] = useState<number>(0);
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [savingBookmark, setSavingBookmark] = useState<boolean>(false);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);

  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [submittingReview, setSubmittingReview] = useState<boolean>(false);
  const [reviewError, setReviewError] = useState<string | null>(null);

  const [selectedAcc, setSelectedAcc] = useState<string>('');

  useEffect(() => {
    let active = true;

    if (!id || Number.isNaN(currentId) || currentId <= 0) {
      setErrorMessage('ID tempat camping tidak valid.');
      setLoading(false);
      return;
    }

    const loadDetail = async () => {
      setLoading(true);
      setErrorMessage(null);
      setActiveImgIndex(0);

      try {
        const detail = await fetchCampById(currentId);
        if (!active) return;

        if (!detail) {
          setCamp(null);
          setErrorMessage('Tempat camping tidak ditemukan.');
          return;
        }

        setCamp(detail);
        setReviews(detail.reviews || []);
        setSelectedAcc(detail.accommodations?.[0]?.id || '');

        const token = localStorage.getItem('acc_token');
        if (token) {
          try {
            const saved = await fetchSavedCamps();
            if (active) {
              setIsSaved(saved.savedIds.includes(detail.id));
            }
          } catch (savedErr) {
            console.warn('Gagal memuat status tersimpan:', savedErr);
          }
        }
      } catch (error) {
        if (!active) return;
        console.error('Gagal memuat detail camp:', error);
        setErrorMessage('Gagal memuat detail tempat camping.');
      } finally {
        if (active) setLoading(false);
      }
    };

    loadDetail();
    return () => {
      active = false;
    };
  }, [id, currentId]);

  const handleToggleSave = async () => {
    if (!camp || savingBookmark) return;

    const token = localStorage.getItem('acc_token');
    if (!token) {
      setSaveNotice('Login dulu untuk menyimpan tempat camping ke wishlist.');
      return;
    }

    const prevSaved = isSaved;
    setSaveNotice(null);
    setSavingBookmark(true);
    setIsSaved(!prevSaved);

    try {
      const result = await toggleSavedCamp(camp.id);
      setIsSaved(result.saved);
    } catch (error) {
      console.error('Gagal toggle saved camp:', error);
      setIsSaved(prevSaved);
      setSaveNotice('Gagal memperbarui status tersimpan. Coba lagi.');
    } finally {
      setSavingBookmark(false);
    }
  };

  const handleAddReview = async (rating: number, text: string): Promise<boolean> => {
  if (!camp || submittingReview) return false;

  const token = localStorage.getItem('acc_token');
  if (!token) {
    setReviewError('Login dulu untuk mengirim ulasan.');
    return false;
  }

  setSubmittingReview(true);
  setReviewError(null);

  try {
    const response = await api.post('/reviews', {
      camp_id: camp.id,
      rating,
      comment: text,
    });

    const created = response.data?.data ?? response.data;
    const newReview: ReviewItem = {
      id: String(created?.id ?? Date.now()),
      name: created?.user?.name ?? 'Anda (Pengunjung)',
      rating: Number(created?.rating ?? rating),
      text: created?.comment ?? text,
    };

    setReviews((prev) => [newReview, ...prev]);
      return true;
    } catch (error: unknown) {
      const apiMessage = (
        error as { response?: { data?: { message?: string } } }
      )?.response?.data?.message;
      setReviewError(apiMessage || 'Gagal mengirim ulasan. Coba lagi.');
      return false;
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-20 font-serif text-gray-500 bg-[#FCF9F2] min-h-screen">
        <p className="text-lg">Memuat detail tempat camping... 🏕️</p>
      </div>
    );
  }

  if (errorMessage || !camp) {
    return (
      <div className="text-center py-20 font-serif text-gray-500 bg-[#FCF9F2] min-h-screen">
        <p className="text-lg text-red-500">
          {errorMessage || 'Tempat camping tidak ditemukan... 🏕️'}
        </p>
        <Link to="/explore" className="text-blue-600 underline text-base mt-4 inline-block">
          Kembali ke Explore
        </Link>
      </div>
    );
  }

  const galleryImages =
    camp.gallerys && camp.gallerys.length > 0 ? camp.gallerys : [camp.image];
  const safeRating = Number(camp.rating ?? 0);
  const safePrice = Number(camp.price ?? 0);

  return (
    <div className="w-full px-6 sm:px-12 lg:px-16 py-8 font-sans text-gray-800 bg-[#FCF9F2] min-h-screen">
      {/* Tombol Back */}
      <Link
        to="/explore"
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[#8F703C] mb-6 transition-colors"
      >
        ← Kembali ke Explore
      </Link>

      {/* Header Title & Rating */}
      <div className="flex justify-between items-end mb-6">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#33261C] tracking-tight">
          {camp.name}
        </h1>
        <div className="flex items-center gap-1.5 text-amber-500 font-bold bg-white px-3 py-1.5 rounded-xl border border-[#E6DFD3] shadow-xs">
          <span className="text-lg">★</span>
          <span className="text-gray-900 text-base">{safeRating.toFixed(1)}</span>
        </div>
      </div>

      {/* Gallery Section */}
      <CampGallery
        galleryImages={galleryImages}
        activeImgIndex={activeImgIndex}
        setActiveImgIndex={setActiveImgIndex}
        campName={camp.name}
      />

      {/* Main Content & Booking Section */}
      <div className="bg-white border border-[#E6DFD3] rounded-3xl p-6 md:p-8 shadow-xs mb-8 relative">
        <button
          onClick={handleToggleSave}
          disabled={savingBookmark}
          className={`absolute top-6 right-6 transition-colors p-2 rounded-full cursor-pointer ${
            isSaved ? 'text-amber-500 bg-amber-50' : 'text-gray-400 hover:text-[#8F703C]'
          }`}
          title={isSaved ? 'Tersimpan' : 'Simpan tempat ini'}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill={isSaved ? 'currentColor' : 'none'}
            viewBox="0 0 24 24"
            strokeWidth={1.8}
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z"
            />
          </svg>
        </button>

        {saveNotice && (
          <div className="mb-4 mr-12 px-4 py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 text-xs">
            {saveNotice}
          </div>
        )}

        <p className="text-sm font-bold text-[#33261C] mb-4 pr-10">📍 {camp.location}</p>

        <h3 className="font-serif font-bold text-xl text-[#33261C] mb-2">Deskripsi</h3>
        <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6 text-justify">
          {camp.description || 'Deskripsi tempat camping belum tersedia.'}
        </p>

        <div className="mb-6 flex items-center gap-2">
          <span className="font-serif font-bold text-xl text-[#33261C] mb-2">Tags : </span>
          <span className="text-xs bg-[#8F703C] text-white px-4 py-1.5 rounded-full font-medium shadow-xs">
            {camp.category}
          </span>
        </div>

        {/* Fasilitas */}
        <div className="mb-8 space-y-4">
          <h4 className="font-serif font-bold text-xl text-[#33261C] mb-2">Fasilitas</h4>

          {camp.facilitiesBasic && camp.facilitiesBasic.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-gray-500 mb-2">Fasilitas Dasar</p>
              <div className="flex flex-wrap gap-2.5">
                {camp.facilitiesBasic.map((f) => (
                  <span
                    key={f}
                    className="text-xs bg-[#FFFBEA] text-amber-900 px-3.5 py-1.5 rounded-lg border border-amber-200/80 font-medium"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          )}

          {camp.facilitiesExtra && camp.facilitiesExtra.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-gray-500 mb-2">Fasilitas Tambahan</p>
              <div className="flex flex-wrap gap-2.5">
                {camp.facilitiesExtra.map((f) => (
                  <span
                    key={f}
                    className="text-xs bg-[#EDF7ED] text-green-900 px-3.5 py-1.5 rounded-lg border border-green-200/80 font-medium"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Akomodasi Component */}
        <CampAccommodation
          accommodations={camp.accommodations}
          selectedAcc={selectedAcc}
          setSelectedAcc={setSelectedAcc}
        />

        {/* Harga & Tombol Booking */}
        <div className="pt-6 border-t border-gray-100 space-y-4">
          <div>
            <span className="text-xs text-gray-500">Mulai dari</span>
            <p className="text-2xl font-serif font-bold text-[#8F703C]">
              Rp {safePrice.toLocaleString('id-ID')}{' '}
              <span className="text-xs text-gray-500 font-sans font-normal">/ malam</span>
            </p>
          </div>

          <button
            onClick={() => setIsBookingOpen(true)}
            className="w-full py-3.5 bg-[#FFD43B] hover:bg-[#f0c52f] text-gray-900 font-bold rounded-2xl shadow-sm transition-all text-base tracking-wide flex items-center justify-center gap-2 cursor-pointer"
          >
            Booking Sekarang
          </button>
        </div>
      </div>

      {/* Review Section Component */}
      <ReviewSection
        reviews={reviews}
        onSubmitReview={handleAddReview}
        submitting={submittingReview}
        errorMessage={reviewError}
      />

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        camp={camp}
        selectedAccId={selectedAcc}
      />
    </div>
  );
};