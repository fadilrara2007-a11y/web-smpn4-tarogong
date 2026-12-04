import React, { useState } from 'react';
import {
  Instagram,
  Youtube,
  MessageCircle,
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  Share2
} from 'lucide-react';
import { schoolData } from '../../data/schoolData';
import logoSchool from '../../assets/logo-smpn4.png';

const socialIcons = {
  Instagram: Instagram,
  Youtube: Youtube,
  MessageCircle: MessageCircle,
};

export default function SocialHub() {
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [studentMessage, setStudentMessage] = useState('');

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    if (!studentName.trim() || !studentMessage.trim()) return;
    setFeedbackSent(true);
    setTimeout(() => {
      setStudentName('');
      setStudentMessage('');
    }, 1000);
  };

  return (
    <section id="kontak" className="py-16 md:py-24 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white relative overflow-hidden">

      {/* Background Accent Gradients */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-600/15 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-white/10 text-amber-300 border border-white/10 mb-3">
            <Share2 className="w-3.5 h-3.5" />
            <span>Kanal Komunikasi & Media Sosial Resmi</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Terhubung dengan SMPN 4 Tarogong Kidul
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
            Ikuti kabar prestasi terbaru, video praktikum edukatif, dan layanan konsultasi belajar langsung.
          </p>
        </div>

        {/* 3 Interactive Social Media Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {schoolData.socials.map((soc, idx) => {
            const Icon = socialIcons[soc.icon] || MessageCircle;
            return (
              <a
                key={idx}
                href={soc.url}
                target="_blank"
                rel="noreferrer"
                className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-teal-400/50 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 group-hover:bg-teal-600 group-hover:text-white text-emerald-300 flex items-center justify-center transition-colors duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                  </div>

                  <span className="text-[11px] font-bold text-amber-400 tracking-wider uppercase">
                    {soc.platform}
                  </span>
                  <h3 className="font-display text-lg font-bold text-white mt-1">
                    {soc.handle}
                  </h3>
                  <p className="text-xs text-slate-300/85 mt-2 leading-relaxed">
                    {soc.desc}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-white/10 flex items-center text-xs font-bold text-emerald-300 group-hover:text-emerald-200">
                  <span>Kunjungi Saluran</span>
                  <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </a>
            );
          })}
        </div>

        {/* Bottom Split: School Address & Interactive Student Feedback Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-10">

          {/* Left: Address & School Identity */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="h-12 w-12 rounded-2xl bg-white p-1.5 flex items-center justify-center shadow-xs flex-shrink-0">
                <img
                  src={logoSchool}
                  alt="Logo SMPN 4 Tarogong Kidul"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-teal-500/20 text-emerald-300 border border-emerald-500/30 uppercase tracking-wider">
                  Kampus Resmi
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white mt-1">
                  SMP Negeri 4 Tarogong Kidul
                </h3>
              </div>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>{schoolData.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-teal-400 flex-shrink-0" />
                <span>Telepon: (0262) 234-567 • Layanan Siswa: +62 821-4455-4004</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-amber-400 flex-shrink-0" />
                <span>Email Resmi: info@smpn4tarogongkidul.sch.id</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold flex-shrink-0">
                ✓
              </div>
              <p className="text-xs text-slate-300">
                Jam operasional sekolah: Senin - Jumat, pukul 07.30 - 15.00 WIB.
              </p>
            </div>
          </div>

          {/* Right: Interactive Student Message / Suggestion Form */}
          <div className="lg:col-span-6 bg-slate-950/60 p-6 sm:p-7 rounded-2xl border border-white/10">
            <h4 className="font-display text-base font-bold text-white mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Pojok Aspirasi & Pertanyaan Siswa</span>
            </h4>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Ada materi pelajaran yang ingin ditambahkan atau kendala belajar mandiri? Sampaikan langsung di sini!
            </p>

            {feedbackSent ? (
              <div className="p-5 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 text-center space-y-2 animate-in zoom-in-95">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h5 className="font-display font-bold text-sm">Pesanmu Berhasil Terkirim!</h5>
                <p className="text-xs text-emerald-300">Terima kasih atas aspirasimu untuk kemajuan pembelajaran PATARKID.</p>
                <button
                  onClick={() => setFeedbackSent(false)}
                  className="mt-2 text-xs font-bold text-white bg-emerald-700 px-4 py-2 rounded-xl hover:bg-emerald-600 transition-colors"
                >
                  Kirim Pesan Lainnya
                </button>
              </div>
            ) : (
              <form onSubmit={handleFeedbackSubmit} className="space-y-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                    Nama Siswa / Kelas
                  </label>
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Contoh: Aulia Zahra (Kelas 8-B)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                    Pesan / Saran Belajar
                  </label>
                  <textarea
                    required
                    rows="3"
                    value={studentMessage}
                    onChange={(e) => setStudentMessage(e.target.value)}
                    placeholder="Tuliskan saran modul baru, soal kuis, atau pertanyaan materi..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700/80 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-600 hover:from-teal-600 hover:to-emerald-500 transition-all shadow-md shadow-teal-900/40 active:scale-[0.99]"
                >
                  <Send className="w-4 h-4" />
                  <span>Kirimkan Aspirasi Belajar</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
