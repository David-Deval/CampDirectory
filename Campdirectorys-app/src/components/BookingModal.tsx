import React, { useEffect, useState } from 'react';
import type { CampPlace } from '../data/campData';
import { createBooking } from '../service/bookingService';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  camp?:
    | CampPlace
    | {
        id?: number;
        name: string;
        location: string;
        price: number;
        accommodations?: { id: string; name: string; note?: string }[];
      };
  selectedAccId?: string;
  campName?: string;
  campLocation?: string;
  price?: number;
  onBooked?: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  camp,
  selectedAccId,
  campName,
  campLocation,
  price,
  onBooked,
}) => {
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState<string>(today);
  const [checkOut, setCheckOut] = useState<string>(tomorrow);
  const [guestCount, setGuestCount] = useState<number>(1);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [bookingCode, setBookingCode] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen) {
      setErrorMessage(null);
      setIsSuccess(false);
      setBookingCode(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const finalName = camp?.name || campName || 'Tempat Camping';
  const finalLocation = camp?.location || campLocation || 'Indonesia';
  const finalPrice = Number(camp?.price ?? price ?? 100000);
  const campId = camp && 'id' in camp ? camp.id : undefined;

  const startDate = new Date(checkIn);
  const endDate = new Date(checkOut);
  const diffTime = endDate.getTime() - startDate.getTime();
  const nightCount = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

  const currentAcc =
    camp && 'accommodations' in camp
      ? camp.accommodations?.find((acc) => acc.id === selectedAccId)
      : null;

  const totalCost = finalPrice * nightCount;

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (new Date(checkOut) <= new Date(checkIn)) {
      setErrorMessage('Tanggal Check-out harus setelah tanggal Check-in!');
      return;
    }

    const token = localStorage.getItem('acc_token');
    if (!token) {
      setErrorMessage('Login dulu untuk membuat reservasi.');
      return;
    }

    if (!campId) {
      setErrorMessage('Data camp tidak valid (camp_id kosong).');
      return;
    }

    setSubmitting(true);
    try {
      const result = await createBooking({
        camp_id: campId,
        accommodation_id: selectedAccId || undefined,
        check_in: checkIn,
        check_out: checkOut,
        guest_count: guestCount,
        total_price: totalCost,
      });

      setBookingCode(result.bookingCode);
      setIsSuccess(true);
      onBooked?.();
    } catch (error: unknown) {
      const responseData = (
        error as {
          response?: {
            data?: {
              message?: string;
              errors?: Record<string, string[]>;
            };
          };
        }
      )?.response?.data;

      const fieldErrors = responseData?.errors
        ? Object.values(responseData.errors).flat().join(' ')
        : '';

      setErrorMessage(
        fieldErrors || responseData?.message || 'Gagal menyimpan booking. Coba lagi.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCloseModal = () => {
    setIsSuccess(false);
    setErrorMessage(null);
    setBookingCode(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-xs"
        onClick={handleCloseModal}
      />

      <div className="relative bg-[#FCF9F2] w-full max-w-lg rounded-3xl p-6 md:p-8 shadow-2xl border border-[#E6DFD3] text-gray-800 z-10 font-sans">
        <button
          onClick={handleCloseModal}
          className="absolute top-6 right-6 w-8 h-8 rounded-full bg-gray-200/80 hover:bg-gray-300 flex items-center justify-center text-gray-600 transition-colors text-sm font-bold z-20 cursor-pointer"
        >
          ✕
        </button>

        {!isSuccess ? (
          <>
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-[#E6DFD3]">
              <div>
                <h3 className="font-serif font-bold text-2xl text-[#33261C]">
                  Pilih Tanggal & Tamu
                </h3>
                <p className="text-xs text-gray-500">{finalName}</p>
              </div>
            </div>

            {errorMessage && (
              <div className="mb-4 px-4 py-2.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleConfirmBooking} className="space-y-5">
              {currentAcc && (
                <div className="bg-[#FAF6EE] p-3 rounded-xl border border-[#E6DFD3] text-xs font-serif">
                  <span className="text-gray-500">Akomodasi Terpilih: </span>
                  <span className="font-bold text-[#8F703C]">{currentAcc.name}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#33261C] mb-1.5">
                    📅 Tanggal Check-in
                  </label>
                  <input
                    type="date"
                    min={today}
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-xl p-3 text-xs outline-none focus:border-[#8F703C] shadow-xs cursor-pointer"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#33261C] mb-1.5">
                    📅 Tanggal Check-out
                  </label>
                  <input
                    type="date"
                    min={checkIn || today}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-xl p-3 text-xs outline-none focus:border-[#8F703C] shadow-xs cursor-pointer"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#33261C] mb-1.5">
                  👥 Jumlah Tamu / Orang
                </label>
                <div className="flex items-center gap-3 bg-white border border-gray-300 rounded-xl p-2 max-w-[160px]">
                  <button
                    type="button"
                    onClick={() => setGuestCount(Math.max(1, guestCount - 1))}
                    className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 font-bold text-gray-700 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    -
                  </button>
                  <span className="flex-1 text-center font-bold text-sm">{guestCount}</span>
                  <button
                    type="button"
                    onClick={() => setGuestCount(guestCount + 1)}
                    className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 font-bold text-gray-700 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="bg-[#FFFBEA] border border-amber-200 p-4 rounded-2xl space-y-2 text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>
                    Rp {finalPrice.toLocaleString('id-ID')} x {nightCount} Malam
                  </span>
                  <span>Rp {totalCost.toLocaleString('id-ID')}</span>
                </div>
                <hr className="border-amber-200/60" />
                <div className="flex justify-between font-bold text-sm text-[#33261C]">
                  <span>Total Biaya</span>
                  <span className="text-[#8F703C]">
                    Rp {totalCost.toLocaleString('id-ID')}
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 bg-[#FFD43B] hover:bg-[#f0c52f] disabled:opacity-60 text-gray-900 font-bold rounded-2xl shadow-sm transition-all text-sm tracking-wide cursor-pointer"
                >
                  {submitting ? 'Memproses Booking...' : 'Konfirmasi & Lanjut Pembayaran ➔'}
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="text-center space-y-5 py-2">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto text-3xl shadow-xs">
              ✓
            </div>

            <div>
              <h3 className="font-serif font-bold text-2xl text-[#33261C]">
                Pemesanan Berhasil!
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                Terima kasih, reservasi tempat camping kamu telah dicatat.
              </p>
            </div>

            <div className="bg-white border-2 border-dashed border-[#E6DFD3] p-5 rounded-2xl text-left space-y-3 text-xs shadow-xs">
              <div className="flex justify-between pb-2 border-b border-gray-100">
                <span className="text-gray-400 font-medium">Kode Booking</span>
                <span className="font-mono font-bold text-[#8F703C] text-sm">
                  {bookingCode}
                </span>
              </div>

              <div>
                <span className="text-gray-400 block mb-0.5">Destinasi Camping</span>
                <p className="font-bold text-sm text-[#33261C]">{finalName}</p>
                <p className="text-[11px] text-gray-500">📍 {finalLocation}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-100">
                <div>
                  <span className="text-gray-400 block mb-0.5">Check-in</span>
                  <p className="font-semibold text-gray-800">{checkIn}</p>
                </div>
                <div>
                  <span className="text-gray-400 block mb-0.5">Check-out</span>
                  <p className="font-semibold text-gray-800">
                    {checkOut} ({nightCount} Malam)
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-gray-100 flex justify-between items-center">
                <span className="text-gray-400 font-medium">Tamu</span>
                <span className="font-semibold text-gray-800">{guestCount} Orang</span>
              </div>

              <div className="pt-2 border-t border-gray-200 flex justify-between items-center">
                <span className="font-bold text-sm text-[#33261C]">Total Bayar</span>
                <span className="font-serif font-bold text-base text-[#8F703C]">
                  Rp {totalCost.toLocaleString('id-ID')}
                </span>
              </div>
            </div>

            <button
              onClick={handleCloseModal}
              className="w-full py-3.5 bg-[#8F703C] hover:bg-[#785d30] text-white font-bold rounded-2xl shadow-xs transition-all text-sm tracking-wide cursor-pointer"
            >
              Tutup Ringkasan
            </button>
          </div>
        )}
      </div>
    </div>
  );
};