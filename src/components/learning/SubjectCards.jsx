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
  Layers, 
  Sparkles,
  ArrowRight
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
    <section id="materi" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-mint-50 text-mint-800 border border-mint-200 mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Pusat Materi Pelajaran Interaktif</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Pilih Mata Pelajaran Favoritmu
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
            Materi disusun ringkas, padat esensi, dan dilengkapi poin evaluasi agar kamu tidak perlu berlama-lama membaca teks yang menjemukan.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-600/20 scale-105'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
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
                className="glass-card rounded-3xl p-6 soft-shadow-hover border border-white flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Top Subtle Color Accent Bar */}
                <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${sub.color}`}></div>

                <div>
                  {/* Top Badges */}
                  <div className="flex items-center justify-between mb-4 pt-1">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${sub.color} text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                      {sub.gradeLevel}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-600 transition-colors">
                    {sub.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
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
                          className="w-full text-left p-2.5 rounded-xl bg-slate-50 hover:bg-brand-50 border border-slate-100 hover:border-brand-200 transition-all flex items-center justify-between group/mod"
                        >
                          <div className="flex items-center gap-2 pr-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-500"></span>
                            <span className="text-xs font-semibold text-slate-700 group-hover/mod:text-brand-700 line-clamp-1">
                              {mod.title}
                            </span>
                          </div>
                          <span className="text-[10px] font-bold text-brand-600 flex-shrink-0 flex items-center gap-0.5">
                            Baca <ChevronRight className="w-3 h-3" />
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Card Footer */}
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium">
                    Total {sub.totalModules} Modul Digital
                  </span>
                  <button
                    onClick={() => handleOpenModule(sub, sub.modules[0])}
                    className="font-bold text-brand-600 hover:text-brand-800 flex items-center gap-1"
                  >
                    <span>Mulai Belajar</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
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
