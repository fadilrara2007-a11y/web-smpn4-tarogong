import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  Clock,
  Sparkles,
  Bookmark,
  ThumbsUp,
  ArrowRight,
  Film
} from 'lucide-react';

export default function MaterialModal({ module, subject, onClose }) {
  const [isCompleted, setIsCompleted] = useState(false);
  const [likes, setLikes] = useState(14);
  const [hasLiked, setHasLiked] = useState(false);

  if (!module) return null;

  const handleLike = () => {
    if (!hasLiked) {
      setLikes(likes + 1);
      setHasLiked(true);
    } else {
      setLikes(likes - 1);
      setHasLiked(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/65 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 animate-in fade-in duration-200">

      {/* Modal Container */}
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200/80 overflow-hidden relative">

        {/* Modal Top Header */}
        <div className="p-5 sm:p-6 border-b border-slate-200/70 flex items-start justify-between bg-slate-50/80 backdrop-blur-sm">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200">
                {subject?.title || 'Mata Pelajaran'}
              </span>
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-200/80 text-slate-700">
                {module.grade}
              </span>
              <span className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                {module.duration}
              </span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">
              {module.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors ml-3"
            aria-label="Tutup Materi"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-5 sm:p-8 overflow-y-auto space-y-6 text-slate-700 leading-relaxed text-sm">

          {/* Summary Callout Box */}
          <div className="p-4 sm:p-5 rounded-2xl bg-teal-50/70 border border-teal-200/70 flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-teal-700 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-teal-900 uppercase tracking-wide">
                Rangkuman Inti Bab Ini
              </h4>
              <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-relaxed">
                {module.summary}
              </p>
            </div>
          </div>

          {/* Video Animasi Pembelajaran Interaktif */}
          {module.videoEmbedUrl && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                  <Film className="w-4 h-4 text-teal-700" />
                  <span>Video Animasi Penjelasan Materi</span>
                </h4>
                <span className="text-[10px] font-bold text-teal-800 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
                  YouTube Player Aktif
                </span>
              </div>
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-950 shadow-md">
                <iframe
                  src={`${module.videoEmbedUrl}?rel=0`}
                  title={module.title}
                  className="absolute inset-0 w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          )}

          {/* Formatted Content */}
          <div className="prose prose-slate max-w-none space-y-4">
            {module.content.split('\n\n').map((paragraph, idx) => {
              if (paragraph.startsWith('### ')) {
                return (
                  <h3 key={idx} className="font-display text-lg font-extrabold text-slate-900 pt-2 border-b border-slate-200/70 pb-1.5">
                    {paragraph.replace('### ', '')}
                  </h3>
                );
              }
              if (paragraph.startsWith('#### ')) {
                return (
                  <h4 key={idx} className="font-display text-base font-bold text-slate-800 pt-1">
                    {paragraph.replace('#### ', '')}
                  </h4>
                );
              }
              return (
                <p key={idx} className="text-slate-600 leading-relaxed">
                  {paragraph}
                </p>
              );
            })}
          </div>

          {/* Key Takeaways Section */}
          {module.keyPoints && module.keyPoints.length > 0 && (
            <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-3">
              <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wide flex items-center gap-1.5">
                <Bookmark className="w-3.5 h-3.5 text-amber-600" />
                <span>Poin Penting untuk Diingat (Ujian / Kuis)</span>
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                {module.keyPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Completed State Celebration */}
          {isCompleted && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-in zoom-in-95 duration-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-xs font-bold">Luar Biasa! Modul Berhasil Dituntaskan!</h5>
                  <p className="text-[11px] text-emerald-700">+25 XP ditambahkan ke riwayat belajarmu.</p>
                </div>
              </div>
              <a
                href="#kuis"
                onClick={onClose}
                className="text-xs font-bold bg-white px-3.5 py-2 rounded-xl border border-emerald-300 text-emerald-700 hover:bg-emerald-100 inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Uji di Kuis</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

        </div>

        {/* Modal Bottom Actions */}
        <div className="p-4 sm:p-5 border-t border-slate-200/70 bg-slate-50 flex items-center justify-between gap-3">
          <button
            onClick={handleLike}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              hasLiked
                ? 'bg-rose-50 text-rose-600 border border-rose-200'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            <ThumbsUp className="w-3.5 h-3.5" />
            <span>{likes} Suka</span>
          </button>

          <button
            onClick={() => setIsCompleted(!isCompleted)}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              isCompleted
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20'
                : 'bg-gradient-to-r from-teal-700 to-emerald-600 hover:from-teal-800 hover:to-emerald-700 text-white shadow-md shadow-teal-700/20'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isCompleted ? 'Selesai Dibaca ✓' : 'Tandai Sudah Dipelajari'}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
