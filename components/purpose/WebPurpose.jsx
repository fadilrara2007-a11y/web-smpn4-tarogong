import React, { useState } from 'react';
import {
  Clock,
  Target,
  Sparkles,
  Check,
  X,
  Lightbulb
} from 'lucide-react';
import { schoolData } from '../../data/schoolData';

const purposeIcons = {
  Clock: Clock,
  Target: Target,
  Sparkles: Sparkles,
};

export default function WebPurpose() {
  const [selectedPillar, setSelectedPillar] = useState(schoolData.webPurposes[0].id);

  const activeData = schoolData.webPurposes.find(p => p.id === selectedPillar) || schoolData.webPurposes[0];

  return (
    <section id="tujuan" className="py-16 md:py-24 relative overflow-hidden border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200/80 mb-3">
            <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
            <span>Transformasi Digital Pendidikan SMP</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Mengapa Platform Belajar Ini Hadir?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
            Menjawab tantangan generasi muda masa kini dengan mengubah proses belajar konvensional yang kaku
            menjadi pengalaman digital yang mandiri, menyenangkan, dan berdaya guna nyata.
          </p>
        </div>

        {/* Asymmetric 12-Col Interactive Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">

          {/* Left Column (5 Cols): Vertical Interactive Pillar Selector */}
          <div className="lg:col-span-5 flex flex-col gap-4 justify-between">
            {schoolData.webPurposes.map((p) => {
              const Icon = purposeIcons[p.icon] || Sparkles;
              const isSelected = selectedPillar === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setSelectedPillar(p.id)}
                  className={`text-left p-5 sm:p-6 rounded-2xl transition-all duration-300 border flex-1 flex flex-col justify-between ${
                    isSelected
                      ? 'bg-gradient-to-br from-teal-800 via-teal-900 to-slate-900 text-white shadow-xl shadow-teal-900/15 border-teal-700 -translate-y-0.5'
                      : 'bg-white text-slate-800 border-slate-200/70 shadow-sm hover:shadow-lg hover:border-teal-300 hover:-translate-y-0.5'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3.5">
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center ${
                          isSelected
                            ? 'bg-white/10 text-amber-300 border border-white/15'
                            : 'bg-teal-50 text-teal-700 border border-teal-200/70'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                          isSelected
                            ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/30'
                            : 'bg-slate-100 text-slate-600 border border-slate-200/70'
                        }`}
                      >
                        {p.badge}
                      </span>
                    </div>

                    <h3 className={`font-display text-base sm:text-lg font-bold leading-snug ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                      {p.title}
                    </h3>
                    <p className={`text-xs mt-1.5 leading-relaxed ${isSelected ? 'text-teal-100/80' : 'text-slate-500'}`}>
                      {p.subtitle}
                    </p>
                  </div>

                  <div
                    className={`mt-4 pt-3 border-t text-xs font-bold flex items-center justify-between ${
                      isSelected ? 'border-white/10 text-emerald-300' : 'border-slate-100 text-teal-700'
                    }`}
                  >
                    <span>{isSelected ? 'Sedang Ditinjau' : 'Klik untuk Telusuri Detail'}</span>
                    <span>→</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column (7 Cols): Spotlight Detail & Comparison */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/70 shadow-sm flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-800 bg-teal-50 border border-teal-200 px-3 py-1 rounded-full">
                  Fokus Solusi Edukatif
                </span>
                <span className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
                  {activeData.badge}
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold text-slate-900 leading-snug">
                {activeData.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {activeData.description}
              </p>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-2">
                <h4 className="text-xs font-bold text-teal-900 uppercase tracking-wide">
                  Dampak Langsung untuk Siswa:
                </h4>
                <ul className="text-xs sm:text-[13px] text-slate-700 space-y-1.5">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-600 mt-1.5 flex-shrink-0"></span>
                    <span>Siswa tidak lagi merasa tertinggal materi saat berhalangan hadir di kelas fisik.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-600 mt-1.5 flex-shrink-0"></span>
                    <span>Membiasakan literasi digital mandiri tanpa distraksi media sosial negatif.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-600 mt-1.5 flex-shrink-0"></span>
                    <span>Latihan berulang kali tanpa rasa takut salah atau dihakimi.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Comparison Matrix: Sebelum vs Sesudah */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-2xl bg-rose-50/60 border border-rose-200/70 space-y-3">
                <div className="flex items-center gap-2 text-rose-700 font-bold text-xs uppercase tracking-wide">
                  <div className="w-6 h-6 rounded-lg bg-rose-100 flex items-center justify-center">
                    <X className="w-3.5 h-3.5 text-rose-600" />
                  </div>
                  <span>Media Belajar Lama</span>
                </div>
                <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="text-rose-500 font-bold">•</span>
                    <span>Hanya bersumber dari buku cetak tebal yang jarang dibuka di rumah.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-500 font-bold">•</span>
                    <span>Hasil ulangan/tugas baru diketahui berminggu-minggu kemudian.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-500 font-bold">•</span>
                    <span>Tampilan teks membosankan tanpa simulasi atau visual interaktif.</span>
                  </li>
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200/90 space-y-3">
                <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs uppercase tracking-wide">
                  <div className="w-6 h-6 rounded-lg bg-emerald-100 flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                  </div>
                  <span>Platform Belajar PATARKID</span>
                </div>
                <ul className="space-y-2 text-xs text-slate-700 font-medium leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>Rangkuman materi to-the-point ramah gawai ponsel siswa.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>Nilai kuis keluar instan dilengkapi pembahasan kunci jawaban.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>Dilengkapi fitur lencana prestasi, tracker progres, dan kuis seru.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
