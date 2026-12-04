import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  ChevronRight,
  Flame
} from 'lucide-react';
import logoSchool from '../../assets/logo-smpn4.png';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', href: '#beranda' },
    { name: 'Profil', href: '#profil' },
    { name: 'Tujuan', href: '#tujuan' },
    { name: 'Materi', href: '#materi' },
    { name: 'Video', href: '#video' },
    { name: 'Absensi QR', href: '#absensi' },
    { name: 'Evaluasi', href: '#evaluasi' },
    { name: 'Kuis', href: '#kuis' },
    { name: 'Tim Pembuat', href: '#guru' },
    { name: 'Kontak', href: '#kontak' },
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
    <header
      className={`sticky top-0 z-50 transition-all duration-300 backdrop-blur-md ${
        isScrolled
          ? 'bg-white/85 shadow-sm shadow-slate-900/5 border-b border-slate-200/70 py-2.5'
          : 'bg-white/80 border-b border-slate-200/60 py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">

          {/* Logo & School Identity */}
          <a
            href="#beranda"
            onClick={(e) => handleLinkClick(e, '#beranda')}
            className="flex items-center gap-3 group flex-shrink-0"
          >
            <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-2xl bg-white p-1 border border-slate-200/80 shadow-xs flex items-center justify-center flex-shrink-0 group-hover:scale-105 group-hover:border-teal-400 transition-all duration-300">
              <img
                src={logoSchool}
                alt="Logo SMPN 4 Tarogong Kidul"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-extrabold text-sm sm:text-base tracking-tight text-slate-900 group-hover:text-teal-700 transition-colors">
                  SMPN 4 TAROGONG KIDUL
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-50 text-teal-700 border border-teal-200/80">
                  PATARKID
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block font-medium leading-none mt-0.5">
                Digital Interactive Learning Space
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-0.5 bg-slate-100/70 border border-slate-200/70 rounded-2xl p-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="px-2.5 py-1.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-teal-800 hover:bg-white hover:shadow-xs transition-all duration-200 whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Compact Desktop Links for lg screens */}
          <nav className="hidden lg:flex xl:hidden items-center gap-0.5">
            {navLinks.slice(0, 7).map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="px-2.5 py-1.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-teal-700 hover:bg-teal-50/80 transition-all duration-150 whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Quick CTA Button & Mobile Toggle */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <a
              href="#kuis"
              onClick={(e) => handleLinkClick(e, '#kuis')}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-600 hover:from-teal-800 hover:to-emerald-700 shadow-sm shadow-teal-700/20 hover:shadow-lg hover:shadow-teal-700/25 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
            >
              <Flame className="w-4 h-4 text-amber-300" />
              <span>Mulai Kuis</span>
            </a>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="xl:hidden p-2 rounded-xl text-slate-700 hover:text-teal-700 hover:bg-slate-100/80 border border-transparent hover:border-slate-200/70 transition-colors"
              aria-label="Buka Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile / Tablet Dropdown Menu */}
      {isOpen && (
        <div className="xl:hidden bg-white/95 backdrop-blur-xl border-b border-slate-200/80 px-4 pt-3 pb-6 space-y-1 shadow-xl">
          <div className="px-3 py-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Navigasi Pembelajaran
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="flex items-center justify-between px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 hover:bg-teal-50 hover:text-teal-800 transition-all"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </a>
            ))}
          </div>
          <div className="pt-3 border-t border-slate-100 mt-3">
            <a
              href="#kuis"
              onClick={(e) => handleLinkClick(e, '#kuis')}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-600 shadow-md shadow-teal-700/20"
            >
              <Flame className="w-4 h-4 text-amber-300" />
              <span>Uji Kemampuan di Kuis PATARKID</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
