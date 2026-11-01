import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  PlayCircle, 
  CheckCircle2, 
  Trophy, 
  BookOpen, 
  Zap, 
  Users,
  Compass
} from 'lucide-react';

export default function HeroBanner() {
  const [greeting, setGreeting] = useState('Selamat Datang');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 4 && hour < 11) {
      setGreeting('Selamat Pagi ☀️');
    } else if (hour >= 11 && hour < 15) {
      setGreeting('Selamat Siang 🌤️');
    } else if (hour >= 15 && hour < 18) {
      setGreeting('Selamat Sore 🌅');
    } else {
      setGreeting('Selamat Malam 🌙');
    }
  }, []);

  return (
    <section id="beranda" className="relative pt-8 pb-16 md:pt-14 md:pb-24 overflow-hidden">
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none -z-10 overflow-hidden">
        <div className="absolute -top-24 left-1/4 w-96 h-96 bg-brand-200/40 rounded-full blur-3xl mix-blend-multiply filter animate-pulse-subtle"></div>
        <div className="absolute top-32 right-1/4 w-96 h-96 bg-mint-200/40 rounded-full blur-3xl mix-blend-multiply filter"></div>
        <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-amberGold-400/15 rounded-full blur-3xl filter"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Greeting, Headline, Description, and CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Dynamic Greeting & Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-brand-200 shadow-sm backdrop-blur-md">
              <span className="flex h-2 w-2 rounded-full bg-mint-500 animate-ping"></span>
              <span className="text-xs font-bold text-brand-800 tracking-wide uppercase">
                {greeting}, Sobat PATARKID!
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-brand-100 text-brand-700 font-semibold">
                E-Learning 2.0
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Ruang Belajar Mandiri, <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-brand-700 via-brand-600 to-mint-600 bg-clip-text text-transparent">
                Cerdas, Kreatif & Berkarakter
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Platform pembelajaran resmi <strong className="text-slate-800 font-semibold">SMP Negeri 4 Tarogong Kidul</strong>. 
              Akses ringkasan materi kurikulum merdeka, uji kemampuan lewat kuis interaktif, dan pantau progres belajarmu dengan cara yang menyenangkan!
            </p>

            {/* Feature Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-brand-50/80 border border-brand-100 text-xs font-semibold text-brand-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-600" />
                <span>100% Bebas Akses Siswa</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-mint-50/80 border border-mint-100 text-xs font-semibold text-mint-700">
                <Zap className="w-3.5 h-3.5 text-mint-600" />
                <span>Kuis Real-Time & Feedback</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-50/80 border border-amber-200 text-xs font-semibold text-amber-800">
                <Trophy className="w-3.5 h-3.5 text-amberGold-500" />
                <span>Gamifikasi XP & Prestasi</span>
              </div>
            </div>

            {/* CTA Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-3">
              <a
                href="#materi"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold text-white bg-brand-600 hover:bg-brand-700 shadow-lg shadow-brand-600/30 hover:shadow-xl hover:shadow-brand-600/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                <BookOpen className="w-4 h-4" />
                <span>Eksplorasi Materi Pelajaran</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </a>

              <a
                href="#kuis"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 shadow-sm hover:shadow hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                <PlayCircle className="w-4 h-4 text-brand-600" />
                <span>Coba Kuis Cepat Sekarang</span>
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Modern Academic Card Stack */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md">
              
              {/* Main Visual Glass Card */}
              <div className="glass-card rounded-3xl p-6 sm:p-7 shadow-2xl shadow-blue-900/10 border border-white/70 relative z-10 space-y-6">
                
                {/* School Header Badge Inside Card */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-600 text-white flex items-center justify-center font-black text-sm shadow-md shadow-brand-500/30">
                      4
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">Dashboard Siswa Terpadu</h4>
                      <p className="text-xs text-slate-400">SMPN 4 Tarogong Kidul</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-mint-100 text-mint-700">
                    Aktif Belajar
                  </span>
                </div>

                {/* Simulated Subject Progress preview */}
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-700">Ilmu Pengetahuan Alam (IPA)</span>
                      <span className="text-emerald-600">88% Selesai</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full w-[88%]"></div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-700">Matematika & Geometri</span>
                      <span className="text-brand-600">92% Selesai</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-brand-500 to-indigo-600 rounded-full w-[92%]"></div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-700">Informatika & Komputasi</span>
                      <span className="text-amber-600">95% Selesai</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full w-[95%]"></div>
                    </div>
                  </div>
                </div>

                {/* Quick Interactive Mini Card in Card */}
                <div className="p-4 rounded-2xl bg-gradient-to-br from-brand-50 to-blue-50/60 border border-brand-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-amberGold-500">
                      <Trophy className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">Skor Kuis Tertinggi Minggu Ini</p>
                      <p className="text-[11px] text-slate-500">100 Poin • Kelas VII-C</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-brand-600 bg-white px-2 py-1 rounded-lg border border-brand-100">
                    A+
                  </span>
                </div>

                {/* Motivation footer quote */}
                <p className="text-[11px] text-center text-slate-400 italic pt-1">
                  "Belajar hari ini, memimpin di masa depan."
                </p>

              </div>

              {/* Floating Decorative Badges */}
              <div className="absolute -bottom-5 -left-5 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 shadow-xl border border-slate-100 flex items-center gap-3 z-20 animate-float-slow">
                <div className="w-9 h-9 rounded-xl bg-mint-100 text-mint-700 flex items-center justify-center font-bold">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800">Media Interaktif</p>
                  <p className="text-[10px] text-slate-500">Bebas rasa jenuh belajar</p>
                </div>
              </div>

              <div className="absolute -top-5 -right-5 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 shadow-xl border border-slate-100 flex items-center gap-3 z-20 hidden sm:flex">
                <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center font-bold">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800">Hasil Kuis Instan</p>
                  <p className="text-[10px] text-slate-500">Langsung ada pembahasan</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
