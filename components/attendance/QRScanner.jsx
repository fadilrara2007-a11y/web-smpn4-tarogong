import React, { useState, useEffect, useRef } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { Camera, CameraOff, Sparkles, AlertCircle, KeyRound } from 'lucide-react';

export default function QRScanner({ onScanSuccess, activeSessionToken, isSessionActive }) {
  const [isScanning, setIsScanning] = useState(false);
  const [cameraError, setCameraError] = useState(null);
  const [manualToken, setManualToken] = useState('');
  const [scanMode, setScanMode] = useState('camera'); // 'camera' | 'manual'
  const html5QrCodeRef = useRef(null);
  const scannerContainerId = 'reader-container-smpn4';

  // Cleanup scanner on unmount or mode change
  useEffect(() => {
    return () => {
      stopCameraScanner();
    };
  }, []);

  const startCameraScanner = async () => {
    setCameraError(null);
    try {
      if (!html5QrCodeRef.current) {
        html5QrCodeRef.current = new Html5Qrcode(scannerContainerId);
      }

      const qrCodeSuccessCallback = (decodedText) => {
        stopCameraScanner();
        onScanSuccess(decodedText);
      };

      const config = {
        fps: 10,
        qrbox: { width: 220, height: 220 },
        aspectRatio: 1.0,
      };

      await html5QrCodeRef.current.start(
        { facingMode: 'environment' },
        config,
        qrCodeSuccessCallback,
        () => {}
      );

      setIsScanning(true);
    } catch (err) {
      console.warn('Gagal mengakses kamera:', err);
      setCameraError('Kamera tidak dapat diakses atau izin ditolak. Silakan gunakan mode "Simulasi Scan" atau periksa izin browser.');
      setIsScanning(false);
    }
  };

  const stopCameraScanner = async () => {
    if (html5QrCodeRef.current && html5QrCodeRef.current.isScanning) {
      try {
        await html5QrCodeRef.current.stop();
        await html5QrCodeRef.current.clear();
      } catch (err) {
        console.error('Error stopping QR scanner:', err);
      }
    }
    setIsScanning(false);
  };

  const handleSimulateScan = () => {
    if (!isSessionActive || !activeSessionToken) {
      alert('Sesi presensi guru belum dibuka atau QR belum aktif!');
      return;
    }
    onScanSuccess(activeSessionToken);
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (!manualToken.trim()) return;
    onScanSuccess(manualToken.trim());
    setManualToken('');
  };

  return (
    <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/70 shadow-sm space-y-5">

      {/* Mode Selector Tabs (Kamera vs Manual) */}
      <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
        <span className="font-display text-sm font-bold text-slate-900 flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center border border-teal-200/70">
            <Camera className="w-3.5 h-3.5" />
          </div>
          <span>Pemindai QR Presensi Siswa</span>
        </span>

        <div className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200/70 rounded-xl">
          <button
            type="button"
            onClick={() => { setScanMode('camera'); }}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              scanMode === 'camera' ? 'bg-white text-teal-800 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Kamera
          </button>
          <button
            type="button"
            onClick={() => { stopCameraScanner(); setScanMode('manual'); }}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              scanMode === 'manual' ? 'bg-white text-teal-800 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Input Token
          </button>
        </div>
      </div>

      {/* Mode 1: Kamera HTML5 QR Code */}
      {scanMode === 'camera' && (
        <div className="space-y-4">

          {/* Scanner Viewfinder Box */}
          <div className="relative aspect-square max-w-[280px] mx-auto rounded-2xl overflow-hidden bg-slate-950 border-2 border-slate-800 flex items-center justify-center shadow-inner">
            <div id={scannerContainerId} className="w-full h-full"></div>

            {!isScanning && (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center bg-slate-900/95 text-white z-10 space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center">
                  <Camera className="w-6 h-6 text-emerald-300" />
                </div>
                <p className="text-xs text-slate-300 font-medium leading-relaxed">
                  Kamera dalam keadaan non-aktif
                </p>
                <button
                  type="button"
                  onClick={startCameraScanner}
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white text-xs font-bold shadow-md shadow-teal-900/40 flex items-center gap-1.5 transition-all"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>Aktifkan Kamera</span>
                </button>
              </div>
            )}

            {isScanning && (
              <div className="absolute inset-x-0 top-0 h-1 bg-emerald-400 shadow-[0_0_12px_#34d399] animate-bounce pointer-events-none z-20"></div>
            )}
          </div>

          {/* Camera Controls */}
          {isScanning && (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={stopCameraScanner}
                className="px-4 py-2 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <CameraOff className="w-3.5 h-3.5" />
                <span>Matikan Kamera</span>
              </button>
            </div>
          )}

          {cameraError && (
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <span className="leading-relaxed">{cameraError}</span>
            </div>
          )}

        </div>
      )}

      {/* Mode 2: Input Manual Token */}
      {scanMode === 'manual' && (
        <form onSubmit={handleManualSubmit} className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Tempelkan / Ketik Token QR dari Guru:
            </label>
            <textarea
              rows="3"
              value={manualToken}
              onChange={(e) => setManualToken(e.target.value)}
              placeholder='Tempelkan payload JSON token QR dari guru...'
              className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 text-xs font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 transition-all"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={!manualToken.trim()}
            className="w-full py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-teal-700 to-emerald-600 hover:from-teal-800 hover:to-emerald-700 disabled:opacity-50 transition-all flex items-center justify-center gap-1.5"
          >
            <KeyRound className="w-3.5 h-3.5" />
            <span>Kirim & Validasi Token</span>
          </button>
        </form>
      )}

      {/* Shortcut Tombol Simulasi Scan */}
      <div className="pt-3.5 border-t border-slate-100">
        <button
          type="button"
          onClick={handleSimulateScan}
          className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white text-xs font-bold shadow-md shadow-teal-700/20 active:scale-[0.99] transition-all flex items-center justify-center gap-2 group"
        >
          <Sparkles className="w-4 h-4 text-amber-300 group-hover:rotate-12 transition-transform" />
          <span>⚡ Simulasi Scan QR Aktif (Klik Cepat Demo)</span>
        </button>
        <p className="text-[11px] text-center text-slate-500 mt-2">
          Gunakan tombol di atas untuk menguji proses presensi secara instan tanpa perlu mengarahkan kamera.
        </p>
      </div>

    </div>
  );
}
