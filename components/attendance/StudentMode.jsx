import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Sparkles,
  RotateCcw,
  AlertTriangle
} from 'lucide-react';
import QRScanner from './QRScanner';
import { calculateDistanceMeters, getCurrentDeviceLocation, formatDistance } from '../../utils/geoUtils';

export default function StudentMode({
  sessionData,
  isSessionActive,
  currentDynamicToken,
  schoolCoords,
  attendanceRecords,
  onStudentCheckInSuccess,
}) {
  const [selectedStudentId, setSelectedStudentId] = useState(
    attendanceRecords.length > 0 ? attendanceRecords[0].id : ''
  );

  // Mode Lokasi Siswa (Bisa GPS asli atau simulasi untuk kemudahan presentasi demo)
  const [gpsSimMode, setGpsSimMode] = useState('in-school'); // 'real' | 'in-school' | 'outside-school'
  const [validationResult, setValidationResult] = useState(null);
  const [isValidating, setIsValidating] = useState(false);

  // Siswa terpilih
  const selectedStudent = attendanceRecords.find((s) => s.id === selectedStudentId);

  // Eksekusi Logika Validasi 3-Lapis (Token 15s -> Geofencing Haversine -> Device Binding)
  const handleProcessScan = async (scannedString) => {
    setIsValidating(true);
    setValidationResult(null);

    if (!selectedStudent) {
      setValidationResult({
        status: 'error',
        type: 'NO_STUDENT',
        title: 'Identitas Siswa Belum Dipilih',
        message: 'Silakan pilih nama siswa Anda terlebih dahulu sebelum memindai QR.',
      });
      setIsValidating(false);
      return;
    }

    if (!isSessionActive) {
      setValidationResult({
        status: 'error',
        type: 'SESSION_INACTIVE',
        title: 'Sesi Presensi Belum Dibuka',
        message: 'Bapak/Ibu guru belum membuka sesi presensi kelas ini. Silakan tunggu aba-aba guru.',
      });
      setIsValidating(false);
      return;
    }

    let tokenData = null;
    try {
      tokenData = JSON.parse(scannedString);
    } catch (e) {
      setValidationResult({
        status: 'error',
        type: 'INVALID_QR',
        title: 'Ditolak: Format QR Tidak Valid',
        message: 'Kode QR yang dipindai bukan kode presensi resmi SMPN 4 Tarogong Kidul.',
      });
      setIsValidating(false);
      return;
    }

    // LAPIS 1: CEK TOKEN WAKTU (15 DETIK DYNAMIC QR)
    const currentWindow = Math.floor(Date.now() / 15000);
    const tokenWindow = tokenData.timeWindow;
    const isTokenValid = tokenWindow === currentWindow || tokenWindow === currentWindow - 1;

    if (!isTokenValid || tokenData.sessionId !== sessionData.sessionId) {
      setValidationResult({
        status: 'error',
        type: 'QR_EXPIRED',
        title: 'Ditolak: QR Code Kedaluwarsa!',
        message: 'QR Code ini sudah hangus karena melebihi batas 15 detik (atau sesi tidak cocok). Silakan pindai ulang kode QR terbaru yang sedang tayang di layar guru.',
      });
      setIsValidating(false);
      return;
    }

    // LAPIS 2: CEK GEOFENCING (HAVERSINE FORMULA)
    let studentLat = schoolCoords.latitude;
    let studentLon = schoolCoords.longitude;
    let locationSourceNote = '';

    if (gpsSimMode === 'in-school') {
      studentLat = schoolCoords.latitude + 0.0001;
      studentLon = schoolCoords.longitude + 0.00008;
      locationSourceNote = 'Simulasi Lokasi: Di Lingkungan Sekolah (Ruang Kelas)';
    } else if (gpsSimMode === 'outside-school') {
      studentLat = schoolCoords.latitude + 0.015;
      studentLon = schoolCoords.longitude + 0.012;
      locationSourceNote = 'Simulasi Lokasi: Di Luar Sekolah / Di Rumah (Jarak Jauh)';
    } else {
      try {
        const deviceLoc = await getCurrentDeviceLocation();
        studentLat = deviceLoc.latitude;
        studentLon = deviceLoc.longitude;
        locationSourceNote = 'GPS Perangkat Asli';
      } catch (err) {
        setValidationResult({
          status: 'error',
          type: 'GPS_ERROR',
          title: 'Gagal Mendeteksi Koordinat GPS',
          message: `Izin lokasi perangkat ditolak atau GPS tidak aktif: ${err.message}. Anda juga dapat menggunakan opsi 'Simulasi Lokasi Kelas' untuk keperluan demo.`,
        });
        setIsValidating(false);
        return;
      }
    }

    const distanceMeters = calculateDistanceMeters(
      studentLat,
      studentLon,
      schoolCoords.latitude,
      schoolCoords.longitude
    );

    const maxRadius = schoolCoords.radiusMeters || 50;

    if (distanceMeters > maxRadius) {
      setValidationResult({
        status: 'error',
        type: 'OUT_OF_BOUNDS',
        title: 'Ditolak: Di Luar Radius Sekolah!',
        message: `Terdeteksi berada di luar area SMPN 4 Tarogong Kidul. Jarak Anda: ${formatDistance(distanceMeters)} (Batas Toleransi: ${maxRadius} meter). Presensi hanya dapat dilakukan di dalam lingkungan sekolah.`,
        distance: distanceMeters,
        maxRadius: maxRadius,
        locationNote: locationSourceNote,
      });
      setIsValidating(false);
      return;
    }

    // LAPIS 3: CEK DEVICE BINDING (ANTI-TITIP ABSEN)
    const storageKey = `patarkid_device_session_${sessionData.sessionId}`;
    const boundStudentId = localStorage.getItem(storageKey);

    if (boundStudentId && boundStudentId !== selectedStudent.id) {
      setValidationResult({
        status: 'error',
        type: 'DEVICE_BOUND_VIOLATION',
        title: 'Ditolak: Perangkat Sudah Digunakan!',
        message: 'Anti-Titip Absen Aktif: Perangkat/HP ini sudah digunakan untuk mengabsen siswa lain pada sesi pelajaran ini. Satu perangkat hanya dapat digunakan oleh satu siswa.',
      });
      setIsValidating(false);
      return;
    }

    // VALIDASI SUKSES (3 LAPIS TERPENUHI)
    localStorage.setItem(storageKey, selectedStudent.id);

    const nowTime = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }) + ' WIB';

    onStudentCheckInSuccess({
      studentId: selectedStudent.id,
      status: 'Hadir',
      checkInTime: nowTime,
      distanceMeters: Math.round(distanceMeters),
      securityStatus: `Valid (QR 15s + GPS ${Math.round(distanceMeters)}m + Device Bound)`,
    });

    setValidationResult({
      status: 'success',
      type: 'VERIFIED',
      title: 'Presensi Berhasil Terverifikasi! 🎉',
      message: `Selamat, ${selectedStudent.name}! Kehadiran Anda telah tercatat sah pada pukul ${nowTime}.`,
      studentName: selectedStudent.name,
      nisn: selectedStudent.nisn,
      checkInTime: nowTime,
      distance: distanceMeters,
      maxRadius: maxRadius,
      locationNote: locationSourceNote,
    });

    setIsValidating(false);
  };

  // Reset binding khusus testing demo
  const handleResetDeviceBinding = () => {
    const storageKey = `patarkid_device_session_${sessionData.sessionId}`;
    localStorage.removeItem(storageKey);
    alert('Kunci perangkat sesi ini telah di-reset! Anda sekarang bisa mencoba mengabsen siswa lain pada perangkat yang sama.');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">

        {/* Kolom Kiri: Form Identitas Siswa & Opsi GPS (6 cols) */}
        <div className="lg:col-span-6 space-y-6">

          {/* Card Pilih Identitas Siswa */}
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/70 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5 pb-3.5 border-b border-slate-100">
              <div className="w-8 h-8 rounded-xl bg-teal-50 border border-teal-200/80 text-teal-800 flex items-center justify-center font-bold text-xs">
                1
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  Pilih Identitas Siswa
                </h3>
                <p className="text-[11px] text-slate-500">
                  Pilih namamu dari daftar rombel kelas yang sedang aktif.
                </p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Nama Lengkap Siswa ({sessionData.classId || 'Kelas 7-A'}):
              </label>
              <select
                value={selectedStudentId}
                onChange={(e) => {
                  setSelectedStudentId(e.target.value);
                  setValidationResult(null);
                }}
                className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 transition-all"
              >
                {attendanceRecords.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.name} ({st.nisn}) — Status: {st.status}
                  </option>
                ))}
              </select>
            </div>

            {selectedStudent && (
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Status Saat Ini:</span>
                  <p className="font-bold text-slate-900 mt-0.5">{selectedStudent.status}</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Waktu Masuk:</span>
                  <p className="font-mono text-slate-700 mt-0.5">{selectedStudent.checkInTime || 'Belum Presensi'}</p>
                </div>
              </div>
            )}
          </div>

          {/* Card Pengaturan Simulasi GPS (Demo Helper) */}
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/70 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-700 flex items-center justify-center font-bold text-xs">
                  2
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Mode Lokasi GPS Siswa
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Uji verifikasi Geofencing Haversine saat presentasi.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <label
                className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all text-xs font-semibold ${
                  gpsSimMode === 'in-school'
                    ? 'bg-emerald-50/70 border-emerald-300 ring-1 ring-emerald-500/20'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name="gpsMode"
                  value="in-school"
                  checked={gpsSimMode === 'in-school'}
                  onChange={() => setGpsSimMode('in-school')}
                  className="text-teal-700 focus:ring-teal-600"
                />
                <div className="flex-1">
                  <span className="font-bold text-slate-800 block">
                    📍 Simulasi: Di Dalam Kelas / Radius Sekolah (±15m)
                  </span>
                  <span className="text-[11px] text-emerald-700 font-medium">
                    (Uji skenario BERHASIL lolos Geofencing)
                  </span>
                </div>
              </label>

              <label
                className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all text-xs font-semibold ${
                  gpsSimMode === 'outside-school'
                    ? 'bg-rose-50/70 border-rose-300 ring-1 ring-rose-500/20'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name="gpsMode"
                  value="outside-school"
                  checked={gpsSimMode === 'outside-school'}
                  onChange={() => setGpsSimMode('outside-school')}
                  className="text-teal-700 focus:ring-teal-600"
                />
                <div className="flex-1">
                  <span className="font-bold text-slate-800 block">
                    🚫 Simulasi: Di Luar Sekolah / Di Rumah (±1.8 km)
                  </span>
                  <span className="text-[11px] text-rose-600 font-medium">
                    (Uji skenario DITOLAK karena melanggar radius sekolah)
                  </span>
                </div>
              </label>

              <label
                className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all text-xs font-semibold ${
                  gpsSimMode === 'real'
                    ? 'bg-teal-50/70 border-teal-300 ring-1 ring-teal-500/20'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <input
                  type="radio"
                  name="gpsMode"
                  value="real"
                  checked={gpsSimMode === 'real'}
                  onChange={() => setGpsSimMode('real')}
                  className="text-teal-700 focus:ring-teal-600"
                />
                <div className="flex-1">
                  <span className="font-bold text-slate-800 block">
                    🛰️ Gunakan Sinyal GPS Perangkat Asli
                  </span>
                  <span className="text-[11px] text-slate-500 font-normal">
                    (Memerlukan izin akses lokasi browser)
                  </span>
                </div>
              </label>
            </div>

            <div className="pt-2 flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={handleResetDeviceBinding}
                className="text-[11px] font-semibold text-slate-500 hover:text-teal-700 underline flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset Kunci Perangkat (Untuk Test Siswa Lain)</span>
              </button>
            </div>
          </div>

        </div>

        {/* Kolom Kanan: Scanner & Result Feedback (6 cols) */}
        <div className="lg:col-span-6 space-y-6">

          {/* Scanner Box */}
          <QRScanner
            onScanSuccess={handleProcessScan}
            activeSessionToken={currentDynamicToken}
            isSessionActive={isSessionActive}
          />

          {/* Validation Feedback Banner */}
          {isValidating && (
            <div className="p-5 rounded-2xl bg-teal-50 border border-teal-200 text-teal-900 text-center space-y-2 animate-pulse">
              <Sparkles className="w-8 h-8 text-teal-700 mx-auto animate-spin" />
              <h5 className="font-display font-bold text-sm">Menjalankan 3-Lapis Validasi Anti-Kecurangan...</h5>
              <p className="text-xs text-teal-700">Memeriksa keaslian token 15s, jarak GPS Haversine, dan kuncian gawai.</p>
            </div>
          )}

          {validationResult && (
            <div
              className={`p-6 rounded-2xl border shadow-lg animate-in zoom-in-95 duration-200 space-y-4 ${
                validationResult.status === 'success'
                  ? 'bg-emerald-50/90 border-emerald-300 text-emerald-950'
                  : 'bg-rose-50/90 border-rose-300 text-rose-950'
              }`}
            >
              <div className="flex items-start gap-3.5">
                {validationResult.status === 'success' ? (
                  <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center flex-shrink-0 shadow-md">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-2xl bg-rose-600 text-white flex items-center justify-center flex-shrink-0 shadow-md">
                    <XCircle className="w-7 h-7" />
                  </div>
                )}

                <div className="space-y-1">
                  <span
                    className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                      validationResult.status === 'success'
                        ? 'bg-emerald-200/80 text-emerald-900'
                        : 'bg-rose-200/80 text-rose-900'
                    }`}
                  >
                    {validationResult.status === 'success' ? 'Verifikasi Berhasil' : 'Presensi Ditolak'}
                  </span>
                  <h4 className="font-display text-lg font-extrabold leading-tight">
                    {validationResult.title}
                  </h4>
                  <p className="text-xs sm:text-sm leading-relaxed opacity-90">
                    {validationResult.message}
                  </p>
                </div>
              </div>

              {/* Detail Info Lolos Validasi */}
              {validationResult.status === 'success' && (
                <div className="p-4 rounded-2xl bg-white/85 border border-emerald-200 text-xs space-y-2 text-slate-800">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Siswa:</span>
                    <strong className="font-bold">{validationResult.studentName}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Waktu Presensi:</span>
                    <strong className="font-mono text-emerald-700">{validationResult.checkInTime}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Jarak GPS ke Sekolah:</span>
                    <strong className="font-mono text-emerald-700">
                      {formatDistance(validationResult.distance)} (Maks: {validationResult.maxRadius}m)
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Kuncian Perangkat:</span>
                    <strong className="text-emerald-700">Terkunci Sah (1 HP = 1 Siswa)</strong>
                  </div>
                </div>
              )}

              {/* Penjelasan jika ditolak */}
              {validationResult.status === 'error' && (
                <div className="p-4 rounded-2xl bg-white/85 border border-rose-200 text-xs space-y-1.5 text-slate-800">
                  <h6 className="font-bold text-rose-800 flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                    <span>Langkah Solusi:</span>
                  </h6>
                  {validationResult.type === 'QR_EXPIRED' && (
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      Tatap layar proyektor guru di depan kelas dan langsung scan ulang ketika countdown 15 detik baru saja dimulai.
                    </p>
                  )}
                  {validationResult.type === 'OUT_OF_BOUNDS' && (
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      Pastikan kamu sudah berada di dalam lingkungan kampus SMPN 4 Tarogong Kidul, atau aktifkan radio <strong>Simulasi: Di Dalam Kelas</strong> untuk menguji sistem saat demo.
                    </p>
                  )}
                  {validationResult.type === 'DEVICE_BOUND_VIOLATION' && (
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      Sistem mendeteksi gawai ini sudah dipakai mengabsen siswa lain. Gunakan HP masing-masing atau hubungi guru untuk presensi manual.
                    </p>
                  )}
                </div>
              )}

            </div>
          )}

        </div>

      </div>

    </div>
  );
}
