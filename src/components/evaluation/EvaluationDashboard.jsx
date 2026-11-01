import React, { useState } from 'react';
import { 
  BarChart3, 
  Trophy, 
  Award, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  Star, 
  ChevronRight,
  Flame,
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
        { name: 'Matematika Terapan', score: 86, progress: 85, color: 'from-blue-600 to-indigo-600', badge: 'Pemecah Logika' },
        { name: 'Informatika & Komputasi', score: 96, progress: 95, color: 'from-cyan-500 to-blue-600', badge: 'Digital Master' },
        { name: 'Bahasa Indonesia', score: 88, progress: 88, color: 'from-amber-500 to-orange-600', badge: 'Pena Emas' },
        { name: 'Bahasa Inggris', score: 84, progress: 80, color: 'from-purple-500 to-pink-600', badge: 'Vocab Explorer' },
        { name: 'Ilmu Pengetahuan Sosial (IPS)', score: 89, progress: 85, color: 'from-lime-600 to-emerald-700', badge: 'Nusantara Star' },
      ],
      achievements: [
        { name: 'Rajin Kuis Harian', desc: 'Mengerjakan 5 kuis tanpa jeda', icon: 'Flame', color: 'text-amberGold-500 bg-amber-50' },
        { name: 'Sains Eksplorer', desc: 'Nilai sempurna di Modul Sel IPA', icon: 'Star', color: 'text-emerald-500 bg-emerald-50' },
        { name: 'Logika Algoritma', desc: 'Skor 100 pada tantangan TIK', icon: 'Trophy', color: 'text-brand-600 bg-brand-50' },
      ]
    },
    '8': {
      label: 'Kelas VIII (Delapan)',
      averageScore: 87.8,
      totalQuizzesPassed: 15,
      studyHours: '21.0 Jam',
      status: 'Sangat Baik',
      subjects: [
        { name: 'Matematika (Teorema Pythagoras)', score: 90, progress: 88, color: 'from-blue-600 to-indigo-600', badge: 'Pythagoras Master' },
        { name: 'Ilmu Pengetahuan Alam (IPA)', score: 88, progress: 85, color: 'from-emerald-500 to-teal-600', badge: 'Fisika Dinamis' },
        { name: 'Informatika', score: 94, progress: 92, color: 'from-cyan-500 to-blue-600', badge: 'Code Thinker' },
        { name: 'Bahasa Indonesia', score: 85, progress: 82, color: 'from-amber-500 to-orange-600', badge: 'Retorika Keren' },
        { name: 'Bahasa Inggris', score: 82, progress: 78, color: 'from-purple-500 to-pink-600', badge: 'Grammar Champ' },
        { name: 'IPS Terpadu', score: 87, progress: 84, color: 'from-lime-600 to-emerald-700', badge: 'Wawasan Geografis' },
      ],
      achievements: [
        { name: 'Pythagoras Star', desc: 'Menghitung sisi miring kilat', icon: 'Trophy', color: 'text-blue-600 bg-blue-50' },
        { name: 'Konsisten Belajar', desc: 'Aktivitas belajar 14 hari berturut', icon: 'Flame', color: 'text-orange-500 bg-orange-50' },
      ]
    },
    '9': {
      label: 'Kelas IX (Sembilan)',
      averageScore: 91.5,
      totalQuizzesPassed: 24,
      studyHours: '32.0 Jam',
      status: 'Unggul & Siap Asesmen',
      subjects: [
        { name: 'Persiapan Asesmen Matematika', score: 92, progress: 92, color: 'from-blue-600 to-indigo-600', badge: 'Siap Ujian' },
        { name: 'IPA Terpadu & Genetika', score: 90, progress: 90, color: 'from-emerald-500 to-teal-600', badge: 'Genetika Explorer' },
        { name: 'Informatika & Jaringan', score: 98, progress: 98, color: 'from-cyan-500 to-blue-600', badge: 'Network Prodigy' },
        { name: 'Bahasa Indonesia & Literasi', score: 90, progress: 88, color: 'from-amber-500 to-orange-600', badge: 'Karya Naratif' },
        { name: 'Bahasa Inggris Menengah', score: 88, progress: 86, color: 'from-purple-500 to-pink-600', badge: 'Fluency Builder' },
        { name: 'IPS & Ekonomi Digital', score: 91, progress: 90, color: 'from-lime-600 to-emerald-700', badge: 'Inovator Muda' },
      ],
      achievements: [
        { name: 'Top Scorer PATARKID', desc: 'Rata-rata di atas 90 poin', icon: 'Trophy', color: 'text-amberGold-500 bg-amber-50' },
        { name: 'Literasi Cerdas', desc: 'Menyelesaikan seluruh modul literasi', icon: 'Star', color: 'text-emerald-500 bg-emerald-50' },
      ]
    }
  };

  const current = gradeData[selectedGrade];

  return (
    <section id="evaluasi" className="py-16 md:py-24 bg-slate-50/60 border-t border-slate-200/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-brand-50 text-brand-700 border border-brand-200 mb-3">
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Simulasi Dashboard Siswa</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Kelas Evaluasi & Pantauan Progres
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-xl">
              Lihat bagaimana setiap usaha belajarmu tercatat rapi secara real-time. Transparan, terukur, dan memacu semangat berprestasi.
            </p>
          </div>

          {/* Grade Selector Pills */}
          <div className="mt-6 md:mt-0 flex items-center p-1.5 bg-white rounded-2xl border border-slate-200 shadow-sm">
            {['7', '8', '9'].map((g) => (
              <button
                key={g}
                onClick={() => setSelectedGrade(g)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  selectedGrade === g
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-500/20'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Kelas {g}
              </button>
            ))}
          </div>
        </div>

        {/* Dashboard Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Summary Card & Badges */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Overall Score Card */}
            <div className="glass-card rounded-3xl p-6 border border-white shadow-xl bg-gradient-to-br from-brand-900 via-navy-900 to-slate-900 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-44 h-44 bg-brand-500/20 rounded-full blur-2xl pointer-events-none"></div>

              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-300">
                    Progres Keseluruhan
                  </span>
                  <h3 className="text-lg font-bold text-white mt-0.5">
                    {current.label}
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-amberGold-400">
                  <Trophy className="w-5 h-5" />
                </div>
              </div>

              <div className="my-6 flex items-baseline gap-2">
                <span className="text-5xl font-black tracking-tight text-white">
                  {current.averageScore}
                </span>
                <span className="text-sm font-medium text-slate-300">
                  / 100 Rata-Rata
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-[10px] text-slate-300 uppercase block font-semibold">Kuis Lulus</span>
                  <span className="text-lg font-bold text-mint-400">{current.totalQuizzesPassed} Kuis</span>
                </div>
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-[10px] text-slate-300 uppercase block font-semibold">Durasi Belajar</span>
                  <span className="text-lg font-bold text-amberGold-400">{current.studyHours}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-mint-300">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-mint-400" />
                  <span>Status: {current.status}</span>
                </div>
                <span className="bg-mint-500/20 px-2 py-0.5 rounded text-[10px] font-bold">
                  Target Tercapai
                </span>
              </div>
            </div>

            {/* Badges / Prestasi Siswa */}
            <div className="glass-card rounded-3xl p-6 border border-white shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Award className="w-4 h-4 text-amberGold-500" />
                  <span>Lencana Keaktifan</span>
                </h4>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
                  Terkumpul
                </span>
              </div>

              <div className="space-y-3">
                {current.achievements.map((ach, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${ach.color}`}>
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
          <div className="lg:col-span-8 glass-card rounded-3xl p-6 sm:p-8 border border-white shadow-xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Capaian Nilai & Pemahaman per Mata Pelajaran
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Kombinasi hasil latihan mandiri, kehadiran modul, dan kuis online.
                </p>
              </div>
              <span className="text-xs font-bold text-brand-600 bg-brand-50 px-3 py-1 rounded-xl hidden sm:inline-block">
                Semester Berjalan
              </span>
            </div>

            <div className="space-y-5">
              {current.subjects.map((sub, idx) => (
                <div key={idx} className="space-y-2 p-3.5 rounded-2xl hover:bg-slate-50/80 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-800 text-sm">
                        {sub.name}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                        {sub.badge}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-500 font-semibold">
                      <span>Skor: <strong className="text-slate-900 font-bold">{sub.score}</strong>/100</span>
                      <span className="text-brand-600 font-bold">({sub.progress}% Tuntas)</span>
                    </div>
                  </div>

                  {/* Progress Bar with Gradient */}
                  <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden p-0.5">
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
              <a href="#materi" className="font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1">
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
