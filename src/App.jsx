import React from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HeroBanner from './components/home/HeroBanner';
import QuickStats from './components/home/QuickStats';
import FeatureShortcuts from './components/home/FeatureShortcuts';
import VisionMission from './components/profile/VisionMission';
import WebPurpose from './components/purpose/WebPurpose';
import SubjectCards from './components/learning/SubjectCards';
import EvaluationDashboard from './components/evaluation/EvaluationDashboard';
import InteractiveQuiz from './components/quiz/InteractiveQuiz';
import TeacherProfile from './components/teacher/TeacherProfile';
import SocialHub from './components/contact/SocialHub';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800">
      {/* Sticky Modern Glass Navigation */}
      <Navbar />

      <main className="flex-grow">
        {/* 1. Beranda (Home): Hero Banner */}
        <HeroBanner />

        {/* Statistik Singkat Sekolah */}
        <QuickStats />

        {/* Shortcut Cepat Fitur */}
        <FeatureShortcuts />

        {/* 2. Profil Sekolah: Visi, Misi, Nilai Karakter & Fasilitas */}
        <VisionMission />

        {/* 3. Tujuan Web Pembelajaran: Belajar Mandiri & Efisien */}
        <WebPurpose />

        {/* 6A. Area Materi: Kategori Mata Pelajaran Interaktif */}
        <SubjectCards />

        {/* 5. Kelas Evaluasi: Dashboard Nilai & Progres Siswa */}
        <EvaluationDashboard />

        {/* 6B. Area Quiz: Kuis Interaktif Berwaktu & Skor Langsung */}
        <InteractiveQuiz />

        {/* 4. Profil Pembuat / Guru Pengembang */}
        <TeacherProfile />

        {/* 7. Sosmed Sekolah & Hub Aspirasi */}
        <SocialHub />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
