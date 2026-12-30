import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../service/api';

type AuthStep = 'welcome' | 'login' | 'register' | 'forgot' | 'reset';

interface AuthPageProps {
  onLoginSuccess?: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onLoginSuccess }) => {
  const [step, setStep] = useState<AuthStep>('welcome');
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: '',
    email: '',
    username: '',
    password: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [popup, setPopup] = useState<{
    isOpen: boolean;
    type: 'success' | 'error';
    title: string;
    message: string;
    onCloseAction?: () => void;
  }>({
    isOpen: false,
    type: 'success',
    title: '',
    message: '',
  });

  const handleInputChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleClosePopup = () => {
    const action = popup.onCloseAction;
    setPopup((prev) => ({ ...prev, isOpen: false }));
    if (action) action();
  };

  // --- AUTO CLOSE SELAMA 5 DETIK HANYA UNTUK TIPE SUCCESS ---
  useEffect(() => {
    if (popup.isOpen && popup.type === 'success') {
      const timer = setTimeout(() => {
        handleClosePopup();
      }, 2000); 

      return () => clearTimeout(timer); // Membersihkan timer saat komponen unmount/berubah
    }
  }, [popup.isOpen, popup.type]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      switch (step) {
        case 'welcome':
          setStep('login');
          break;

        case 'login': {
          const response = await api.post('/login', {
            login: form.username, 
            password: form.password,
          });

          if (response.data.success) {
            localStorage.setItem('acc_token', response.data.data.acc_token);
            localStorage.setItem('user', JSON.stringify(response.data.data.user));

            setPopup({
              isOpen: true,
              type: 'success',
              title: 'Login Berhasil!',
              message: `Selamat datang kembali, ${response.data.data.user.name || 'Camper'}!`,
              onCloseAction: () => {
                if (onLoginSuccess) {
                  onLoginSuccess();
                } else {
                  navigate('/home');
                }
              },
            });
          }
          break;
        }

        case 'register': {
          const response = await api.post('/register', {
            name: form.name,
            email: form.email,
            username: form.username,
            password: form.password,
          });

          if (response.data.success) {
            setPopup({
              isOpen: true,
              type: 'success',
              title: 'Registrasi Berhasil!',
              message: 'Akun baru Anda berhasil dibuat. Silakan login.',
              onCloseAction: () => setStep('login'),
            });
          }
          break;
        }

        case 'forgot':{
          setPopup({
            isOpen: true,
            type: 'success',
            title: 'Verifikasi Berhasil',
            message: 'Silakan atur ulang password Anda.',
            onCloseAction: () => setStep('reset'),
          });
          break;
        }
        
        case 'reset': {
          if (form.newPassword !== form.confirmPassword) {
            setPopup({
              isOpen: true,
              type: 'error',
              title: 'Gagal Memperbarui',
              message: 'Konfirmasi password tidak cocok dengan password baru!',
            });
            setLoading(false);
            return;
          }

          const response = await api.post('/reset-password-direct', {
            username: form.username,
            name: form.name,
            email: form.email,
            password: form.newPassword,
          });

          if (response.data.success) {
            setPopup({
              isOpen: true,
              type: 'success',
              title: 'Password Diperbarui!',
              message: 'Password berhasil diubah. Silakan login kembali.',
              onCloseAction: () => setStep('login'),
            });
          }
          break;
        }
      }
    } catch (err: any) {
      let errorMessage = 'Terjadi kesalahan pada server.';
      if (err.response && err.response.data) {
        if (err.response.data.message) {
          errorMessage = err.response.data.message;
        } else if (err.response.data.errors) {
          const errors = Object.values(err.response.data.errors).flat();
          errorMessage = errors[0] as string;
        }
      }

      setPopup({
        isOpen: true,
        type: 'error',
        title: 'Gagal',
        message: errorMessage,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FCF9F2] flex items-center justify-center p-4 font-sans relative">
      
      {/* Container Utama dengan efek transisi & animasi muncul */}
      <div className="bg-white rounded-3xl p-8 md:p-10 max-w-lg w-full shadow-lg border border-[#E6DFD3] text-center relative overflow-hidden transition-all duration-500 ease-out transform animate-fadeIn">
        
        {/* LOGO DARI FOLDER PUBLIC */}
        <div className="flex flex-col items-center justify-center mb-6">
          <div className="flex items-center gap-3">
            <img 
              src="/Logo.png" 
              alt="CampDirectory Logo" 
              className="h-16 md:h-20 w-auto object-contain transition-transform duration-300 hover:scale-105" 
            />
          </div>
        </div>

        {/* KONTROL AREA DENGAN WRAPPER TRANSISI */}
        <div key={step} className="transition-all duration-500 ease-out transform animate-fadeSlideIn">

          {/* ================= 1. SCREEN WELCOME ================= */}
          {step === 'welcome' && (
            <div className="py-6 space-y-8">
              <p className="font-serif font-bold text-lg text-gray-800 leading-relaxed px-4">
                Aplikasi untuk pencarian camping yang sesuai dengan selera anda !
              </p>

              <button
                onClick={() => setStep('login')}
                className="w-full max-w-xs py-3.5 bg-[#FFD43B] hover:bg-[#f0c52f] text-gray-900 font-serif font-bold text-lg rounded-full shadow-md transition-all duration-200 cursor-pointer active:scale-95 hover:shadow-lg mx-auto block"
              >
                Lanjut
              </button>
            </div>
          )}

          {/* ================= 2. SCREEN LOGIN ================= */}
          {step === 'login' && (
            <div>
              <h2 className="font-serif font-bold text-2xl text-[#1F1712] mb-6">Login Akun</h2>

              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-1">Username :</label>
                  <input
                    type="text"
                    required
                    placeholder="Masukan username anda....."
                    value={form.username}
                    onChange={(e) => handleInputChange('username', e.target.value)}
                    className="w-full bg-[#FAF6EE] border border-gray-400 rounded-2xl py-2.5 px-4 text-xs text-gray-700 outline-none focus:border-[#8F703C] focus:ring-2 focus:ring-[#8F703C]/20 transition-all italic"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-1">Password :</label>
                  <input
                    type="password"
                    required
                    placeholder="Masukan password anda....."
                    value={form.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className="w-full bg-[#FAF6EE] border border-gray-400 rounded-2xl py-2.5 px-4 text-xs text-gray-700 outline-none focus:border-[#8F703C] focus:ring-2 focus:ring-[#8F703C]/20 transition-all italic"
                  />
                  <div className="text-left mt-1.5">
                    <button
                      type="button"
                      onClick={() => setStep('forgot')}
                      className="text-[11px] font-medium text-gray-700 hover:underline cursor-pointer transition-colors"
                    >
                      Lupa Password ? <span className="text-blue-600 font-semibold">Klik Disini !</span>
                    </button>
                  </div>
                </div>

                <div className="pt-4 text-center">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-48 py-2.5 bg-[#FFD43B] hover:bg-[#f0c52f] disabled:opacity-60 text-gray-900 font-serif font-bold text-base rounded-full shadow-md transition-all duration-200 cursor-pointer active:scale-95 hover:shadow-lg mx-auto block"
                  >
                    {loading ? 'Memproses...' : 'Login'}
                  </button>
                </div>
              </form>

              <p className="text-xs font-serif font-bold text-gray-800 mt-6">
                Belum Punya Akun ?{' '}
                <button
                  type="button"
                  onClick={() => setStep('register')}
                  className="text-blue-600 hover:underline cursor-pointer transition-colors"
                >
                  Daftar
                </button>
              </p>
            </div>
          )}

          {/* ================= 3. SCREEN REGISTRASI ================= */}
          {step === 'register' && (
            <div>
              <h2 className="font-serif font-bold text-2xl text-[#1F1712] mb-5">Registrasi Akun Baru</h2>

              <form onSubmit={handleSubmit} className="space-y-3.5 text-left">
                <div>
                  <label className="block text-xs font-semibold text-gray-800 mb-1">Nama :</label>
                  <input
                    type="text"
                    required
                    placeholder="Masukan nama anda....."
                    value={form.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="w-full bg-[#FAF6EE] border border-gray-400 rounded-2xl py-2 px-4 text-xs text-gray-700 outline-none focus:border-[#8F703C] focus:ring-2 focus:ring-[#8F703C]/20 transition-all italic"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-800 mb-1">Email :</label>
                  <input
                    type="email"
                    required
                    placeholder="Masukan email anda....."
                    value={form.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full bg-[#FAF6EE] border border-gray-400 rounded-2xl py-2 px-4 text-xs text-gray-700 outline-none focus:border-[#8F703C] focus:ring-2 focus:ring-[#8F703C]/20 transition-all italic"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-800 mb-1">Username :</label>
                  <input
                    type="text"
                    required
                    placeholder="Masukan username anda....."
                    value={form.username}
                    onChange={(e) => handleInputChange('username', e.target.value)}
                    className="w-full bg-[#FAF6EE] border border-gray-400 rounded-2xl py-2 px-4 text-xs text-gray-700 outline-none focus:border-[#8F703C] focus:ring-2 focus:ring-[#8F703C]/20 transition-all italic"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-800 mb-1">Password :</label>
                  <input
                    type="password"
                    required
                    placeholder="Masukan password anda....."
                    value={form.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className="w-full bg-[#FAF6EE] border border-gray-400 rounded-2xl py-2 px-4 text-xs text-gray-700 outline-none focus:border-[#8F703C] focus:ring-2 focus:ring-[#8F703C]/20 transition-all italic"
                  />
                </div>

                <div className="pt-3 text-center">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-48 py-2.5 bg-[#FFD43B] hover:bg-[#f0c52f] disabled:opacity-60 text-gray-900 font-serif font-bold text-base rounded-full shadow-md transition-all duration-200 cursor-pointer active:scale-95 hover:shadow-lg mx-auto block"
                  >
                    {loading ? 'Memproses...' : 'Regist'}
                  </button>
                </div>
              </form>

              <p className="text-xs font-serif font-bold text-gray-800 mt-5">
                Sudah Punya Akun ?{' '}
                <button
                  type="button"
                  onClick={() => setStep('login')}
                  className="text-blue-600 hover:underline cursor-pointer transition-colors"
                >
                  Masuk
                </button>
              </p>
            </div>
          )}

          {/* ================= 4. SCREEN LUPA PASSWORD ================= */}
          {step === 'forgot' && (
            <div>
              <h2 className="font-serif font-bold text-2xl text-[#1F1712] mb-2">Lupa Password</h2>
              <p className="font-serif font-semibold text-xs text-[#8F703C] mb-5 leading-relaxed">
                Masukan username, nama, dan email yang digunakan untuk pendaftaran akun sebelumnya.
              </p>

              <form onSubmit={handleSubmit} className="space-y-3 text-left">
                <div>
                  <label className="block text-xs font-semibold text-gray-800 mb-1">Username :</label>
                  <input
                    type="text"
                    required
                    placeholder="Masukan username anda....."
                    value={form.username}
                    onChange={(e) => handleInputChange('username', e.target.value)}
                    className="w-full bg-[#FAF6EE] border border-gray-400 rounded-2xl py-2 px-4 text-xs text-gray-700 outline-none focus:border-[#8F703C] focus:ring-2 focus:ring-[#8F703C]/20 transition-all italic"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-800 mb-1">Nama :</label>
                  <input
                    type="text"
                    required
                    placeholder="Masukan nama anda....."
                    value={form.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="w-full bg-[#FAF6EE] border border-gray-400 rounded-2xl py-2 px-4 text-xs text-gray-700 outline-none focus:border-[#8F703C] focus:ring-2 focus:ring-[#8F703C]/20 transition-all italic"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-800 mb-1">Email :</label>
                  <input
                    type="email"
                    required
                    placeholder="Masukan email anda....."
                    value={form.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full bg-[#FAF6EE] border border-gray-400 rounded-2xl py-2 px-4 text-xs text-gray-700 outline-none focus:border-[#8F703C] focus:ring-2 focus:ring-[#8F703C]/20 transition-all italic"
                  />
                </div>

                <div className="pt-3 text-center">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-48 py-2.5 bg-[#FFD43B] hover:bg-[#f0c52f] disabled:opacity-60 text-gray-900 font-serif font-bold text-base rounded-full shadow-md transition-all duration-200 cursor-pointer active:scale-95 hover:shadow-lg mx-auto block"
                  >
                    {loading ? 'Memproses...' : 'Lanjut'}
                  </button>
                </div>
              </form>

              <p className="text-xs font-serif font-bold text-gray-800 mt-5">
                Belum Punya Akun ?{' '}
                <button
                  type="button"
                  onClick={() => setStep('register')}
                  className="text-blue-600 hover:underline cursor-pointer transition-colors"
                >
                  Daftar
                </button>
              </p>
            </div>
          )}

          {/* ================= 5. SCREEN RESET PASSWORD ================= */}
          {step === 'reset' && (
            <div>
              <h2 className="font-serif font-bold text-2xl text-[#1F1712] mb-6">Reset Password</h2>

              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <div>
                  <label className="block text-xs font-semibold text-gray-800 mb-1">Password Baru :</label>
                  <input
                    type="password"
                    required
                    placeholder="Masukan password baru anda....."
                    value={form.newPassword}
                    onChange={(e) => handleInputChange('newPassword', e.target.value)}
                    className="w-full bg-[#FAF6EE] border border-gray-400 rounded-2xl py-2.5 px-4 text-xs text-gray-700 outline-none focus:border-[#8F703C] focus:ring-2 focus:ring-[#8F703C]/20 transition-all italic"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-800 mb-1">Konfirmasi Password :</label>
                  <input
                    type="password"
                    required
                    placeholder="Konfirmasi password anda....."
                    value={form.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    className="w-full bg-[#FAF6EE] border border-gray-400 rounded-2xl py-2.5 px-4 text-xs text-gray-700 outline-none focus:border-[#8F703C] focus:ring-2 focus:ring-[#8F703C]/20 transition-all italic"
                  />
                </div>

                <div className="pt-4 text-center">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-48 py-2.5 bg-[#FFD43B] hover:bg-[#f0c52f] disabled:opacity-60 text-gray-900 font-serif font-bold text-base rounded-full shadow-md transition-all duration-200 cursor-pointer active:scale-95 hover:shadow-lg mx-auto block"
                  >
                    {loading ? 'Memproses...' : 'Simpan'}
                  </button>
                </div>
              </form>

              <p className="text-xs font-serif font-bold text-gray-800 mt-6">
                Belum Punya Akun ?{' '}
                <button
                  type="button"
                  onClick={() => setStep('register')}
                  className="text-blue-600 hover:underline cursor-pointer transition-colors"
                >
                  Masuk
                </button>
              </p>
            </div>
          )}

        </div>

      </div>

      {/* ================= CUSTOM POPUP MODAL ================= */}
      {popup.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fadeIn">
          <div className="bg-[#FCF9F2] w-full max-w-sm rounded-3xl p-6 text-center shadow-2xl border border-[#E6DFD3] space-y-4 relative transform transition-all">
            
            {/* Ikon Sukses (✓ Hijau) atau Error (✕ Merah) */}
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto text-3xl shadow-xs ${
              popup.type === 'success' 
                ? 'bg-green-100 text-green-600' 
                : 'bg-red-100 text-red-600'
            }`}>
              {popup.type === 'success' ? '✓' : '✕'}
            </div>

            <div>
              <h3 className="font-serif font-bold text-xl text-[#33261C]">
                {popup.title}
              </h3>
              <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
                {popup.message}
              </p>
            </div>

            {/* Tombol hanya wajib muncul jika tipenya ERROR (supaya user bisa tutup manual). 
                Jika SUCCESS, tombol bisa disembunyikan karena akan hilang otomatis dalam 5 detik. */}
            {popup.type === 'error' ? (
              <button
                onClick={handleClosePopup}
                className="w-full py-3 font-serif font-bold rounded-2xl shadow-sm transition-all text-sm tracking-wide cursor-pointer bg-red-600 hover:bg-red-700 text-white"
              >
                Tutup
              </button>
            ) : (
              <div className="text-[10px] text-gray-400 italic pt-1">
                Menutup otomatis dalam beberapa detik...
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};