import React from 'react';
import { 
  Award, 
  Mail, 
  Clock, 
  Quote, 
  Sparkles, 
  CheckCircle2, 
  GraduationCap, 
  HeartHandshake,
  MessageSquare
} from 'lucide-react';
import { schoolData } from '../../data/schoolData';

export default function TeacherProfile() {
  const teacher = schoolData.teacherProfile;

  return (
    <section id="guru" className="py-16 md:py-20 bg-gradient-to-b from-slate-50 to-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-brand-50 text-brand-700 border border-brand-200 mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Dedikasi & Inovasi Pendidik</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Profil Guru & Pengembang Platform
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Di balik ruang digital interaktif ini, ada komitmen tulus tenaga pendidik untuk memajukan potensi anak didik.
          </p>
        </div>

        {/* Teacher Spotlight Showcase Card */}
        <div className="max-w-4xl mx-auto glass-card rounded-3xl p-6 sm:p-10 border border-white shadow-xl soft-shadow-hover relative overflow-hidden">
          
          {/* Subtle Background Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-200/30 rounded-full blur-3xl pointer-events-none -z-10"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Left: Avatar & Badges */}
            <div className="md:col-span-5 text-center flex flex-col items-center">
              <div className="relative group">
                <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-3xl overflow-hidden border-4 border-white shadow-xl ring-4 ring-brand-100/80">
                  <img
                    src={teacher.avatar}
                    alt={teacher.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="absolute -bottom-3 right-2 bg-mint-500 text-white p-2 rounded-2xl shadow-md border-2 border-white flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
              </div>

              <div className="mt-5 space-y-1">
                <h3 className="text-lg sm:text-xl font-black text-slate-900">
                  {teacher.name}
                </h3>
                <p className="text-xs font-bold text-brand-600">
                  {teacher.role}
                </p>
                <p className="text-xs text-slate-500">
                  {teacher.school}
                </p>
              </div>

              <span className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200">
                <Award className="w-3.5 h-3.5 text-amberGold-500" />
                <span>{teacher.experience}</span>
              </span>
            </div>

            {/* Right: Motivation Quote & Competencies */}
            <div className="md:col-span-7 space-y-5">
              
              {/* Quote Card */}
              <div className="p-5 rounded-2xl bg-brand-50/70 border border-brand-100 relative">
                <Quote className="w-8 h-8 text-brand-300 absolute -top-3 -left-2 rotate-180" />
                <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed pt-2 pl-3">
                  "{teacher.quote}"
                </p>
              </div>

              {/* Competencies Badges */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Keahlian & Fokus Pengembangan:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {teacher.competencies.map((comp, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-sm flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3 h-3 text-mint-500" />
                      <span>{comp}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Consultation Info */}
              <div className="pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-brand-600 flex-shrink-0" />
                  <span className="font-semibold text-slate-800">Email Resmi:</span>
                  <a href={`mailto:${teacher.contactEmail}`} className="text-brand-600 hover:underline">
                    {teacher.contactEmail}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-mint-600 flex-shrink-0" />
                  <span className="font-semibold text-slate-800">Waktu Konsultasi:</span>
                  <span>{teacher.officeHours}</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
