import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { ShieldCheck, RefreshCw, Clock } from 'lucide-react';

export default function QRGenerator({
  tokenPayload,
  secondsLeft,
  sessionData,
  isSessionActive
}) {
  const percentage = (secondsLeft / 15) * 100;

  if (!isSessionActive) {
    return (
      <div className="flex flex-col items-center justify-center p-10 text-center bg-white rounded-2xl border-2 border-dashed border-slate-200 shadow-xs">
        <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-center mb-3.5">
          <Clock className="w-7 h-7 text-slate-400" />
        </div>
        <h4 className="font-display text-sm font-bold text-slate-800">Sesi Absensi Belum Dibuka</h4>
        <p className="text-xs text-slate-500 mt-1.5 max-w-xs leading-relaxed">
          Silakan atur kelas, mata pelajaran, dan klik tombol "Buka Sesi Presensi" untuk menghasilkan Dynamic QR.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/70 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">

      {/* Top Session Tag */}
      <div className="w-full flex items-center justify-between pb-3.5 mb-4 border-b border-slate-100 text-xs">
        <div className="flex items-center gap-1.5 text-teal-900 font-bold">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Dynamic QR Anti-Fraud</span>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          Sesi Aktif
        </span>
      </div>

      {/* QR Code Canvas with Subtle Viewfinder Corners */}
      <div className="relative p-5 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-inner flex items-center justify-center">
        <span className="absolute top-2.5 left-2.5 w-3.5 h-3.5 border-t-2 border-l-2 border-teal-600 rounded-tl-md"></span>
        <span className="absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t-2 border-r-2 border-teal-600 rounded-tr-md"></span>
        <span className="absolute bottom-2.5 left-2.5 w-3.5 h-3.5 border-b-2 border-l-2 border-teal-600 rounded-bl-md"></span>
        <span className="absolute bottom-2.5 right-2.5 w-3.5 h-3.5 border-b-2 border-r-2 border-teal-600 rounded-br-md"></span>

        <div className="p-2 bg-white rounded-xl shadow-xs">
          <QRCodeSVG
            value={tokenPayload || 'SMPN4_EMPTY'}
            size={204}
            level="H"
            includeMargin={false}
            className="rounded-lg"
          />
        </div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-9 h-9 rounded-xl bg-white p-1 shadow-md border border-slate-200 flex items-center justify-center font-display font-extrabold text-teal-700 text-xs">
            4
          </div>
        </div>
      </div>

      {/* 15-Second Dynamic Refresh Countdown */}
      <div className="w-full mt-5 space-y-2">
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="flex items-center gap-1.5 text-slate-600">
            <RefreshCw className={`w-3.5 h-3.5 text-teal-700 ${secondsLeft <= 2 ? 'animate-spin' : ''}`} />
            <span>Pembaruan Token Otomatis:</span>
          </span>
          <span
            className={`px-2.5 py-0.5 rounded-lg text-xs font-mono font-extrabold tabular-nums ${
              secondsLeft <= 4
                ? 'bg-rose-100 text-rose-700 animate-pulse'
                : 'bg-teal-50 text-teal-800 border border-teal-200/70'
            }`}
          >
            {secondsLeft}s
          </span>
        </div>

        {/* Progress Bar 15s */}
        <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden p-0.5">
          <div
            className={`h-full rounded-full transition-all duration-1000 ease-linear ${
              secondsLeft <= 4
                ? 'bg-gradient-to-r from-amber-500 to-rose-500'
                : 'bg-gradient-to-r from-teal-700 to-emerald-500'
            }`}
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>

      {/* Security Info Footnote */}
      <div className="w-full mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
        <span className="truncate pr-2">
          Mata Pelajaran: <strong className="text-slate-800">{sessionData?.subject}</strong>
        </span>
        <span className="font-mono text-[10px] text-slate-400 flex-shrink-0">
          ID: {sessionData?.sessionId?.slice(-6)}
        </span>
      </div>

    </div>
  );
}
