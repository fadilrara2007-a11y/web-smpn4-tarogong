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
    <section className="py-8 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {schoolData.stats.map((stat, index) => {
            const Icon = iconMap[stat.icon] || Sparkles;
            return (
              <div
                key={index}
                className="glass-card rounded-2xl p-5 sm:p-6 soft-shadow-hover border border-white/80 group flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-12 h-12 rounded-2xl bg-brand-50 group-hover:bg-brand-600 group-hover:text-white text-brand-600 flex items-center justify-center transition-all duration-300">
                    <Icon className="w-6 h-6 transition-transform group-hover:scale-110" />
                  </div>
                  <span className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
                    Terverifikasi
                  </span>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 group-hover:text-brand-600 transition-colors">
                    {stat.value}
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-700 mt-0.5">
                    {stat.label}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-slate-500 mt-1 line-clamp-1">
                    {stat.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
