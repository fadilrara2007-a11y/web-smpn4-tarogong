import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Menu, 
  X, 
  Sparkles, 
  GraduationCap, 
  Award, 
  ChevronRight,
  Flame
} from 'lucide-react';

export default function Navbar({ activeSection, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', href: '#beranda' },
    { name: 'Profil Sekolah', href: '#profil' },
    { name: 'Tujuan Web', href: '#tujuan' },
    { name: 'Materi Pelajaran', href: '#materi' },
    { name: 'Evaluasi & Progres', href: '#evaluasi' },
    { name: 'Kuis Interaktif', href: '#kuis' },
    { name: 'Profil Pembuat', href: '#guru' },
    { name: 'Kontak & Sosmed', href: '#kontak' },
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/85 backdrop-blur-md shadow-md shadow-blue-900/5 border-b border-slate-200/80 py-2.5' 
        : 'bg-white/95 backdrop-blur-sm border-b border-slate-100 py-3.5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & School Identity */}
          <a href="#beranda" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-brand-700 via-brand-600 to-mint-500 flex items-center justify-center text-white shadow-lg shadow-brand-500/20 group-hover:scale-105 transition-transform duration-300">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base sm:text-lg tracking-tight text-slate-900 group-hover:text-brand-600 transition-colors">
                  SMPN 4 TAROGONG KIDUL
                </span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-mint-100 text-mint-700 border border-mint-200">
                  PATARKID
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block font-medium">
                Digital Interactive Learning Space
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:text-brand-600 hover:bg-brand-50/70 transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Quick CTA Button (Desktop) */}
          <div className="hidden sm:flex items-center gap-2">
            <a
              href="#kuis"
              onClick={(e) => handleLinkClick(e, '#kuis')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 shadow-md shadow-brand-600/25 hover:shadow-lg hover:shadow-brand-600/35 active:scale-95 transition-all duration-200"
            >
              <Flame className="w-4 h-4 text-amberGold-400" />
              <span>Mulai Kuis</span>
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl text-slate-700 hover:text-brand-600 hover:bg-slate-100 transition-colors"
              aria-label="Buka Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl border-b border-slate-200 px-4 pt-3 pb-6 space-y-1.5 shadow-xl animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Menu Navigasi Belajar
          </div>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-brand-50 hover:text-brand-600 transition-all"
            >
              <span>{link.name}</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </a>
          ))}
          <div className="pt-3 border-t border-slate-100 mt-2">
            <a
              href="#kuis"
              onClick={(e) => handleLinkClick(e, '#kuis')}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-brand-600 to-brand-700 shadow-md shadow-brand-600/25"
            >
              <Flame className="w-4 h-4 text-amberGold-400" />
              <span>Uji Kemampuan di Kuis PATARKID</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
