import React, { useState } from 'react';
import {
  ShieldCheck,
  Play,
  Square,
  LocateFixed,
  Search
} from 'lucide-react';
import QRGenerator from './QRGenerator';
import { classRooms, subjectsAttendanceList } from '../../data/attendanceData';
import { getCurrentDeviceLocation } from '../../utils/geoUtils';

export default function TeacherMode({
  sessionData,
  isSessionActive,
  secondsLeft,
  currentDynamicToken,
  schoolCoords,
  onUpdateSchoolCoords,
  onStartSession,
  onCloseSession,
  attendanceRecords,
  onUpdateStudentStatus,
  onResetSessionRecords,
}) {
  const [selectedClass, setSelectedClass] = useState(sessionData.classId || '7-A');
  const [selectedSubject, setSelectedSubject] = useState(sessionData.subject || subjectsAttendanceList[0]);
  const [selectedDuration, setSelectedDuration] = useState(sessionData.durationMinutes || 30);
  const [radiusInput, setRadiusInput] = useState(schoolCoords.radiusMeters || 50);
  const [locatingStatus, setLocatingStatus] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua');

  // Mengambil koordinat GPS laptop/HP guru saat ini untuk kemudahan demo
  const handleUseCurrentLocation = async () => {
    setLocatingStatus('Mendeteksi sinyal GPS...');
    try {
      const loc = await getCurrentDeviceLocation();
      onUpdateSchoolCoords({
        latitude: loc.latitude,
        longitude: loc.longitude,
        radiusMeters: Number(radiusInput) || 50,
      });
      setLocatingStatus(`Berhasil! Lokasi disetel ke koordinat Anda (Akurasi: ±${Math.round(loc.accuracy)}m)`);
      setTimeout(() => setLocatingStatus(''), 4000);
    } catch (err) {
      setLocatingStatus(`Gagal mendapatkan GPS: ${err.message}`);
      setTimeout(() => setLocatingStatus(''), 5000);
    }
  };

  const handleStart = (e) => {
    e.preventDefault();
    onStartSession({
      classId: selectedClass,
      subject: selectedSubject,
      durationMinutes: Number(selectedDuration),
      radiusMeters: Number(radiusInput),
    });
  };

  // Statistik Real-Time
  const totalStudents = attendanceRecords.length;
  const hadirCount = attendanceRecords.filter((s) => s.status === 'Hadir').length;
  const sakitCount = attendanceRecords.filter((s) => s.status === 'Sakit').length;
  const izinCount = attendanceRecords.filter((s) => s.status === 'Izin').length;
  const alfaCount = attendanceRecords.filter((s) => s.status === 'Alfa').length;
  const attendanceRate = totalStudents > 0 ? Math.round((hadirCount / totalStudents) * 100) : 0;

  // Filter daftar siswa
  const filteredStudents = attendanceRecords.filter((student) => {
    const matchSearch =
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.nisn.includes(searchQuery);
    const matchStatus = statusFilter === 'Semua' || student.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-200">

      {/* Grid Atas: Form Buka Sesi & Dynamic QR Display */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">

        {/* Kolom 1: Form Pengaturan Sesi & Geofencing (7 cols) */}
        <div className="lg:col-span-7 space-y-6">

          {/* Card Buka / Tutup Sesi */}
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/70 shadow-sm space-y-5">
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-teal-50 border border-teal-200/80 text-teal-800 flex items-center justify-center font-bold text-xs">
                  1
                </div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  Pengaturan Sesi Presensi
                </h3>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                  isSessionActive
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-slate-100 text-slate-600 border border-slate-200/70'
                }`}
              >
                {isSessionActive ? '● Sesi Sedang Berjalan' : 'Sesi Ditutup'}
              </span>
            </div>

            <form onSubmit={handleStart} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                {/* Pilih Kelas */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Pilih Kelas:
                  </label>
                  <select
                    disabled={isSessionActive}
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 disabled:bg-slate-100 transition-all"
                  >
                    {classRooms.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} - {c.desc}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Pilih Mata Pelajaran */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Mata Pelajaran:
                  </label>
                  <select
                    disabled={isSessionActive}
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 disabled:bg-slate-100 transition-all"
                  >
                    {subjectsAttendanceList.map((sub, i) => (
                      <option key={i} value={sub}>
                        {sub}
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              {/* Durasi Sesi Presensi */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Durasi Buka Sesi Absen:
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[15, 30, 45, 60].map((dur) => (
                    <button
                      key={dur}
                      type="button"
                      disabled={isSessionActive}
                      onClick={() => setSelectedDuration(dur)}
                      className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                        selectedDuration === dur
                          ? 'bg-teal-700 text-white border-teal-700 shadow-xs'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {dur} Menit
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2">
                {!isSessionActive ? (
                  <button
                    type="submit"
                    className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-600 hover:from-teal-800 hover:to-emerald-700 text-white text-xs sm:text-sm font-bold shadow-md shadow-teal-700/20 hover:shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <Play className="w-4 h-4 fill-white" />
                    <span>Buka Sesi Presensi & Putar Dynamic QR</span>
                  </button>
                ) : (
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      type="button"
                      onClick={onCloseSession}
                      className="flex-1 py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold shadow-sm transition-all flex items-center justify-center gap-2"
                    >
                      <Square className="w-4 h-4 fill-white" />
                      <span>Tutup Sesi Absensi</span>
                    </button>

                    <button
                      type="button"
                      onClick={onResetSessionRecords}
                      className="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all"
                    >
                      Reset Kehadiran
                    </button>
                  </div>
                )}
              </div>
            </form>
          </div>

          {/* Card Pengaturan Titik Geofencing (Lokasi Sekolah) */}
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/70 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-700 flex items-center justify-center font-bold text-xs">
                  2
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Titik Geofencing Lokasi Sekolah
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Siswa hanya bisa absen jika berada dalam radius yang ditentukan.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Latitude:</label>
                <input
                  type="number"
                  step="any"
                  value={schoolCoords.latitude}
                  onChange={(e) => onUpdateSchoolCoords({ ...schoolCoords, latitude: parseFloat(e.target.value) || 0 })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-600 mb-1">Longitude:</label>
                <input
                  type="number"
                  step="any"
                  value={schoolCoords.longitude}
                  onChange={(e) => onUpdateSchoolCoords({ ...schoolCoords, longitude: parseFloat(e.target.value) || 0 })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-600 mb-1">Batas Radius (Meter):</label>
                <input
                  type="number"
                  value={radiusInput}
                  onChange={(e) => {
                    setRadiusInput(e.target.value);
                    onUpdateSchoolCoords({ ...schoolCoords, radiusMeters: Number(e.target.value) || 50 });
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                />
              </div>
            </div>

            {/* Tombol Demo Lokasi Saat Ini */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleUseCurrentLocation}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 transition-colors"
              >
                <LocateFixed className="w-4 h-4 text-teal-700" />
                <span>📍 Gunakan Lokasi Saya Saat Ini (Untuk Demo)</span>
              </button>

              <span className="text-[11px] text-slate-400 font-medium">
                Titik Default: SMPN 4 Tarogong Kidul
              </span>
            </div>

            {locatingStatus && (
              <p className="text-xs font-medium text-teal-800 bg-teal-50 p-3 rounded-xl border border-teal-200 animate-in fade-in">
                {locatingStatus}
              </p>
            )}
          </div>

        </div>

        {/* Kolom 2: Live Dynamic QR Display & Countdown Box (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <QRGenerator
            tokenPayload={currentDynamicToken}
            secondsLeft={secondsLeft}
            sessionData={sessionData}
            isSessionActive={isSessionActive}
          />

          {/* Info Card Anti-Kecurangan */}
          <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/75 border border-amber-200/80 text-xs text-amber-950 space-y-2">
            <h5 className="font-bold flex items-center gap-1.5 text-amber-900">
              <ShieldCheck className="w-4 h-4 text-amber-600" />
              <span>Sistem Proteksi 3 Lapis Aktif:</span>
            </h5>
            <ul className="space-y-1 text-[11px] text-amber-900/90 pl-4 list-disc leading-relaxed">
              <li><strong>Dynamic QR (15s)</strong>: Mencegah foto QR dibagikan ke grup WhatsApp.</li>
              <li><strong>Geofencing Haversine</strong>: Wajib berada di radius sekolah.</li>
              <li><strong>Device Binding</strong>: 1 gawai terkunci hanya untuk 1 siswa per sesi.</li>
            </ul>
          </div>
        </div>

      </div>

      {/* Bagian Bawah: Statistik Kehadiran & Tabel Rekap Real-Time */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/70 shadow-sm space-y-6">

        {/* Header Rekap & Filter */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2.5">
              <h3 className="font-display text-lg font-extrabold text-slate-900">
                Rekapitulasi Kehadiran Siswa Real-Time
              </h3>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-50 text-teal-800 border border-teal-200">
                {selectedClass}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Data terverifikasi otomatis begitu siswa berhasil memindai QR code.
            </p>
          </div>

          {/* Search & Filter Controls */}
          <div className="flex items-center gap-2.5 flex-wrap">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari nama / NISN..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 w-48"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
            >
              <option value="Semua">Semua Status</option>
              <option value="Hadir">Hadir</option>
              <option value="Sakit">Sakit</option>
              <option value="Izin">Izin</option>
              <option value="Alfa">Alfa</option>
              <option value="Belum Absen">Belum Absen</option>
            </select>
          </div>
        </div>

        {/* 6 Kartu Mini Statistik */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-center">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Total Siswa</span>
            <span className="font-display text-xl font-extrabold text-slate-900 tabular-nums">{totalStudents}</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
            <span className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider block">Hadir</span>
            <span className="font-display text-xl font-extrabold text-emerald-800 tabular-nums">{hadirCount}</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-center">
            <span className="text-[10px] text-amber-700 font-bold uppercase tracking-wider block">Sakit</span>
            <span className="font-display text-xl font-extrabold text-amber-800 tabular-nums">{sakitCount}</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-sky-50 border border-sky-200 text-center">
            <span className="text-[10px] text-sky-700 font-bold uppercase tracking-wider block">Izin</span>
            <span className="font-display text-xl font-extrabold text-sky-800 tabular-nums">{izinCount}</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-center">
            <span className="text-[10px] text-rose-700 font-bold uppercase tracking-wider block">Alfa</span>
            <span className="font-display text-xl font-extrabold text-rose-800 tabular-nums">{alfaCount}</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-teal-50 border border-teal-200 text-center">
            <span className="text-[10px] text-teal-800 font-bold uppercase tracking-wider block">Persentase</span>
            <span className="font-display text-xl font-extrabold text-teal-900 tabular-nums">{attendanceRate}%</span>
          </div>
        </div>

        {/* Tabel Rekap Siswa */}
        <div className="overflow-x-auto rounded-2xl border border-slate-200/80">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                <th className="py-3.5 px-3 text-center w-10">No</th>
                <th className="py-3.5 px-4">Nama Siswa</th>
                <th className="py-3.5 px-3">NISN</th>
                <th className="py-3.5 px-3 text-center">Status</th>
                <th className="py-3.5 px-3">Jam Masuk</th>
                <th className="py-3.5 px-3">Jarak GPS</th>
                <th className="py-3.5 px-3">Status Validasi</th>
                <th className="py-3.5 px-4 text-center">Koreksi Manual Guru</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white font-medium">
              {filteredStudents.map((st, idx) => {
                let badgeClass = 'bg-slate-100 text-slate-600 border border-slate-200';
                if (st.status === 'Hadir') badgeClass = 'bg-emerald-50 text-emerald-800 border border-emerald-200';
                if (st.status === 'Sakit') badgeClass = 'bg-amber-50 text-amber-800 border border-amber-200';
                if (st.status === 'Izin') badgeClass = 'bg-sky-50 text-sky-800 border border-sky-200';
                if (st.status === 'Alfa') badgeClass = 'bg-rose-50 text-rose-800 border border-rose-200';

                return (
                  <tr key={st.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-3 text-center text-slate-400 font-bold">{idx + 1}</td>
                    <td className="py-3 px-4 font-bold text-slate-900">{st.name}</td>
                    <td className="py-3 px-3 font-mono text-slate-500">{st.nisn}</td>
                    <td className="py-3 px-3 text-center">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${badgeClass}`}>
                        {st.status}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-600 font-mono text-[11px]">{st.checkInTime || '-'}</td>
                    <td className="py-3 px-3 text-slate-600 font-mono text-[11px]">
                      {st.distanceMeters !== null && st.distanceMeters !== undefined ? `${st.distanceMeters} m` : '-'}
                    </td>
                    <td className="py-3 px-3">
                      {st.securityStatus ? (
                        <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                          {st.securityStatus}
                        </span>
                      ) : (
                        <span className="text-[10px] text-slate-400">-</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <div className="inline-flex items-center gap-1">
                        {['Hadir', 'Sakit', 'Izin', 'Alfa'].map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => onUpdateStudentStatus(st.id, opt)}
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all ${
                              st.status === opt
                                ? 'bg-teal-700 text-white shadow-xs'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
}
