import React, { useState } from 'react';
import { 
  Clock, 
  Target, 
  Sparkles, 
  Check, 
  X, 
  ArrowRight, 
  Laptop, 
  Lightbulb,
  Award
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
    <section id="tujuan" className="py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 mb-3">
            <Lightbulb className="w-3.5 h-3.5" />
            <span>Transformasi Digital Pendidikan SMP</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Mengapa Platform Belajar Ini Hadir?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
            Menjawab tantangan generasi muda masa kini dengan mengubah proses belajar konvensional yang kaku 
            menjadi pengalaman digital yang mandiri, menyenangkan, dan berdaya guna nyata.
          </p>
        </div>

        {/* 3 Pillars Selector Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {schoolData.webPurposes.map((p) => {
            const Icon = purposeIcons[p.icon] || Sparkles;
            const isSelected = selectedPillar === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setSelectedPillar(p.id)}
                className={`text-left p-6 rounded-3xl transition-all duration-300 border flex flex-col justify-between ${
                  isSelected
                    ? 'bg-gradient-to-br from-brand-900 to-navy-900 text-white shadow-xl shadow-brand-900/20 border-brand-700 -translate-y-1'
                    : 'glass-card text-slate-800 border-white/80 hover:bg-white hover:border-brand-200 hover:-translate-y-0.5'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      isSelected ? 'bg-white/10 text-mint-300' : 'bg-brand-50 text-brand-600'
                    }`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                      isSelected ? 'bg-mint-500/20 text-mint-300 border border-mint-500/30' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {p.badge}
                    </span>
                  </div>

                  <h3 className={`text-lg font-bold ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                    {p.title}
                  </h3>
                  <p className={`text-xs mt-2 leading-relaxed ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                    {p.subtitle}
                  </p>
                </div>

                <div className={`mt-6 pt-3 border-t text-xs font-bold flex items-center gap-1 ${
                  isSelected ? 'border-white/10 text-mint-400' : 'border-slate-100 text-brand-600'
                }`}>
                  <span>{isSelected ? 'Sedang Ditinjau' : 'Klik untuk Telusuri Detail'}</span>
                  <span>→</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Comparison Spotlight (Model Konvensional vs Web PATARKID) */}
        <div className="glass-card rounded-3xl p-6 sm:p-10 border border-white shadow-xl bg-gradient-to-br from-white via-slate-50/50 to-blue-50/20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left explanation */}
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-700 bg-brand-100 px-3 py-1 rounded-full">
                Fokus Solusi Edukatif
              </span>
              <h3 className="text-2xl font-bold text-slate-900">
                {activeData.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-normal">
                {activeData.description}
              </p>
              
              <div className="p-4 rounded-2xl bg-brand-50/80 border border-brand-100 space-y-2">
                <h4 className="text-xs font-bold text-brand-900 uppercase tracking-wide">
                  Dampak Langsung untuk Siswa:
                </h4>
                <ul className="text-xs text-slate-700 space-y-1.5 list-disc list-inside">
                  <li>Siswa tidak lagi merasa tertinggal materi saat berhalangan hadir di kelas fisik.</li>
                  <li>Membiasakan literasi digital mandiri tanpa distraksi media sosial negatif.</li>
                  <li>Latihan berulang kali tanpa rasa takut salah atau dihakimi.</li>
                </ul>
              </div>
            </div>

            {/* Right Comparison Box: Sebelum vs Sesudah */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Cara Lama (Konvensional) */}
              <div className="p-5 rounded-2xl bg-rose-50/60 border border-rose-100 space-y-3">
                <div className="flex items-center gap-2 text-rose-700 font-bold text-xs uppercase tracking-wide">
                  <X className="w-4 h-4 text-rose-500" />
                  <span>Media Belajar Lama</span>
                </div>
                <ul className="space-y-2 text-xs text-slate-600">
                  <li className="flex items-start gap-1.5">
                    <span className="text-rose-500 font-bold">•</span>
                    <span>Hanya bersumber dari buku cetak tebal yang jarang dibuka di rumah.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-rose-500 font-bold">•</span>
                    <span>Hasil ulangan/tugas baru diketahui berminggu-minggu kemudian.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-rose-500 font-bold">•</span>
                    <span>Tampilan teks membosankan tanpa simulasi atau visual interaktif.</span>
                  </li>
                </ul>
              </div>

              {/* Cara Baru (Web PATARKID) */}
              <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-3">
                <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs uppercase tracking-wide">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Platform Belajar PATARKID</span>
                </div>
                <ul className="space-y-2 text-xs text-slate-700 font-medium">
                  <li className="flex items-start gap-1.5">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>Rangkuman materi to-the-point ramah gawai ponsel siswa.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>Nilai kuis keluar instan dilengkapi pembahasan kunci jawaban.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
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
