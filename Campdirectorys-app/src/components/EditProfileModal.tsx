import React, { useState, useEffect } from 'react';
import api from '../service/api';

export interface UserProfileData {
  username: string;
  email: string;
  name: string;
  phone: string;
  badge: string;
}

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUserData: UserProfileData;
  onSave: (newData: UserProfileData) => void;
}

const BADGE_OPTIONS = [
  '🏕️ Pro Camper',
  '🌲 Forest Explorer',
  '🔥 Campfire Master',
  '🎒 Solo Traveler',
  '⛰️ Mountain Climber',
];

export const EditProfileModal: React.FC<EditProfileModalProps> = ({
  isOpen,
  onClose,
  currentUserData,
  onSave,
}) => {
  const [formData, setFormData] = useState<UserProfileData>(currentUserData);
  const [saving, setSaving] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    setFormData(currentUserData);
    setErrorMessage(null);
  }, [currentUserData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMessage(null);

    try {
      // Sesuaikan endpoint/method dengan controller Laravel kamu (misal PUT /profile atau PATCH /user)
      const response = await api.put('/profile', formData);
      const updatedUser = response.data?.data ?? response.data ?? formData;

      const merged: UserProfileData = {
        username: updatedUser.username ?? formData.username,
        email: updatedUser.email ?? formData.email,
        name: updatedUser.name ?? formData.name,
        phone: updatedUser.phone ?? formData.phone,
        badge: updatedUser.badge ?? formData.badge,
      };

      onSave(merged);
      onClose();
    } catch (err: unknown) {
      const apiMsg = (err as { response?: { data?: { message?: string } } })
        ?.response?.data?.message;
      setErrorMessage(apiMsg || 'Gagal menyimpan perubahan profil. Coba lagi.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-[#FAF6EE] border border-[#E6DFD3] rounded-3xl p-6 max-w-md w-full shadow-xl">
        <div className="flex justify-between items-center mb-4 border-b border-gray-200 pb-2">
          <h3 className="font-serif font-bold text-xl text-[#33261C]">Edit Profile & Badge</h3>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="text-gray-400 hover:text-gray-600 font-bold text-lg cursor-pointer"
          >
            ✕
          </button>
        </div>

        {errorMessage && (
          <div className="mb-4 px-3.5 py-2.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Pilih Badge / Status Camper
            </label>
            <select
              value={formData.badge}
              onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
              className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-[#8F703C] cursor-pointer"
            >
              {BADGE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Nama</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-[#8F703C]"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Username</label>
            <input
              type="text"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-[#8F703C]"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-[#8F703C]"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">No. Telephone</label>
            <input
              type="text"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-[#8F703C]"
              required
            />
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-gray-200/60">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="px-4 py-2 bg-gray-200 text-gray-700 text-xs font-bold rounded-xl hover:bg-gray-300 transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 bg-[#FFD43B] hover:bg-[#f0c52f] disabled:opacity-60 text-gray-900 text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};