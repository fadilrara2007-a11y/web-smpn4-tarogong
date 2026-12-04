import React, { useState, useEffect } from 'react';
import { 
  QrCode, 
  ShieldCheck, 
  UserCheck, 
  Smartphone, 
  MapPin, 
  Sparkles, 
  Clock, 
  Award,
  Layers,
  CheckCircle2
} from 'lucide-react';
import TeacherMode from './TeacherMode';
import StudentMode from './StudentMode';
import { defaultSchoolLocation, initialStudentsByClass } from '../../data/attendanceData';

export default function AttendanceSystem() {
  const [activeTab, setActiveTab] = useState('guru'); // 'guru' | 'siswa'

  // Pengaturan Koordinat Sekolah (Default SMPN 4 Tarogong Kidul Garut)
  const [schoolCoords, setSchoolCoords] = useState({
    latitude: defaultSchoolLocation.latitude,
    longitude: defaultSchoolLocation.longitude,
    radiusMeters: defaultSchoolLocation.defaultRadiusMeters,
  });

  // Status Sesi Absensi
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [sessionData, setSessionData] = useState({
    sessionId: '',
    classId: '7-A',
    subject: 'Ilmu Pengetahuan Alam (IPA)',
    durationMinutes: 30,
    startTime: null,
    endTime: null,
  });

  // State Rekap Siswa per Kelas
  const [attendanceRecords, setAttendanceRecords] = useState(
    initialStudentsByClass['7-A'].map((st) => ({
      ...st,
      status: 'Belum Absen',
      checkInTime: null,
      distanceMeters: null,
      securityStatus: null,
    }))
  );

  // 15-Detik Dynamic QR Token State
  const [secondsLeft, setSecondsLeft] = useState(15);
  const [currentDynamicToken, setCurrentDynamicToken] = useState('');

  // Generator Token Dinamis berbasis Time-Window 15 Detik
  const generateTokenForCurrentWindow = (sData) => {
    const timeWindow = Math.floor(Date.now() / 15000);
    const salt = Math.random().toString(36).substring(2, 8);
    const payload = {
      app: 'PATARKID_ATTENDANCE',
      sessionId: sData.sessionId,
      classId: sData.classId,
      subject: sData.subject,
      timeWindow: timeWindow,
      salt: salt,
      timestamp: Date.now(),
    };
    return JSON.stringify(payload);
  };

  // Efek Perputaran Dynamic QR setiap 15 Detik
  useEffect(() => {
    if (!isSessionActive) return;

    const interval = setInterval(() => {
      const now = Date.now();
      const currentSecondInWindow = Math.floor((now % 15000) / 1000);
      const remaining = 15 - currentSecondInWindow;
      setSecondsLeft(remaining <= 0 ? 15 : remaining);

      // Refresh token ketika berada di detik awal window baru
      if (remaining === 15 || remaining === 1) {
        setCurrentDynamicToken(generateTokenForCurrentWindow(sessionData));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isSessionActive, sessionData]);

  // Fungsi Buka Sesi Baru oleh Guru
  const handleStartSession = (newConfig) => {
    const newSessionId = `SESS_${Date.now()}_${newConfig.classId}`;
    const startTime = Date.now();
    const endTime = startTime + newConfig.durationMinutes * 60 * 1000;

    const newSessionData = {
      sessionId: newSessionId,
      classId: newConfig.classId,
      subject: newConfig.subject,
      durationMinutes: newConfig.durationMinutes,
      startTime: startTime,
      endTime: endTime,
    };

    setSessionData(newSessionData);
    setSchoolCoords((prev) => ({
      ...prev,
      radiusMeters: newConfig.radiusMeters || 50,
    }));

    // Inisialisasi daftar siswa berdasarkan kelas yang dipilih
    const classList = initialStudentsByClass[newConfig.classId] || initialStudentsByClass['7-A'];
    setAttendanceRecords(
      classList.map((st) => ({
        ...st,
        status: 'Belum Absen',
        checkInTime: null,
        distanceMeters: null,
        securityStatus: null,
      }))
    );

    // Langsung buat token pertama
    setCurrentDynamicToken(generateTokenForCurrentWindow(newSessionData));
    setSecondsLeft(15);
    setIsSessionActive(true);
  };

  // Fungsi Tutup Sesi
  const handleCloseSession = () => {
    setIsSessionActive(false);
  };

  // Fungsi Reset Rekap
  const handleResetSessionRecords = () => {
    const classList = initialStudentsByClass[sessionData.classId] || initialStudentsByClass['7-A'];
    setAttendanceRecords(
      classList.map((st) => ({
        ...st,
        status: 'Belum Absen',
        checkInTime: null,
        distanceMeters: null,
        securityStatus: null,
      }))
    );
  };

  // Fungsi Koreksi Manual Status Siswa oleh Guru
  const handleUpdateStudentStatus = (studentId, newStatus) => {
    setAttendanceRecords((prev) =>
      prev.map((s) => {
        if (s.id === studentId) {
          const nowTime = new Date().toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          }) + ' WIB';
          return {
            ...s,
            status: newStatus,
            checkInTime: newStatus === 'Belum Absen' ? null : s.checkInTime || nowTime,
            securityStatus: newStatus === 'Hadir' ? (s.securityStatus || 'Disetujui Manual Guru') : null,
          };
        }
        return s;
      })
    );
  };

  // Callback ketika siswa berhasil melakukan check-in
  const handleStudentCheckInSuccess = (checkInData) => {
    setAttendanceRecords((prev) =>
      prev.map((s) => {
        if (s.id === checkInData.studentId) {
          return {
            ...s,
            status: checkInData.status,
            checkInTime: checkInData.checkInTime,
            distanceMeters: checkInData.distanceMeters,
            securityStatus: checkInData.securityStatus,
          };
        }
        return s;
      })
    );
  };

  return (
    <section id="absensi" className="py-16 md:py-24 bg-gradient-to-b from-white via-teal-50/25 to-slate-50/80 relative overflow-hidden border-t border-slate-200/70">

      {/* Decorative Glow Elements */}
      <div className="absolute top-12 right-1/4 w-96 h-96 bg-teal-200/25 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute bottom-12 left-1/4 w-80 h-80 bg-amber-200/20 rounded-full blur-3xl pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-teal-50 text-teal-800 border border-teal-200/90 mb-3">
            <ShieldCheck className="w-4 h-4 text-teal-700" />
            <span>Smart Presence • Sistem Presensi Cerdas Sekolah</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Sistem Absensi Dynamic QR Anti-Kecurangan
          </h2>

          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
            Teknologi absensi presisi <strong className="text-slate-900 font-semibold">SMPN 4 Tarogong Kidul</strong> dengan validasi 3 lapis:
            Kode QR berganti tiap 15 detik, pembatasan radius lokasi GPS (Geofencing Haversine), dan kuncian gawai anti-titip absen.
          </p>

          {/* 3 Fitur Unggulan Keamanan Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-4">
            <span className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200/80 text-slate-700 text-xs font-bold shadow-xs flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-teal-700" />
              <span>Dynamic QR 15 Detik</span>
            </span>
            <span className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200/80 text-slate-700 text-xs font-bold shadow-xs flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-600" />
              <span>Geofencing Radius 50m</span>
            </span>
            <span className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200/80 text-slate-700 text-xs font-bold shadow-xs flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5 text-amber-600" />
              <span>Device Binding 1 HP 1 Siswa</span>
            </span>
          </div>

          {/* Tab Navigasi Mode Guru vs Mode Siswa */}
          <div className="flex items-center justify-center gap-1.5 mt-8 p-1.5 bg-slate-200/65 border border-slate-200/80 rounded-2xl max-w-lg mx-auto">
            <button
              onClick={() => setActiveTab('guru')}
              className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2 ${
                activeTab === 'guru'
                  ? 'bg-white text-teal-800 shadow-sm border border-slate-200/70'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
              }`}
            >
              <QrCode className={`w-4 h-4 ${activeTab === 'guru' ? 'text-teal-700' : 'text-slate-500'}`} />
              <span>Mode Guru (QR & Rekap)</span>
            </button>

            <button
              onClick={() => setActiveTab('siswa')}
              className={`flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2 ${
                activeTab === 'siswa'
                  ? 'bg-white text-emerald-800 shadow-sm border border-slate-200/70'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
              }`}
            >
              <UserCheck className={`w-4 h-4 ${activeTab === 'siswa' ? 'text-emerald-600' : 'text-slate-500'}`} />
              <span>Mode Siswa (Scan Presensi)</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Mode Guru */}
        {activeTab === 'guru' && (
          <TeacherMode
            sessionData={sessionData}
            isSessionActive={isSessionActive}
            secondsLeft={secondsLeft}
            currentDynamicToken={currentDynamicToken}
            schoolCoords={schoolCoords}
            onUpdateSchoolCoords={setSchoolCoords}
            onStartSession={handleStartSession}
            onCloseSession={handleCloseSession}
            attendanceRecords={attendanceRecords}
            onUpdateStudentStatus={handleUpdateStudentStatus}
            onResetSessionRecords={handleResetSessionRecords}
          />
        )}

        {/* Tab 2: Mode Siswa */}
        {activeTab === 'siswa' && (
          <StudentMode
            sessionData={sessionData}
            isSessionActive={isSessionActive}
            currentDynamicToken={currentDynamicToken}
            schoolCoords={schoolCoords}
            attendanceRecords={attendanceRecords}
            onStudentCheckInSuccess={handleStudentCheckInSuccess}
          />
        )}

      </div>
    </section>
  );
}
