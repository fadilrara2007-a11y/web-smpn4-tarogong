import React, { useState, useEffect } from 'react';
import {
  Flame,
  Clock,
  Trophy,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowRight,
  Award,
  Zap
} from 'lucide-react';
import { quizData } from '../../data/quizData';

export default function InteractiveQuiz() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(quizData.timePerQuestionSeconds);
  const [userAnswers, setUserAnswers] = useState([]);
  const [quizStarted, setQuizStarted] = useState(false);

  const questions = quizData.questions;
  const currentQ = questions[currentQuestionIndex];

  // Timer Effect
  useEffect(() => {
    if (!quizStarted || isQuizCompleted || isAnswerSubmitted) return;

    if (timeLeft <= 0) {
      handleTimeUp();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, quizStarted, isQuizCompleted, isAnswerSubmitted]);

  const handleTimeUp = () => {
    setIsAnswerSubmitted(true);
    setUserAnswers((prev) => [
      ...prev,
      {
        questionId: currentQ.id,
        selectedKey: null,
        isCorrect: false,
        correctKey: currentQ.correctKey
      }
    ]);
  };

  const handleSelectOption = (key) => {
    if (isAnswerSubmitted) return;
    setSelectedAnswer(key);
  };

  const handleSubmitAnswer = () => {
    if (!selectedAnswer || isAnswerSubmitted) return;

    const isCorrect = selectedAnswer === currentQ.correctKey;
    if (isCorrect) {
      setScore((prev) => prev + currentQ.points);
    }

    setIsAnswerSubmitted(true);
    setUserAnswers((prev) => [
      ...prev,
      {
        questionId: currentQ.id,
        selectedKey: selectedAnswer,
        isCorrect: isCorrect,
        correctKey: currentQ.correctKey
      }
    ]);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex + 1 < questions.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setIsAnswerSubmitted(false);
      setTimeLeft(quizData.timePerQuestionSeconds);
    } else {
      setIsQuizCompleted(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setIsAnswerSubmitted(false);
    setScore(0);
    setIsQuizCompleted(false);
    setTimeLeft(quizData.timePerQuestionSeconds);
    setUserAnswers([]);
    setQuizStarted(true);
  };

  return (
    <section id="kuis" className="py-16 md:py-24 bg-gradient-to-b from-slate-50/70 via-teal-50/20 to-white relative overflow-hidden border-t border-slate-200/70">

      {/* Background Decorative Pattern & Blurs */}
      <div className="absolute inset-0 bg-dot-pattern opacity-35 pointer-events-none -z-20"></div>
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-teal-200/25 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute top-10 right-0 w-80 h-80 bg-amber-200/20 rounded-full blur-3xl pointer-events-none -z-10"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200/80 mb-3">
            <Flame className="w-3.5 h-3.5 text-amber-600" />
            <span>Zona Uji Kompetensi Interaktif</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Tantangan Kuis Cerdas Siswa
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
            Uji sejauh mana pemahaman materi IPA, Matematika, Informatika & Bahasa dengan timer dan evaluasi instan.
          </p>
        </div>

        {/* State 1: Start Screen */}
        {!quizStarted && (
          <div className="bg-white rounded-2xl p-8 sm:p-12 border border-slate-200/70 shadow-elevated text-center space-y-6 max-w-2xl mx-auto relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-teal-700 via-emerald-500 to-amber-500"></div>

            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-teal-700 to-emerald-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-teal-700/25">
              <Trophy className="w-10 h-10 text-amber-300" />
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-2xl font-extrabold text-slate-900">
                Siap Menjawab 5 Soal Tantangan?
              </h3>
              <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
                Setiap soal memiliki batas waktu <strong className="text-slate-900">{quizData.timePerQuestionSeconds} detik</strong>.
                Skor dan ulasan jawaban benar akan langsung ditampilkan!
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 max-w-md mx-auto text-center py-2">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <span className="text-[11px] text-slate-500 block font-semibold">Total Soal</span>
                <span className="font-display text-lg font-extrabold text-slate-900">5 Butir</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-teal-50/70 border border-teal-200/70">
                <span className="text-[11px] text-teal-700 block font-semibold">Waktu / Soal</span>
                <span className="font-display text-lg font-extrabold text-teal-800">30 Detik</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200/70">
                <span className="text-[11px] text-emerald-700 block font-semibold">Maks. Skor</span>
                <span className="font-display text-lg font-extrabold text-emerald-800">100 Poin</span>
              </div>
            </div>

            <button
              onClick={() => setQuizStarted(true)}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl text-sm sm:text-base font-bold text-white bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-600 hover:from-teal-800 hover:to-emerald-700 shadow-lg shadow-teal-700/25 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
            >
              <Zap className="w-5 h-5 text-amber-300" />
              <span>Mulai Kerjakan Kuis Sekarang</span>
            </button>
          </div>
        )}

        {/* State 2: Active Question Playing */}
        {quizStarted && !isQuizCompleted && (
          <div className="bg-white rounded-2xl p-6 sm:p-9 border border-slate-200/70 shadow-elevated space-y-6">

            {/* Top Bar: Progress, Timer & Subject */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Soal {currentQuestionIndex + 1} dari {questions.length}
                </span>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200/80">
                  {currentQ.subject}
                </span>
              </div>

              {/* Timer Pill */}
              <div
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-bold text-xs sm:text-sm tabular-nums ${
                  timeLeft <= 10
                    ? 'bg-rose-100 text-rose-700 border border-rose-200 animate-pulse'
                    : 'bg-amber-50 text-amber-800 border border-amber-200/80'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span>{timeLeft}s</span>
              </div>
            </div>

            {/* Quiz Progress Bar */}
            <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden p-0.5">
              <div
                className="h-full bg-gradient-to-r from-teal-700 to-emerald-500 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
              ></div>
            </div>

            {/* Question Statement */}
            <div className="py-1">
              <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 rounded-lg mb-3 inline-block">
                Topik: {currentQ.badge}
              </span>
              <h3 className="font-display text-lg sm:text-xl font-extrabold text-slate-900 leading-relaxed">
                {currentQ.question}
              </h3>
            </div>

            {/* Options List */}
            <div className="space-y-3">
              {currentQ.options.map((opt) => {
                const isSelected = selectedAnswer === opt.key;
                const isCorrect = opt.key === currentQ.correctKey;

                let optionStyle = 'bg-white border-slate-200/80 hover:border-teal-400 hover:bg-teal-50/40 text-slate-700';

                if (isAnswerSubmitted) {
                  if (isCorrect) {
                    optionStyle = 'bg-emerald-50 border-emerald-400 text-emerald-950 ring-2 ring-emerald-500/20';
                  } else if (isSelected && !isCorrect) {
                    optionStyle = 'bg-rose-50 border-rose-400 text-rose-950 ring-2 ring-rose-500/20';
                  } else {
                    optionStyle = 'bg-slate-50 border-slate-200 opacity-55 text-slate-500';
                  }
                } else if (isSelected) {
                  optionStyle = 'bg-teal-50/90 border-teal-600 text-teal-950 ring-2 ring-teal-500/20 font-bold';
                }

                return (
                  <button
                    key={opt.key}
                    disabled={isAnswerSubmitted}
                    onClick={() => handleSelectOption(opt.key)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-3 ${optionStyle}`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-extrabold flex-shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-teal-700 text-white'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {opt.key}
                      </div>
                      <span className="text-xs sm:text-sm font-semibold leading-relaxed">
                        {opt.text}
                      </span>
                    </div>

                    {isAnswerSubmitted && isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                    )}
                    {isAnswerSubmitted && isSelected && !isCorrect && (
                      <XCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Feedback Explanation Card */}
            {isAnswerSubmitted && (
              <div
                className={`p-4 sm:p-5 rounded-2xl border animate-in fade-in duration-300 ${
                  selectedAnswer === currentQ.correctKey
                    ? 'bg-emerald-50/90 border-emerald-200 text-emerald-950'
                    : 'bg-amber-50/90 border-amber-200 text-amber-950'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider mb-1">
                  {selectedAnswer === currentQ.correctKey ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Jawaban Tepat! (+{currentQ.points} Poin)</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-rose-600" />
                      <span>Kurang Tepat! Kunci Jawaban: {currentQ.correctKey}</span>
                    </>
                  )}
                </div>
                <p className="text-xs sm:text-sm mt-1 leading-relaxed">
                  {currentQ.explanation}
                </p>
              </div>
            )}

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">
                Skor Saat Ini: <strong className="text-teal-700 text-sm tabular-nums">{score}</strong> Poin
              </span>

              {!isAnswerSubmitted ? (
                <button
                  disabled={!selectedAnswer}
                  onClick={handleSubmitAnswer}
                  className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white transition-all ${
                    selectedAnswer
                      ? 'bg-gradient-to-r from-teal-700 to-emerald-600 hover:from-teal-800 hover:to-emerald-700 shadow-md shadow-teal-700/20 active:scale-95'
                      : 'bg-slate-200 cursor-not-allowed text-slate-400'
                  }`}
                >
                  Kirim Jawaban
                </button>
              ) : (
                <button
                  onClick={handleNextQuestion}
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-teal-700 to-emerald-600 hover:from-teal-800 hover:to-emerald-700 shadow-md shadow-teal-700/20 active:scale-95 transition-all"
                >
                  <span>{currentQuestionIndex + 1 < questions.length ? 'Soal Berikutnya' : 'Lihat Hasil Akhir'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>

          </div>
        )}

        {/* State 3: Quiz Result Summary */}
        {isQuizCompleted && (
          <div className="bg-white rounded-2xl p-8 sm:p-12 border border-slate-200/70 shadow-elevated text-center space-y-6 max-w-2xl mx-auto animate-in zoom-in-95 duration-300 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 via-emerald-500 to-teal-700"></div>

            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-amber-400 to-amber-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-amber-500/25">
              <Award className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 uppercase tracking-wider">
                Kuis Berhasil Diselesaikan
              </span>
              <h3 className="font-display text-3xl font-extrabold text-slate-900">
                Hasil Akhir: {score} / 100 Poin
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                {score >= 80
                  ? '🎉 Luar biasa! Pemahamanmu sangat matang dan siap menghadapi ujian sekolah!'
                  : score >= 60
                  ? '👍 Kerja bagus! Pelajari kembali ulasan modul materi untuk menyempurnakan skormu.'
                  : '💪 Jangan patah semangat! Kamu bisa mengulang kembali kuis ini kapan saja.'}
              </p>
            </div>

            {/* Answer Breakdown Pills */}
            <div className="flex items-center justify-center gap-2.5 py-2">
              {userAnswers.map((ans, idx) => (
                <div
                  key={idx}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-extrabold text-white shadow-sm ${
                    ans.isCorrect ? 'bg-emerald-500' : 'bg-rose-500'
                  }`}
                  title={`Soal ${idx + 1}: ${ans.isCorrect ? 'Benar' : 'Salah'}`}
                >
                  {idx + 1}
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
              <button
                onClick={handleRestartQuiz}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-teal-700 to-emerald-600 hover:from-teal-800 hover:to-emerald-700 shadow-lg shadow-teal-700/25 transition-all"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Ulangi Kuis Lagi</span>
              </button>

              <a
                href="#materi"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 hover:border-teal-300 transition-all"
              >
                <span>Perdalam di Modul Materi</span>
              </a>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
