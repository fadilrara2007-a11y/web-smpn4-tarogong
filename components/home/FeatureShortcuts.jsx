import React from 'react';
import {
  BookOpen,
  HelpCircle,
  LineChart,
  UserCheck,
  QrCode,
  ArrowUpRight
} from 'lucide-react';

export default function FeatureShortcuts() {
  const shortcuts = [
    {
      title: 'Modul & Video Animasi',
      desc: 'Rangkuman bab serta video animasi IPA dan Matematika (Kelas 7, 8, 9) yang interaktif dan mudah dipahami.',
      icon: BookOpen,
      href: '#video',
      badge: 'Video Baru',
      tag: 'IPA & Matematika',
      accentBar: 'from-teal-600 to-emerald-500',
      iconBg: 'bg-teal-50 text-teal-700 border border-teal-200/80',
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      featured: true,
    },
    {
      title: 'Absensi Dynamic QR',
      desc: 'Presensi cerdas anti-kecurangan dengan QR berotasi 15 detik, Geofencing GPS Haversine, & Device Binding.',
      icon: QrCode,
      href: '#absensi',
      badge: 'Anti-Curang',
      tag: 'Validasi 3 Lapis',
      accentBar: 'from-emerald-600 to-teal-700',
      iconBg: 'bg-emerald-50 text-emerald-700 border border-emerald-200/80',
      badgeClass: 'bg-teal-50 text-teal-800 border-teal-200',
      featured: true,
    },
    {
      title: 'Kuis Pilihan Ganda',
      desc: 'Uji daya ingat dan pemahaman materi dengan kuis interaktif berwaktu & skor langsung.',
      icon: HelpCircle,
      href: '#kuis',
      badge: 'Tantangan',
      accentBar: 'from-amber-400 to-amber-600',
      iconBg: 'bg-amber-50 text-amber-600 border border-amber-200/80',
      badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
      featured: false,
    },
    {
      title: 'Dashboard Evaluasi',
      desc: 'Lihat visualisasi progres belajar per mata pelajaran, target nilai, dan capaian lencana.',
      icon: LineChart,
      href: '#evaluasi',
      badge: 'Capaian Siswa',
      accentBar: 'from-teal-500 to-cyan-600',
      iconBg: 'bg-cyan-50 text-teal-700 border border-cyan-200/80',
      badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
      featured: false,
    },
    {
      title: 'Profil Pengembang',
      desc: 'Kenali profil 5 Mahasiswa Institut Pendidikan Indonesia selaku tim pengembang platform ini.',
      icon: UserCheck,
      href: '#guru',
      badge: 'Tim IPI',
      accentBar: 'from-slate-700 to-teal-800',
      iconBg: 'bg-slate-100 text-slate-800 border border-slate-200/80',
      badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
      featured: false,
    }
  ];

  return (
    <section className="py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-800 border border-teal-200/80 mb-2.5">
              <span>Fitur Utama Terpadu</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Akses Langsung ke Fasilitas Pembelajaran
            </h2>
          </div>
          <p className="text-slate-600 text-sm max-w-md leading-relaxed">
            Pilih aktivitas belajarmu: akses video animasi, presensi Dynamic QR, kuis evaluasi, atau pantau kemajuan kelasmu.
          </p>
        </div>

        {/* Asymmetric Bento Grid: 2 Featured + 3 Standard */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          {shortcuts.map((item, idx) => {
            const Icon = item.icon;
            return (
              <a
                key={idx}
                href={item.href}
                className={`group bg-white rounded-2xl p-6 border border-slate-200/70 shadow-sm hover:shadow-xl hover:shadow-teal-950/5 hover:border-teal-500/30 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between relative overflow-hidden ${
                  item.featured ? 'md:col-span-3' : 'md:col-span-2'
                }`}
              >
                {/* Top Gradient Accent Bar */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.accentBar} opacity-85 group-hover:h-1.5 transition-all duration-300`}
                ></div>

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-2xl ${item.iconBg} flex items-center justify-center transition-transform duration-300 group-hover:scale-105`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      {item.tag && (
                        <span className="hidden sm:inline-flex text-[10px] font-semibold text-slate-500 bg-slate-50 px-2.5 py-0.5 rounded-full border border-slate-200/70">
                          {item.tag}
                        </span>
                      )}
                      <span
                        className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${item.badgeClass}`}
                      >
                        {item.badge}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 group-hover:text-teal-700 transition-colors flex items-center gap-1.5">
                    <span>{item.title}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all text-teal-700" />
                  </h3>

                  <p className="text-xs sm:text-[13px] text-slate-600 mt-2 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-teal-700">
                  <span className="group-hover:translate-x-1 transition-transform duration-200">
                    Buka Fitur →
                  </span>
                  <span className="text-[11px] font-medium text-slate-400 group-hover:text-teal-600 transition-colors">
                    Siap Diakses
                  </span>
                </div>
              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
}
