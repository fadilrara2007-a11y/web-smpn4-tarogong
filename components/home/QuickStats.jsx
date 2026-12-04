import React from 'react';
import { Users, GraduationCap, BookOpen, Sparkles } from 'lucide-react';
import { schoolData } from '../../data/schoolData';

const iconMap = {
  Users: Users,
  GraduationCap: GraduationCap,
  BookOpen: BookOpen,
  Sparkles: Sparkles,
};

export default function QuickStats() {
  return (
    <section className="py-6 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-200/70 shadow-sm overflow-hidden">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200/70">
            {schoolData.stats.map((stat, index) => {
              const Icon = iconMap[stat.icon] || Sparkles;
              const isHighlight = index === 3;
              return (
                <div
                  key={index}
                  className={`p-5 sm:p-6 group transition-all duration-300 hover:bg-slate-50/70 flex flex-col justify-between ${
                    index % 2 === 1 ? 'border-l lg:border-l-0 border-slate-200/70' : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-3.5">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                        isHighlight
                          ? 'bg-amber-50 text-amber-600 group-hover:bg-amber-500 group-hover:text-white'
                          : 'bg-teal-50 text-teal-700 group-hover:bg-teal-700 group-hover:text-white'
                      }`}
                    >
                      <Icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <span className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200/60">
                      Terverifikasi
                    </span>
                  </div>

                  <div>
                    <div className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight tabular-nums group-hover:text-teal-700 transition-colors">
                      {stat.value}
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-800 mt-1">
                      {stat.label}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 leading-relaxed line-clamp-1">
                      {stat.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
