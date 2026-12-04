import React, { useState } from 'react';
import {
  BarChart3,
  Trophy,
  Award,
  CheckCircle2,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

export default function EvaluationDashboard() {
  const [selectedGrade, setSelectedGrade] = useState('7');

  const gradeData = {
    '7': {
      label: 'Kelas VII (Tujuh)',
      averageScore: 89.2,
      totalQuizzesPassed: 18,
      studyHours: '24.5 Jam',
      status: 'Sangat Memuaskan',
      subjects: [
        { name: 'Ilmu Pengetahuan Alam (IPA)', score: 92, progress: 90, color: 'from-emerald-500 to-teal-600', badge: 'Ahli Ekosistem' },
        { name: 'Matematika Terapan', score: 86, progress: 85, color: 'from-teal-600 to-cyan-700', badge: 'Pemecah Logika' },
        { name: 'Informatika & Komputasi', score: 96, progress: 95, color: 'from-cyan-500 to-teal-600', badge: 'Digital Master' },
        { name: 'Bahasa Indonesia', score: 88, progress: 88, color: 'from-amber-400 to-amber-600', badge: 'Pena Emas' },
        { name: 'Bahasa Inggris', score: 84, progress: 80, color: 'from-violet-500 to-purple-600', badge: 'Vocab Explorer' },
        { name: 'Ilmu Pengetahuan Sosial (IPS)', score: 89, progress: 85, color: 'from-emerald-600 to-lime-600', badge: 'Nusantara Star' },
      ],
      achievements: [
        { name: 'Rajin Kuis Harian', desc: 'Mengerjakan 5 kuis tanpa jeda', icon: 'Flame', color: 'text-amber-600 bg-amber-50 border border-amber-200/70' },
        { name: 'Sains Eksplorer', desc: 'Nilai sempurna di Modul Sel IPA', icon: 'Star', color: 'text-emerald-600 bg-emerald-50 border border-emerald-200/70' },
        { name: 'Logika Algoritma', desc: 'Skor 100 pada tantangan TIK', icon: 'Trophy', color: 'text-teal-700 bg-teal-50 border border-teal-200/70' },
      ]
    },
    '8': {
      label: 'Kelas VIII (Delapan)',
      averageScore: 87.8,
      totalQuizzesPassed: 15,
      studyHours: '21.0 Jam',
      status: 'Sangat Baik',
      subjects: [
        { name: 'Matematika (Teorema Pythagoras)', score: 90, progress: 88, color: 'from-teal-600 to-cyan-700', badge: 'Pythagoras Master' },
        { name: 'Ilmu Pengetahuan Alam (IPA)', score: 88, progress: 85, color: 'from-emerald-500 to-teal-600', badge: 'Fisika Dinamis' },
        { name: 'Informatika', score: 94, progress: 92, color: 'from-cyan-500 to-teal-600', badge: 'Code Thinker' },
        { name: 'Bahasa Indonesia', score: 85, progress: 82, color: 'from-amber-400 to-amber-600', badge: 'Retorika Keren' },
        { name: 'Bahasa Inggris', score: 82, progress: 78, color: 'from-violet-500 to-purple-600', badge: 'Grammar Champ' },
        { name: 'IPS Terpadu', score: 87, progress: 84, color: 'from-emerald-600 to-lime-600', badge: 'Wawasan Geografis' },
      ],
      achievements: [
        { name: 'Pythagoras Star', desc: 'Menghitung sisi miring kilat', icon: 'Trophy', color: 'text-teal-700 bg-teal-50 border border-teal-200/70' },
        { name: 'Konsisten Belajar', desc: 'Aktivitas belajar 14 hari berturut', icon: 'Flame', color: 'text-amber-600 bg-amber-50 border border-amber-200/70' },
      ]
    },
    '9': {
      label: 'Kelas IX (Sembilan)',
      averageScore: 91.5,
      totalQuizzesPassed: 24,
      studyHours: '32.0 Jam',
      status: 'Unggul & Siap Asesmen',
      subjects: [
        { name: 'Persiapan Asesmen Matematika', score: 92, progress: 92, color: 'from-teal-600 to-cyan-700', badge: 'Siap Ujian' },
        { name: 'IPA Terpadu & Genetika', score: 90, progress: 90, color: 'from-emerald-500 to-teal-600', badge: 'Genetika Explorer' },
        { name: 'Informatika & Jaringan', score: 98, progress: 98, color: 'from-cyan-500 to-teal-600', badge: 'Network Prodigy' },
        { name: 'Bahasa Indonesia & Literasi', score: 90, progress: 88, color: 'from-amber-400 to-amber-600', badge: 'Karya Naratif' },
        { name: 'Bahasa Inggris Menengah', score: 88, progress: 86, color: 'from-violet-500 to-purple-600', badge: 'Fluency Builder' },
        { name: 'IPS & Ekonomi Digital', score: 91, progress: 90, color: 'from-emerald-600 to-lime-600', badge: 'Inovator Muda' },
      ],
      achievements: [
        { name: 'Top Scorer PATARKID', desc: 'Rata-rata di atas 90 poin', icon: 'Trophy', color: 'text-amber-600 bg-amber-50 border border-amber-200/70' },
        { name: 'Literasi Cerdas', desc: 'Menyelesaikan seluruh modul literasi', icon: 'Star', color: 'text-emerald-600 bg-emerald-50 border border-emerald-200/70' },
      ]
    }
  };

  const current = gradeData[selectedGrade];

  return (
    <section id="evaluasi" className="py-16 md:py-24 bg-white/60 border-t border-slate-200/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-teal-50 text-teal-800 border border-teal-200/80 mb-3">
              <BarChart3 className="w-3.5 h-3.5 text-teal-700" />
              <span>Simulasi Dashboard Siswa</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Kelas Evaluasi & Pantauan Progres
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2.5 max-w-xl leading-relaxed">
              Lihat bagaimana setiap usaha belajarmu tercatat rapi secara real-time. Transparan, terukur, dan memacu semangat berprestasi.
            </p>
          </div>

          {/* Grade Selector Pills */}
          <div className="flex items-center p-1.5 bg-white rounded-2xl border border-slate-200/80 shadow-sm w-fit">
            {['7', '8', '9'].map((g) => (
              <button
                key={g}
                onClick={() => setSelectedGrade(g)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  selectedGrade === g
                    ? 'bg-gradient-to-r from-teal-700 to-emerald-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Kelas {g}
              </button>
            ))}
          </div>
        </div>

        {/* Dashboard Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">

          {/* Left Column: Summary Card & Badges */}
          <div className="lg:col-span-4 space-y-6">

            {/* Overall Score Card */}
            <div className="rounded-2xl p-6 sm:p-7 bg-gradient-to-br from-teal-900 via-emerald-950 to-slate-900 text-white shadow-elevated relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-44 h-44 bg-emerald-400/15 rounded-full blur-2xl pointer-events-none"></div>

              <div className="flex items-center justify-between pb-4 border-b border-white/10 relative z-10">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                    Progres Keseluruhan
                  </span>
                  <h3 className="font-display text-lg font-bold text-white mt-0.5">
                    {current.label}
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-amber-300">
                  <Trophy className="w-5 h-5" />
                </div>
              </div>

              <div className="my-6 flex items-baseline gap-2 relative z-10">
                <span className="font-display text-5xl font-extrabold tracking-tight text-white tabular-nums">
                  {current.averageScore}
                </span>
                <span className="text-sm font-medium text-teal-100/75">
                  / 100 Rata-Rata
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1 relative z-10">
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-[10px] text-teal-100/70 uppercase block font-semibold">Kuis Lulus</span>
                  <span className="font-display text-lg font-bold text-emerald-300">{current.totalQuizzesPassed} Kuis</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-[10px] text-teal-100/70 uppercase block font-semibold">Durasi Belajar</span>
                  <span className="font-display text-lg font-bold text-amber-300">{current.studyHours}</span>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-emerald-300 relative z-10">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Status: {current.status}</span>
                </div>
                <span className="bg-emerald-500/20 border border-emerald-400/30 px-2.5 py-0.5 rounded-full text-[10px] font-bold">
                  Target Tercapai
                </span>
              </div>
            </div>

            {/* Badges / Prestasi Siswa */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/70 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-display text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-500" />
                  <span>Lencana Keaktifan</span>
                </h4>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                  Terkumpul
                </span>
              </div>

              <div className="space-y-3">
                {current.achievements.map((ach, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50/80 border border-slate-200/60 hover:bg-white hover:shadow-xs transition-all">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold flex-shrink-0 ${ach.color}`}>
                      <Trophy className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-slate-800">{ach.name}</h5>
                      <p className="text-[11px] text-slate-500">{ach.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Per-Subject Progress Bars */}
          <div className="lg:col-span-8 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/70 shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Capaian Nilai & Pemahaman per Mata Pelajaran
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Kombinasi hasil latihan mandiri, kehadiran modul, dan kuis online.
                </p>
              </div>
              <span className="text-xs font-bold text-teal-800 bg-teal-50 border border-teal-200/80 px-3 py-1 rounded-xl hidden sm:inline-block">
                Semester Berjalan
              </span>
            </div>

            <div className="space-y-3">
              {current.subjects.map((sub, idx) => (
                <div key={idx} className="space-y-2 p-3.5 rounded-2xl hover:bg-slate-50/90 border border-transparent hover:border-slate-200/60 transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-slate-800 text-sm">
                        {sub.name}
                      </span>
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200/60">
                        {sub.badge}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-500 font-semibold tabular-nums">
                      <span>Skor: <strong className="text-slate-900 font-bold">{sub.score}</strong>/100</span>
                      <span className="text-teal-700 font-bold">({sub.progress}% Tuntas)</span>
                    </div>
                  </div>

                  {/* Progress Bar with Gradient */}
                  <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden p-0.5">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${sub.color} transition-all duration-500`}
                      style={{ width: `${sub.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
              <span className="flex items-center gap-1.5 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Data disinkronkan otomatis setelah setiap kuis diselesaikan.
              </span>
              <a href="#materi" className="font-bold text-teal-700 hover:text-teal-800 flex items-center gap-1">
                <span>Tingkatkan Nilai di Modul Materi</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
