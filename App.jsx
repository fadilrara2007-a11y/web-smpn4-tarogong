import React from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HeroBanner from './components/home/HeroBanner';
import QuickStats from './components/home/QuickStats';
import FeatureShortcuts from './components/home/FeatureShortcuts';
import VisionMission from './components/profile/VisionMission';
import WebPurpose from './components/purpose/WebPurpose';
import SubjectCards from './components/learning/SubjectCards';
import VideoLessons from './components/learning/VideoLessons';
import AttendanceSystem from './components/attendance/AttendanceSystem';
import EvaluationDashboard from './components/evaluation/EvaluationDashboard';
import InteractiveQuiz from './components/quiz/InteractiveQuiz';
import TeacherProfile from './components/teacher/TeacherProfile';
import SocialHub from './components/contact/SocialHub';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-800 relative">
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

        {/* 6B. Video Animasi Pembelajaran (IPA & Matematika Kelas 7, 8, 9) */}
        <VideoLessons />

        {/* Fitur Baru: Sistem Absensi Dynamic QR Anti-Kecurangan (Mode Guru & Siswa) */}
        <AttendanceSystem />

        {/* 5. Kelas Evaluasi: Dashboard Nilai & Progres Siswa */}
        <EvaluationDashboard />

        {/* 6C. Area Quiz: Kuis Interaktif Berwaktu & Skor Langsung */}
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
