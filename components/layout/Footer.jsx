import React from 'react';
import { ArrowUp } from 'lucide-react';
import { schoolData } from '../../data/schoolData';
import logoSchool from '../../assets/logo-smpn4.png';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800/80 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">

          {/* Brand & Slogan */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-white p-1 flex items-center justify-center shadow-xs flex-shrink-0">
                <img
                  src={logoSchool}
                  alt="Logo SMPN 4 Tarogong Kidul"
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="font-display font-extrabold text-base text-white tracking-tight">
                SMPN 4 TAROGONG KIDUL
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Platform Pembelajaran Interaktif Modern resmi. Membina generasi pelajar yang berakhlak mulia,
              cerdas bernalar kritis, dan unggul dalam teknologi.
            </p>
            <p className="text-slate-500 text-[11px]">
              {schoolData.address}
            </p>
          </div>

          {/* Quick Links 1 */}
          <div className="md:col-span-3 space-y-2.5">
            <h4 className="font-display font-bold text-white text-xs uppercase tracking-wider">
              Akses Cepat Belajar
            </h4>
            <ul className="space-y-2">
              <li><a href="#beranda" className="hover:text-emerald-300 transition-colors">Beranda Utama</a></li>
              <li><a href="#materi" className="hover:text-emerald-300 transition-colors">Modul Materi Kurikulum Merdeka</a></li>
              <li><a href="#video" className="hover:text-emerald-300 transition-colors">Video Animasi IPA & Matematika</a></li>
              <li><a href="#absensi" className="hover:text-emerald-300 transition-colors">Sistem Absensi Dynamic QR</a></li>
              <li><a href="#kuis" className="hover:text-emerald-300 transition-colors">Kuis Cerdas & Evaluasi</a></li>
            </ul>
          </div>

          {/* Quick Links 2 */}
          <div className="md:col-span-4 space-y-2.5">
            <h4 className="font-display font-bold text-white text-xs uppercase tracking-wider">
              Tentang Almamater
            </h4>
            <ul className="space-y-2">
              <li><a href="#profil" className="hover:text-emerald-300 transition-colors">Visi & Misi Sekolah</a></li>
              <li><a href="#tujuan" className="hover:text-emerald-300 transition-colors">Tujuan Web E-Learning</a></li>
              <li><a href="#evaluasi" className="hover:text-emerald-300 transition-colors">Dashboard Progres Siswa</a></li>
              <li><a href="#guru" className="hover:text-emerald-300 transition-colors">Profil Pengembang (Mahasiswa IPI)</a></li>
              <li><a href="#kontak" className="hover:text-emerald-300 transition-colors">Saluran Sosmed & Aspirasi</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Back-to-Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-slate-500 text-center sm:text-left">
            © {new Date().getFullYear()} SMP Negeri 4 Tarogong Kidul Garut. Hak Cipta Dilindungi Undang-Undang.
          </p>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-teal-900/70 text-slate-300 hover:text-white border border-slate-800 hover:border-teal-700/60 transition-all text-xs font-semibold"
          >
            <span>Kembali ke Atas</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
