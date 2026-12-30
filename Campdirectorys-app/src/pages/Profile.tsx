import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../service/api';
import { EditProfileModal } from '../components/EditProfileModal';
import type { UserProfileData } from '../components/EditProfileModal';
import { ProfileStats } from '../components/ProfileStats';
import {
  ProfileActivityTabs,
  type ProfileBookingItem,
  type ProfileReviewItem,
} from '../components/ProfileActivityTabs';
import { ProfileCard } from '../components/ProfileCard';
import { BookingModal } from '../components/BookingModal';

const DEFAULT_USER: UserProfileData = {
  username: '',
  email: '',
  name: 'Camper',
  phone: '',
  badge: '🏕️ Pro Camper',
};

const readStoredUser = (): UserProfileData => {
  try {
    const raw = localStorage.getItem('user');
    if (!raw) return DEFAULT_USER;
    const parsed = JSON.parse(raw);
    return {
      username: parsed.username ?? '',
      email: parsed.email ?? '',
      name: parsed.name ?? 'Camper',
      phone: parsed.phone ?? '',
      badge: parsed.badge ?? '🏕️ Pro Camper',
    };
  } catch {
    return DEFAULT_USER;
  }
};

export const Profile: React.FC = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [selectedCamp, setSelectedCamp] = useState<string>('');

  const [userData, setUserData] = useState<UserProfileData>(() => readStoredUser());
  const [bookings, setBookings] = useState<ProfileBookingItem[]>([]);
  const [reviews, setReviews] = useState<ProfileReviewItem[]>([]);
  const [loadingActivity, setLoadingActivity] = useState<boolean>(false);

  useEffect(() => {
    const token = localStorage.getItem('acc_token');
    if (!token) return;

    let active = true;

    const loadProfileAndActivity = async () => {
      setLoadingActivity(true);
      try {
        const [userRes, bookingsRes, reviewsRes] = await Promise.allSettled([
          api.get('/user'),
          api.get('/bookings'),
          api.get('/my-reviews'),
        ]);

        if (!active) return;

        if (userRes.status === 'fulfilled') {
          const apiUser = userRes.value.data?.data ?? userRes.value.data;
          if (apiUser) {
            const normalized: UserProfileData = {
              username: apiUser.username ?? '',
              email: apiUser.email ?? '',
              name: apiUser.name ?? 'Camper',
              phone: apiUser.phone ?? '',
              badge: apiUser.badge ?? '🏕️ Pro Camper',
            };
            setUserData(normalized);
            localStorage.setItem('user', JSON.stringify(apiUser));
          }
        }

        if (bookingsRes.status === 'fulfilled') {
          const rawBookings =
            bookingsRes.value.data?.data ?? bookingsRes.value.data ?? [];
          const list = Array.isArray(rawBookings) ? rawBookings : [];
          setBookings(
            list.map((b: any, idx: number) => ({
              id: b.id ?? idx,
              campName: b.camp?.name ?? b.camp_name ?? 'Camp',
              location: b.camp?.location ?? b.location ?? '-',
              visitDate: b.check_in ?? b.visit_date ?? b.created_at ?? '-',
            }))
          );
        }

        if (reviewsRes.status === 'fulfilled') {
          const rawReviews =
            reviewsRes.value.data?.data ?? reviewsRes.value.data ?? [];
          const list = Array.isArray(rawReviews) ? rawReviews : [];
          setReviews(
            list.map((r: any, idx: number) => ({
              id: r.id ?? idx,
              campName: r.camp?.name ?? r.camp_name ?? 'Camp',
              comment: r.comment ?? r.review ?? '',
              rating: r.rating ?? 0,
            }))
          );
        } else {
          setReviews([]);
        }
      } finally {
        if (active) setLoadingActivity(false);
      }
    };

    loadProfileAndActivity();

    return () => {
      active = false;
    };
  }, []);

  const handleSaveProfile = (newData: UserProfileData) => {
    setUserData(newData);
    try {
      const prev = JSON.parse(localStorage.getItem('user') || '{}');
      localStorage.setItem('user', JSON.stringify({ ...prev, ...newData }));
    } catch {
      localStorage.setItem('user', JSON.stringify(newData));
    }
  };

  const handleOpenBooking = (campName: string) => {
    setSelectedCamp(campName);
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FCF9F2] pb-12">
      <div className="w-full bg-[#EED8A2]/70 border-b border-[#E6DFD3] pt-6 pb-20 px-6">
        <ProfileStats
          visitedCount={bookings.length}
          reviewCount={reviews.length}
        />
      </div>

      <div className="max-w-5xl mx-auto px-6 -mt-16 relative z-10">
        <ProfileCard
          userData={userData}
          onEditClick={() => setIsEditing(true)}
        />

        <div className="flex justify-center mt-6">
          <button
            type="button"
            onClick={() => {
              localStorage.removeItem('acc_token');
              localStorage.removeItem('user');
              navigate('/');
            }}
            className="flex items-center gap-2 px-5 py-2 text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 rounded-xl text-xs font-semibold transition-all shadow-xs cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75" />
            </svg>
            Logout
          </button>
        </div>

        <ProfileActivityTabs
          bookings={bookings}
          reviews={reviews}
          loading={loadingActivity}
          onRebook={handleOpenBooking}
        />
      </div>

      <EditProfileModal
        isOpen={isEditing}
        onClose={() => setIsEditing(false)}
        currentUserData={userData}
        onSave={handleSaveProfile}
      />

      {isBookingOpen && (
        <BookingModal
          isOpen={isBookingOpen}
          onClose={() => setIsBookingOpen(false)}
          campName={selectedCamp}
        />
      )}
    </div>
  );
};