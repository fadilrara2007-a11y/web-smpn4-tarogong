import React from 'react';
import {
  Sparkles,
  ArrowRight,
  PlayCircle,
  CheckCircle2,
  Trophy,
  BookOpen,
  Zap,
  GraduationCap
} from 'lucide-react';
import logoSchool from '../../assets/logo-smpn4.png';

// Helper tunggal penentu sapaan waktu dinamis (tanpa duplikasi fungsi)
function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour >= 4 && hour < 11) return 'Selamat Pagi ☀️';
  if (hour >= 11 && hour < 15) return 'Selamat Siang 🌤️';
  if (hour >= 15 && hour < 18) return 'Selamat Sore 🌅';
  return 'Selamat Malam 🌙';
}

// Data preview progres mata pelajaran
const sampleSubjectProgress = [
  { name: 'Ilmu Pengetahuan Alam (IPA)', percent: 88, color: 'from-emerald-500 to-teal-700' },
  { name: 'Matematika & Geometri', percent: 92, color: 'from-teal-600 to-cyan-700' },
  { name: 'Informatika & Komputasi', percent: 95, color: 'from-amber-400 to-amber-600' },
];

export default function HeroBanner() {
  const greeting = getTimeGreeting();

  return (
    <section id="beranda" className="relative pt-10 pb-14 md:pt-14 md:pb-20 overflow-hidden">
      {/* Subtle Academic Dot & Mesh Backdrop */}
      <div className="absolute inset-0 bg-dot-pattern opacity-45 pointer-events-none -z-20"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none -z-10 overflow-hidden">
        <div className="absolute -top-20 left-1/4 w-96 h-96 bg-teal-200/35 rounded-full blur-3xl mix-blend-multiply animate-pulse-subtle"></div>
        <div className="absolute top-24 right-1/5 w-80 h-80 bg-amber-200/30 rounded-full blur-3xl mix-blend-multiply"></div>
        <div className="absolute bottom-6 left-1/3 w-72 h-72 bg-emerald-200/25 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Kolom Kiri: Identitas Sekolah, Headline Editorial & Navigasi Cepat */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">

            {/* Kartu Identitas Resmi Sekolah + Logo */}
            <div className="inline-flex items-center gap-3.5 p-2 pr-4 sm:pr-5 rounded-2xl bg-white/95 border border-slate-200/70 shadow-sm backdrop-blur-md hover:shadow-md hover:border-teal-300/60 transition-all duration-300">
              <div className="h-11 w-11 sm:h-12 sm:w-12 rounded-xl bg-slate-50 p-1.5 border border-slate-200/70 flex items-center justify-center flex-shrink-0">
                <img
                  src={logoSchool}
                  alt="Logo Resmi SMPN 4 Tarogong Kidul"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="text-left border-l border-slate-200/80 pl-3.5">
                <div className="flex items-center gap-2">
                  <span className="font-display text-xs sm:text-sm font-extrabold tracking-tight text-slate-900">
                    SMPN 4 TAROGONG KIDUL
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-50 text-teal-800 border border-teal-200">
                    PATARKID
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="text-xs text-slate-600 font-medium">
                    {greeting} • Ruang Belajar Mandiri Digital
                  </span>
                </div>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-extrabold text-slate-900 tracking-tight leading-[1.14]">
              Pusat Belajar Interaktif, <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-teal-700 via-emerald-600 to-amber-500 bg-clip-text text-transparent">
                Cerdas, Kreatif & Berkarakter
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="text-sm sm:text-base md:text-[17px] text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Selamat datang di portal resmi <strong className="text-slate-900 font-semibold">SMP Negeri 4 Tarogong Kidul</strong>, Garut.
              Tersedia modul pembelajaran Kurikulum Merdeka yang ringkas, video animasi IPA & Matematika, absensi Dynamic QR, dan evaluasi belajar real-time.
            </p>

            {/* Feature Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
              <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-slate-200/80 text-xs font-semibold text-teal-800 shadow-xs">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Akses Siswa Terbuka</span>
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-50/90 border border-amber-200/80 text-xs font-semibold text-amber-900 shadow-xs">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span>Kuis & Evaluasi Cepat</span>
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-50/90 border border-emerald-200/80 text-xs font-semibold text-emerald-900 shadow-xs">
                <Trophy className="w-3.5 h-3.5 text-emerald-600" />
                <span>Lencana & Nilai Terukur</span>
              </div>
            </div>

            {/* CTA Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a
                href="#materi"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-600 hover:from-teal-800 hover:to-emerald-700 shadow-lg shadow-teal-700/20 hover:shadow-xl hover:shadow-teal-700/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
              >
                <BookOpen className="w-4 h-4" />
                <span>Eksplorasi Materi Pelajaran</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#kuis"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm font-bold text-slate-800 bg-white hover:bg-slate-50 border border-slate-200/90 hover:border-teal-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
              >
                <PlayCircle className="w-4 h-4 text-teal-700" />
                <span>Coba Kuis Cepat Sekarang</span>
              </a>
            </div>

          </div>

          {/* Kolom Kanan: Interactive Modern Academic Card Stack */}
          <div className="lg:col-span-5 relative pt-4 lg:pt-0">
            <div className="relative mx-auto max-w-md">

              {/* Subtle back accent card for depth */}
              <div className="hidden sm:block absolute -inset-2 rounded-3xl bg-gradient-to-tr from-teal-600/10 via-emerald-500/10 to-amber-400/15 blur-sm -rotate-2"></div>

              {/* Main Visual White Card */}
              <div className="relative z-10 bg-white rounded-2xl p-6 sm:p-7 shadow-elevated border border-slate-200/70 space-y-5">

                {/* Header Kartu Dashboard */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-slate-50 p-1.5 border border-slate-200/80 shadow-xs flex items-center justify-center flex-shrink-0">
                      <img
                        src={logoSchool}
                        alt="Logo SMPN 4"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-slate-900 text-sm tracking-tight">
                        Dashboard Belajar Terpadu
                      </h4>
                      <p className="text-xs text-teal-700 font-semibold">
                        SMPN 4 Tarogong Kidul
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    Aktif
                  </span>
                </div>

                {/* Subject Progress Preview */}
                <div className="space-y-4">
                  {sampleSubjectProgress.map((item, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs font-semibold">
                        <span className="text-slate-700">{item.name}</span>
                        <span className="text-teal-700 font-bold tabular-nums">{item.percent}% Selesai</span>
                      </div>
                      <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden p-0.5">
                        <div
                          className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-500`}
                          style={{ width: `${item.percent}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick Interactive Mini Card in Card */}
                <div className="p-3.5 rounded-2xl bg-gradient-to-br from-teal-50/90 via-emerald-50/40 to-amber-50/60 border border-teal-200/60 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white shadow-xs border border-amber-200/80 flex items-center justify-center text-amber-500 flex-shrink-0">
                      <Trophy className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">Skor Kuis Tertinggi Pekan Ini</p>
                      <p className="text-[11px] text-slate-500">100 Poin • Kelas VII & VIII</p>
                    </div>
                  </div>
                  <span className="text-xs font-extrabold text-teal-800 bg-white px-2.5 py-1 rounded-xl border border-teal-200 shadow-xs flex-shrink-0">
                    Grade A+
                  </span>
                </div>

                {/* Motivation footer quote */}
                <p className="text-[11px] text-center text-slate-500 italic pt-0.5">
                  "Unggul Berkarakter, Cerdas Bernalar, Maju Berteknologi."
                </p>

              </div>

              {/* Floating Decorative Badges */}
              <div className="absolute -bottom-4 -left-3 sm:-left-5 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-lg border border-slate-200/80 flex items-center gap-2.5 z-20 animate-float-slow">
                <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800 leading-tight">Media Interaktif</p>
                  <p className="text-[10px] text-slate-500">Kurikulum Merdeka</p>
                </div>
              </div>

              <div className="absolute -top-4 -right-3 sm:-right-4 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-lg border border-slate-200/80 items-center gap-2.5 z-20 hidden sm:flex">
                <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center font-bold">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800 leading-tight">Garut Bermartabat</p>
                  <p className="text-[10px] text-slate-500">SMP Ramah Anak</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
