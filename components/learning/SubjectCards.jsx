import React, { useState } from 'react';
import {
  Atom,
  Calculator,
  Cpu,
  Languages,
  BookText,
  Globe,
  BookOpen,
  ChevronRight,
  ArrowRight,
  Film
} from 'lucide-react';
import { subjectsData } from '../../data/coursesData';
import MaterialModal from './MaterialModal';

const iconMap = {
  Atom: Atom,
  Calculator: Calculator,
  Cpu: Cpu,
  Languages: Languages,
  BookText: BookText,
  Globe: Globe,
};

export default function SubjectCards() {
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [selectedModule, setSelectedModule] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);

  const categories = ['Semua', 'Sains & Matematika', 'Bahasa', 'Teknologi', 'Sosial & Budaya'];

  const filteredSubjects = activeCategory === 'Semua'
    ? subjectsData
    : subjectsData.filter(s => s.category === activeCategory);

  const handleOpenModule = (subject, module) => {
    setSelectedSubject(subject);
    setSelectedModule(module);
  };

  return (
    <section id="materi" className="py-16 md:py-24 relative border-t border-slate-200/70 bg-white/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header: Split Alignment */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200/80 mb-3">
              <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
              <span>Pusat Materi Pelajaran Interaktif</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Pilih Mata Pelajaran Favoritmu
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
              Materi disusun ringkas, padat esensi, dan dilengkapi poin evaluasi agar kamu tidak perlu berlama-lama membaca teks yang menjemukan.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-teal-700 to-emerald-600 text-white shadow-md shadow-teal-700/20'
                    : 'bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-50 hover:border-teal-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Subjects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSubjects.map((sub) => {
            const Icon = iconMap[sub.icon] || BookOpen;
            return (
              <div
                key={sub.id}
                className="bg-white rounded-2xl p-6 border border-slate-200/70 shadow-sm hover:shadow-xl hover:shadow-teal-950/5 hover:border-teal-500/30 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Top Subtle Color Accent Bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${sub.color} opacity-90 group-hover:h-1.5 transition-all duration-300`}></div>

                <div>
                  {/* Top Badges */}
                  <div className="flex items-center justify-between mb-4 pt-1">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${sub.color} text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-300`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 border border-slate-200/70">
                      {sub.gradeLevel}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                    {sub.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                    {sub.description}
                  </p>

                  {/* Modules preview inside subject */}
                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                      Modul Tersedia ({sub.modules.length} Bab Unggulan):
                    </span>
                    <div className="space-y-1.5">
                      {sub.modules.map((mod) => (
                        <button
                          key={mod.id}
                          onClick={() => handleOpenModule(sub, mod)}
                          className="w-full text-left p-2.5 rounded-xl bg-slate-50/90 hover:bg-teal-50/70 border border-slate-200/60 hover:border-teal-300/80 transition-all flex items-center justify-between group/mod"
                        >
                          <div className="flex items-center gap-2 pr-2 min-w-0">
                            <span className="w-1.5 h-1.5 rounded-full bg-teal-600 flex-shrink-0"></span>
                            <span className="text-xs font-semibold text-slate-700 group-hover/mod:text-teal-800 truncate">
                              {mod.title}
                            </span>
                          </div>
                          <span className="text-[10px] font-bold text-teal-700 flex-shrink-0 flex items-center gap-1">
                            {mod.videoEmbedUrl && (
                              <span className="px-1.5 py-0.5 rounded-md bg-amber-100 text-amber-800 text-[9px] font-bold">
                                Video
                              </span>
                            )}
                            <span>Buka</span>
                            <ChevronRight className="w-3 h-3 group-hover/mod:translate-x-0.5 transition-transform" />
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Card Footer */}
                <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">
                    Total {sub.totalModules} Modul Digital
                  </span>
                  <div className="flex items-center gap-2">
                    {(sub.id === 'ipa' || sub.id === 'matematika') && (
                      <a
                        href="#video"
                        className="font-bold text-amber-800 hover:text-amber-900 flex items-center gap-1 text-[11px] bg-amber-50 hover:bg-amber-100 px-2.5 py-1 rounded-xl border border-amber-200 transition-colors"
                      >
                        <Film className="w-3 h-3 text-amber-600" />
                        <span>Video</span>
                      </a>
                    )}
                    <button
                      onClick={() => handleOpenModule(sub, sub.modules[0])}
                      className="font-bold text-teal-700 hover:text-teal-800 flex items-center gap-1 group/btn"
                    >
                      <span>Mulai Belajar</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Reader Modal */}
      {selectedModule && (
        <MaterialModal
          module={selectedModule}
          subject={selectedSubject}
          onClose={() => {
            setSelectedModule(null);
            setSelectedSubject(null);
          }}
        />
      )}
    </section>
  );
}
