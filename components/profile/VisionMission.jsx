import React, { useState } from 'react';
import {
  Compass,
  Target,
  Sparkles,
  HeartHandshake,
  Brain,
  Lightbulb,
  Monitor,
  Laptop,
  BookMarked,
  Wifi,
  CheckCircle,
  Building2,
  ShieldCheck
} from 'lucide-react';
import { schoolData } from '../../data/schoolData';

const valueIcons = {
  HeartHandshake: HeartHandshake,
  Brain: Brain,
  Lightbulb: Lightbulb,
  Compass: Compass,
};

const facilityIcons = {
  Monitor: Monitor,
  Laptop: Laptop,
  BookMarked: BookMarked,
  Wifi: Wifi,
};

export default function VisionMission() {
  const [activeTab, setActiveTab] = useState('visi-misi');

  return (
    <section id="profil" className="py-16 md:py-24 bg-white/75 border-t border-slate-200/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Editorial Split Header + Segmented Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200/80 mb-3">
              <Building2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Mengenal Lebih Dekat Almamater Tercinta</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Profil & Landasan Nilai SMPN 4 Tarogong Kidul
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
              Menumbuhkan generasi pelajar Pancasila yang tangguh, berakhlak mulia, cerdas bernalar kritis,
              dan siap menjadi insan berprestasi di kancah nasional maupun global.
            </p>
          </div>

          {/* Interactive Profile Tabs */}
          <div className="flex items-center gap-1.5 p-1.5 bg-slate-100/90 border border-slate-200/70 rounded-2xl w-full lg:w-auto lg:min-w-[430px]">
            <button
              onClick={() => setActiveTab('visi-misi')}
              className={`flex-1 py-2.5 px-3.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 whitespace-nowrap ${
                activeTab === 'visi-misi'
                  ? 'bg-gradient-to-r from-teal-700 to-emerald-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              Visi & 5 Misi Utama
            </button>
            <button
              onClick={() => setActiveTab('nilai')}
              className={`flex-1 py-2.5 px-3.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 whitespace-nowrap ${
                activeTab === 'nilai'
                  ? 'bg-gradient-to-r from-teal-700 to-emerald-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              4 Nilai Karakter
            </button>
            <button
              onClick={() => setActiveTab('fasilitas')}
              className={`flex-1 py-2.5 px-3.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 whitespace-nowrap ${
                activeTab === 'fasilitas'
                  ? 'bg-gradient-to-r from-teal-700 to-emerald-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              Fasilitas Digital
            </button>
          </div>
        </div>

        {/* Tab 1: Visi & Misi */}
        {activeTab === 'visi-misi' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch animate-in fade-in duration-300">
            {/* Visi Monolith Dark Emerald Card */}
            <div className="lg:col-span-5 rounded-2xl p-7 sm:p-8 bg-gradient-to-br from-teal-900 via-emerald-900 to-slate-900 text-white shadow-elevated relative overflow-hidden flex flex-col justify-between">
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-400/15 rounded-full blur-2xl pointer-events-none"></div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-amber-400/10 rounded-full blur-2xl pointer-events-none"></div>

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 text-amber-300 flex items-center justify-center">
                    <Target className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-200 bg-emerald-500/20 border border-emerald-400/30 px-3 py-1 rounded-full">
                    Visi Sekolah
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug tracking-tight">
                  "{schoolData.vision}"
                </h3>
              </div>

              <p className="relative z-10 text-xs sm:text-[13px] text-teal-100/80 mt-6 pt-5 border-t border-white/15 leading-relaxed">
                Visi ini menjadi kompas seluruh civitas akademika PATARKID dalam menghadirkan ekosistem belajar yang ramah anak, aman, dan berdaya saing tinggi.
              </p>
            </div>

            {/* Misi List */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/70 shadow-sm space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-200/70 text-teal-700 flex items-center justify-center">
                    <Compass className="w-4 h-4" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Misi Strategis SMPN 4 Tarogong Kidul
                  </h3>
                </div>
                <span className="text-[11px] font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                  5 Pilar Utama
                </span>
              </div>

              <div className="space-y-3">
                {schoolData.mission.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50/80 hover:bg-teal-50/40 hover:shadow-sm border border-slate-200/60 hover:border-teal-200 transition-all duration-200"
                  >
                    <div className="w-7 h-7 rounded-xl bg-teal-700 text-white flex-shrink-0 flex items-center justify-center text-xs font-extrabold mt-0.5 shadow-xs">
                      {idx + 1}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: 4 Nilai Utama */}
        {activeTab === 'nilai' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in duration-300">
            {schoolData.coreValues.map((val, idx) => {
              const Icon = valueIcons[val.icon] || Sparkles;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-slate-200/70 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${val.color} text-white flex items-center justify-center mb-4 shadow-md`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-base font-bold text-slate-900">
                      {val.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-slate-600 mt-2.5 leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-bold text-teal-700">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Karakter Pelajar Pancasila</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Tab 3: Fasilitas Digital */}
        {activeTab === 'fasilitas' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in duration-300">
            {schoolData.facilities.map((fac, idx) => {
              const Icon = facilityIcons[fac.icon] || Monitor;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-slate-200/70 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200/70 text-teal-700 flex items-center justify-center">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                        {fac.tag}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-slate-900">
                      {fac.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-slate-600 mt-2 leading-relaxed">
                      {fac.desc}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Siap Digunakan Siswa</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
}
