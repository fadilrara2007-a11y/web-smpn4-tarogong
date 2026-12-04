import React from 'react';
import {
  GraduationCap,
  Sparkles,
  CheckCircle2,
  Building2,
  Quote,
  Users
} from 'lucide-react';
import { schoolData } from '../../data/schoolData';

// Import foto resmi kelima pengembang dari src/assets/ menggunakan path relatif valid
import fotoAziz from '../../assets/muhammad-abdul-aziz.png';
import fotoSalma from '../../assets/neng-salma.png';
import fotoCinta from '../../assets/cintanazwa-shafira.png';
import fotoRizki from '../../assets/rizki-husni-mubarok.png';
import fotoFadilah from '../../assets/muhammad-fadilah.png';

export default function TeacherProfile() {
  const photoMap = {
    '26572013030': fotoAziz,
    '26572013016': fotoSalma,
    '26572014006': fotoCinta,
    '26572013033': fotoRizki,
    '26572014003': fotoFadilah,
  };

  const developers = (schoolData.developersTeam || []).map((dev) => ({
    ...dev,
    photo: photoMap[dev.nim] || fotoAziz,
  }));

  return (
    <section id="guru" className="py-16 md:py-24 bg-white/80 relative overflow-hidden border-t border-slate-200/70">

      {/* Background Decorative Blur Blobs */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-amber-200/20 rounded-full blur-3xl pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-teal-50 text-teal-800 border border-teal-200/90 mb-3">
            <GraduationCap className="w-4 h-4 text-teal-700" />
            <span>Karya Kolaborasi Mahasiswa & Sekolah</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Profil Tim Pengembang Website
          </h2>

          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
            Platform pembelajaran interaktif SMPN 4 Tarogong Kidul ini dirancang dan dikembangkan dengan dedikasi penuh oleh{' '}
            <strong className="text-teal-800 font-bold">Mahasiswa Institut Pendidikan Indonesia</strong> untuk menghadirkan media belajar mandiri yang modern, adaptif, dan menyenangkan bagi siswa.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white border border-slate-200/80 text-slate-700 shadow-xs">
              <Building2 className="w-3.5 h-3.5 text-teal-700" />
              <span>Institut Pendidikan Indonesia (IPI)</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-50 border border-emerald-200 text-emerald-800 shadow-xs">
              <Users className="w-3.5 h-3.5 text-emerald-600" />
              <span>5 Anggota Tim Pengembang</span>
            </span>
          </div>
        </div>

        {/* 5 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {developers.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-2xl p-4 border border-slate-200/70 shadow-sm hover:shadow-xl hover:shadow-teal-950/5 hover:border-teal-500/30 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Top Accent Gradient Bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-700 via-emerald-500 to-amber-500 opacity-85 group-hover:h-1.5 transition-all duration-300"></div>

              <div>
                {/* Frame Foto 3:4 dengan object-cover object-top */}
                <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden border border-slate-200/80 bg-slate-100 mt-1">
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />

                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/75 via-slate-950/30 to-transparent pointer-events-none"></div>

                  {/* Verified Badge */}
                  <div className="absolute top-2.5 right-2.5 bg-emerald-500 text-white p-1 rounded-full shadow-md border-2 border-white flex items-center justify-center">
                    <CheckCircle2 className="w-3 h-3" />
                  </div>

                  {/* Role Tag */}
                  <div className="absolute bottom-2 left-2 right-2">
                    <span className="inline-block px-2 py-0.5 rounded-lg text-[10px] font-bold bg-slate-950/75 text-white backdrop-blur-md border border-white/15 truncate max-w-full">
                      {member.role || 'Pengembang'}
                    </span>
                  </div>
                </div>

                {/* Info Anggota */}
                <div className="mt-4 space-y-2">
                  <h3 className="font-display text-sm font-bold text-slate-900 group-hover:text-teal-700 transition-colors leading-snug line-clamp-2 min-h-[2.3rem]">
                    {member.name}
                  </h3>

                  {/* Badge NIM */}
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-teal-50 border border-teal-200/80 text-teal-800 text-[11px] font-mono font-bold">
                    <span>NIM:</span>
                    <span>{member.nim}</span>
                  </div>

                  {/* Asal Institusi */}
                  <div className="pt-0.5 flex items-center gap-1.5 text-[11px] text-slate-600 font-medium">
                    <Building2 className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                    <span className="truncate">{member.institution}</span>
                  </div>
                </div>
              </div>

              {/* Card Footer Pill */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[10px]">
                <span className="font-bold text-teal-700">Mahasiswa Pengembang</span>
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              </div>
            </div>
          ))}
        </div>

        {/* Kotak Kutipan & Penghargaan Kolaborasi Kampus-Sekolah */}
        <div className="mt-12 bg-gradient-to-r from-teal-50/80 via-white to-amber-50/70 rounded-2xl p-6 sm:p-8 border border-slate-200/70 shadow-sm max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-700 to-emerald-600 text-white flex items-center justify-center flex-shrink-0 shadow-md shadow-teal-700/20">
              <Quote className="w-7 h-7 text-white rotate-180" />
            </div>
            <div className="space-y-1.5 flex-1">
              <h4 className="font-display text-sm sm:text-base font-extrabold text-slate-900">
                Kolaborasi Institut Pendidikan Indonesia & SMPN 4 Tarogong Kidul
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 italic leading-relaxed">
                "{schoolData.collaborationQuote || 'Platform pembelajaran digital interaktif ini dirancang dan dikembangkan sebagai wujud kontribusi nyata Mahasiswa Institut Pendidikan Indonesia dalam memajukan kualitas edukasi digital serta mendukung merdeka belajar di SMPN 4 Tarogong Kidul.'}"
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
