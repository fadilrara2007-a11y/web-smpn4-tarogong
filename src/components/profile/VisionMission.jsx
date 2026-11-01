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
    <section id="profil" className="py-16 bg-slate-50/70 border-t border-slate-200/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-mint-50 text-mint-800 border border-mint-200 mb-3">
            <Building2 className="w-3.5 h-3.5" />
            <span>Mengenal Lebih Dekat Almamater Tercinta</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Profil & Landasan Nilai SMPN 4 Tarogong Kidul
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
            Menumbuhkan generasi pelajar Pancasila yang tangguh, berakhlak mulia, cerdas bernalar kritis, 
            dan siap menjadi insan berprestasi di kancah nasional maupun global.
          </p>

          {/* Interactive Profile Tabs */}
          <div className="flex items-center justify-center gap-2 mt-8 p-1.5 bg-slate-200/70 rounded-2xl max-w-md mx-auto">
            <button
              onClick={() => setActiveTab('visi-misi')}
              className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                activeTab === 'visi-misi'
                  ? 'bg-white text-brand-700 shadow-md shadow-brand-900/5'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Visi & 5 Misi Utama
            </button>
            <button
              onClick={() => setActiveTab('nilai')}
              className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                activeTab === 'nilai'
                  ? 'bg-white text-brand-700 shadow-md shadow-brand-900/5'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              4 Nilai Karakter
            </button>
            <button
              onClick={() => setActiveTab('fasilitas')}
              className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                activeTab === 'fasilitas'
                  ? 'bg-white text-brand-700 shadow-md shadow-brand-900/5'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Fasilitas Digital
            </button>
          </div>
        </div>

        {/* Tab 1: Visi & Misi */}
        {activeTab === 'visi-misi' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-in fade-in duration-300">
            {/* Visi Card */}
            <div className="lg:col-span-5 glass-card rounded-3xl p-7 border border-brand-100 shadow-xl relative overflow-hidden bg-gradient-to-br from-white via-brand-50/30 to-mint-50/20">
              <div className="w-12 h-12 rounded-2xl bg-brand-600 text-white flex items-center justify-center mb-5 shadow-lg shadow-brand-500/20">
                <Target className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-700 bg-brand-100/80 px-2.5 py-1 rounded-md">
                Visi Sekolah
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-4 leading-snug">
                "{schoolData.vision}"
              </h3>
              <p className="text-xs text-slate-500 mt-4 pt-4 border-t border-slate-200/80 leading-relaxed">
                Visi ini menjadi kompas seluruh civitas akademika PATARKID dalam menghadirkan ekosistem belajar yang ramah anak, aman, dan berdaya saing tinggi.
              </p>
            </div>

            {/* Misi List */}
            <div className="lg:col-span-7 glass-card rounded-3xl p-7 border border-white shadow-xl space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-xl bg-mint-100 text-mint-700 flex items-center justify-center">
                  <Compass className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  Misi Strategis SMPN 4 Tarogong Kidul
                </h3>
              </div>

              <div className="space-y-3">
                {schoolData.mission.map((item, idx) => (
                  <div 
                    key={idx}
                    className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50/80 hover:bg-white hover:shadow-sm border border-slate-200/60 transition-all duration-200"
                  >
                    <div className="w-6 h-6 rounded-full bg-brand-100 text-brand-700 flex-shrink-0 flex items-center justify-center text-xs font-extrabold mt-0.5">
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
                  className="glass-card rounded-3xl p-6 soft-shadow-hover border border-white flex flex-col justify-between"
                >
                  <div>
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${val.color} text-white flex items-center justify-center mb-4 shadow-md`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">
                      {val.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-bold text-brand-700">
                    <ShieldCheck className="w-3.5 h-3.5 text-brand-600" />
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
                  className="glass-card rounded-3xl p-6 soft-shadow-hover border border-white flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-mint-100 text-mint-800">
                        {fac.tag}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900">
                      {fac.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                      {fac.desc}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                    <CheckCircle className="w-3.5 h-3.5 text-mint-600" />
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
