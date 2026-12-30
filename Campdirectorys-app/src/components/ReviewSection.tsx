import React, { useState } from 'react';

export interface ReviewItem {
  id: string;
  name: string;
  rating: number;
  text: string;
  date?: string;
}

interface ReviewSectionProps {
  reviews: ReviewItem[];
  onSubmitReview: (rating: number, comment: string) => Promise<boolean> | void;
  submitting?: boolean;
  errorMessage?: string | null;
}

export const ReviewSection: React.FC<ReviewSectionProps> = ({
  reviews,
  onSubmitReview,
  submitting = false,
  errorMessage = null,
}) => {
  const [userRating, setUserRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [comment, setComment] = useState<string>('');
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);

    if (userRating === 0) {
      setLocalError('Silakan pilih rating bintang terlebih dahulu.');
      return;
    }
    if (!comment.trim()) {
      setLocalError('Silakan tulis ulasan/kesan Anda.');
      return;
    }

    const ok = await onSubmitReview(userRating, comment.trim());
    if (ok !== false) {
      setComment('');
      setUserRating(0);
      setHoverRating(0);
    }
  };

  const activeError = errorMessage || localError;

  return (
    <div className="bg-white border border-[#E6DFD3] rounded-3xl p-6 md:p-8 shadow-xs">
      <h3 className="font-serif font-bold text-xl text-[#33261C] mb-6">Ulasan Pengguna</h3>

      <form onSubmit={handleSubmit} className="mb-8 space-y-4">
        <p className="text-sm font-semibold text-gray-700">Berikan Ulasan Anda</p>

        {activeError && (
          <div className="px-4 py-2.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs">
            {activeError}
          </div>
        )}

        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500 font-medium mr-1">Rating :</span>
          <div className="flex gap-1.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                disabled={submitting}
                onClick={() => setUserRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                className="focus:outline-none transition-transform hover:scale-125 cursor-pointer disabled:opacity-50"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill={(hoverRating || userRating) >= star ? '#F59E0B' : 'none'}
                  stroke={(hoverRating || userRating) >= star ? '#F59E0B' : '#CBD5E1'}
                  strokeWidth={1.5}
                  className="w-7 h-7 transition-colors"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385c.116.486-.421.876-.84.618l-4.661-2.86a.563.563 0 00-.586 0l-4.661 2.86c-.419.258-.956-.132-.84-.618l1.285-5.385a.563.563 0 00-.182-.557l-4.204-3.602c-.38-.325-.178-.948.32-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
                  />
                </svg>
              </button>
            ))}
          </div>
          {userRating > 0 && (
            <span className="text-xs font-bold text-amber-600 ml-2">{userRating} / 5</span>
          )}
        </div>

        <div className="relative">
          <textarea
            rows={4}
            disabled={submitting}
            placeholder="Kesan anda pada tempat ini"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full bg-white border-2 border-dashed border-gray-300 rounded-2xl p-4 text-sm outline-none focus:border-[#8F703C] focus:ring-1 focus:ring-[#8F703C] transition-all resize-none shadow-xs placeholder:text-gray-400 disabled:bg-gray-50"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-2.5 bg-[#8F703C] hover:bg-[#785d30] disabled:opacity-60 text-white font-medium text-xs rounded-xl shadow-xs transition-colors flex items-center gap-2 cursor-pointer"
          >
            <span>{submitting ? 'Mengirim...' : 'Kirim Ulasan'}</span>
            <span>➔</span>
          </button>
        </div>
      </form>

      <div className="space-y-3">
        <p className="text-xs font-semibold text-gray-400">
          Ulasan Pengguna ({reviews.length})
        </p>

        {reviews.map((rev) => (
          <div key={rev.id} className="bg-[#FAF6EE] p-4 rounded-2xl border border-[#E6DFD3]/60 transition-all">
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-bold text-gray-800">{rev.name}</span>
              <span className="text-xs text-amber-500 font-bold">★ {rev.rating}</span>
            </div>
            <p className="text-xs text-gray-600">{rev.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};