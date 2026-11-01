import React from 'react';
import { 
  BookOpen, 
  HelpCircle, 
  LineChart, 
  UserCheck, 
  ArrowUpRight 
} from 'lucide-react';

export default function FeatureShortcuts() {
  const shortcuts = [
    {
      title: "Bank Modul Materi",
      desc: "Rangkuman bab IPA, Matematika, Informatika & Bahasa tersaji ringkas dan mudah dipahami.",
      icon: BookOpen,
      href: "#materi",
      badge: "Materi Lengkap",
      color: "from-blue-600 to-brand-700",
      iconBg: "bg-blue-50 text-brand-600"
    },
    {
      title: "Kuis Pilihan Ganda",
      desc: "Uji daya ingat dan pemahaman dengan kuis interaktif berwaktu & skor langsung.",
      icon: HelpCircle,
      href: "#kuis",
      badge: "Tantangan Kuis",
      color: "from-amber-500 to-orange-600",
      iconBg: "bg-amber-50 text-amber-600"
    },
    {
      title: "Dashboard Evaluasi",
      desc: "Lihat visualisasi progres belajar per mapel, target nilai, dan capaian lencana.",
      icon: LineChart,
      href: "#evaluasi",
      badge: "Capaian Siswa",
      color: "from-emerald-500 to-teal-600",
      iconBg: "bg-emerald-50 text-emerald-600"
    },
    {
      title: "Konsultasi Guru",
      desc: "Kenali profil pengembang materi dan ajukan pertanyaan seputar tugas sekolah.",
      icon: UserCheck,
      href: "#guru",
      badge: "Tanya Guru",
      color: "from-purple-500 to-indigo-600",
      iconBg: "bg-purple-50 text-purple-600"
    }
  ];

  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-brand-50 text-brand-700 border border-brand-100 mb-2">
              <span>Shortcut Cepat Belajar</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Akses Langsung ke Fitur Utama
            </h2>
          </div>
          <p className="text-slate-500 text-sm mt-2 md:mt-0 max-w-md">
            Pilih jalur belajarmu hari ini. Mau membaca rangkuman teori, uji nyali kuis, atau cek rekapan progres?
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {shortcuts.map((item, idx) => {
            const Icon = item.icon;
            return (
              <a
                key={idx}
                href={item.href}
                className="group glass-card rounded-2xl p-6 soft-shadow-hover border border-white/80 flex flex-col justify-between relative overflow-hidden"
              >
                {/* Top Subtle Border Accent */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.color} opacity-80 group-hover:h-1.5 transition-all duration-300`}></div>
                
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-2xl ${item.iconBg} flex items-center justify-center transition-transform group-hover:scale-110 duration-300`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-600 transition-colors flex items-center gap-1.5">
                    {item.title}
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all text-brand-600" />
                  </h3>

                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center text-xs font-bold text-brand-600 group-hover:translate-x-1 transition-transform">
                  <span>Mulai Sekarang</span>
                  <span className="ml-1">→</span>
                </div>
              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
}
