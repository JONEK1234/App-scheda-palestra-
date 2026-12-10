import React, { useState, useEffect } from 'react';
import {
  X,
  Play,
  Video,
  Info,
  AlertTriangle,
  CheckCircle2,
  Hand,
  ExternalLink,
  Image as ImageIcon,
  ZoomIn,
  Layers,
  ChevronRight,
} from 'lucide-react';
import { Exercise } from '../types/workout';
import { ExerciseIllustration } from './ExerciseIllustration';

interface ExerciseModalProps {
  exercise: Exercise | null;
  onClose: () => void;
  accentColor?: string;
}

export const ExerciseModal: React.FC<ExerciseModalProps> = ({
  exercise,
  onClose,
  accentColor = '#ef4444'
}) => {
  const [isVideoLoading, setIsVideoLoading] = useState(true);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [activeProgressionIdx, setActiveProgressionIdx] = useState(0);
  const [zoomedImage, setZoomedImage] = useState<{ url: string; label?: string } | null>(null);

  useEffect(() => {
    setActiveVideoIndex(0);
    setActiveProgressionIdx(0);
    setIsVideoLoading(true);
    setZoomedImage(null);
  }, [exercise?.id]);

  if (!exercise) return null;

  const videoList =
    exercise.extraVideos && exercise.extraVideos.length > 0
      ? exercise.extraVideos
      : [{ title: exercise.videoTitle, url: exercise.videoTutorialUrl }];

  const currentVideo = videoList[activeVideoIndex] || videoList[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div
        className="w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden relative my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-zinc-900/90 border-b border-zinc-800/80 sticky top-0 z-20 backdrop-blur-md">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: accentColor }}
            />
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-black text-white tracking-tight leading-tight">
                {exercise.name}
              </h2>
              <span className="text-xs text-zinc-400 font-medium">
                {exercise.category} • <strong className="text-zinc-200">{exercise.prescription}</strong>
                {exercise.defaultWeightKg && (
                  <span> • Carico: <strong className="text-red-400">{exercise.defaultWeightKg} kg</strong></span>
                )}
                {exercise.weightNote && (
                  <span className="block text-amber-400 text-[11px] font-semibold mt-0.5">
                    ⚡ {exercise.weightNote}
                  </span>
                )}
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-zinc-800/80 text-zinc-400 hover:text-white hover:bg-zinc-700 transition cursor-pointer shrink-0"
            aria-label="Chiudi guida esercizio"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-4 sm:p-5 space-y-6 text-zinc-200">
          {/* Reference Images (Full-width clear display, or fallback SVG Illustration) */}
          {exercise.referenceImages && exercise.referenceImages.length > 0 ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span className="font-bold uppercase tracking-wider text-[11px] text-white flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4 text-emerald-400" />
                  <span>Immagini Illustrative & Postura</span>
                </span>
                <span className="text-[11px] text-zinc-400">
                  Tocca per zoom schermo intero
                </span>
              </div>

              <div className="space-y-3">
                {exercise.referenceImages.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setZoomedImage(img)}
                    className="group w-full rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 hover:border-emerald-500/60 transition text-left cursor-pointer block shadow-lg"
                  >
                    <div className="w-full bg-[#f4f4f2] flex items-center justify-center">
                      <img
                        src={img.url}
                        alt={img.label || exercise.name}
                        className="w-full h-auto max-h-[520px] object-contain mx-auto"
                      />
                    </div>
                    <div className="px-3.5 py-2.5 bg-zinc-900/95 border-t border-zinc-800 flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-zinc-200 truncate">
                        {img.label || `Immagine ${idx + 1}`}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 font-semibold shrink-0">
                        <ZoomIn className="w-3.5 h-3.5 group-hover:scale-110 transition" />
                        <span>Ingrandisci</span>
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span className="font-semibold uppercase tracking-wider text-[11px] text-zinc-400">
                  Schema Esecuzione & Anatomia
                </span>
                <span className="text-[11px] font-mono text-zinc-400">
                  {exercise.prescription}
                </span>
              </div>
              <ExerciseIllustration
                illustrationKey={exercise.illustrationKey}
                className="w-full h-48 sm:h-56"
                accentColor={accentColor}
              />
            </div>
          )}

          {/* Progression Images Sequence (Full-width Interactive Step Viewer 1 -> 2 -> 3) */}
          {exercise.progressionImages && exercise.progressionImages.length > 0 && (
            <div className="space-y-3 bg-zinc-900/60 border border-amber-500/30 rounded-2xl p-3.5 sm:p-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                  <Layers className="w-4 h-4 text-amber-400" />
                  <span>Progressione Esecuzione ({exercise.progressionImages.length} Fasi)</span>
                </div>
                <span className="text-[11px] font-bold text-amber-300 bg-amber-500/15 px-2.5 py-0.5 rounded-full border border-amber-500/30">
                  Fase {activeProgressionIdx + 1} di {exercise.progressionImages.length}
                </span>
              </div>

              {/* Phase Selector Pills */}
              <div className="flex flex-wrap gap-1.5">
                {exercise.progressionImages.map((stepImg, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveProgressionIdx(idx)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 border ${
                      activeProgressionIdx === idx
                        ? 'bg-amber-500 text-black border-amber-400 shadow-sm'
                        : 'bg-zinc-950 text-zinc-300 hover:text-white border-zinc-800'
                    }`}
                  >
                    <span>{stepImg.stepLabel}</span>
                  </button>
                ))}
              </div>

              {/* Active Progression Image Full-Width */}
              {(() => {
                const currentStep = exercise.progressionImages[activeProgressionIdx] || exercise.progressionImages[0];
                return (
                  <div className="rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950 shadow-lg">
                    <button
                      type="button"
                      onClick={() => setZoomedImage({ url: currentStep.url, label: currentStep.stepLabel })}
                      className="w-full block cursor-pointer group relative bg-[#f4f4f2]"
                    >
                      <img
                        src={currentStep.url}
                        alt={currentStep.stepLabel}
                        className="w-full h-auto max-h-[480px] object-contain mx-auto"
                      />
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/80 text-white text-[11px] font-bold border border-zinc-700">
                        <ZoomIn className="w-3.5 h-3.5 text-amber-400" />
                        <span>Zoom</span>
                      </span>
                    </button>

                    <div className="px-3.5 py-2.5 bg-zinc-900/95 border-t border-zinc-800 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        disabled={activeProgressionIdx === 0}
                        onClick={() => setActiveProgressionIdx((i) => Math.max(0, i - 1))}
                        className="px-3 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 disabled:opacity-35 text-xs font-bold text-white cursor-pointer disabled:cursor-not-allowed"
                      >
                        ← Precedente
                      </button>
                      <span className="text-xs font-bold text-amber-300 truncate">
                        {currentStep.stepLabel}
                      </span>
                      <button
                        type="button"
                        disabled={activeProgressionIdx >= exercise.progressionImages.length - 1}
                        onClick={() => setActiveProgressionIdx((i) => Math.min(exercise.progressionImages!.length - 1, i + 1))}
                        className="px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-35 text-xs font-bold text-black cursor-pointer disabled:cursor-not-allowed"
                      >
                        Successiva →
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* Video Tutorial Section */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
                <Video className="w-4 h-4 text-red-500" />
                <span>Video Tutorial Movimento</span>
              </div>
              <a
                href={currentVideo.url.replace('youtube-nocookie.com/embed/', 'youtube.com/watch?v=').replace('embed/', 'watch?v=')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] text-zinc-400 hover:text-red-400 transition"
              >
                <span>Apri su YouTube</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Multiple Videos Switcher if available */}
            {videoList.length > 1 && (
              <div className="flex flex-wrap gap-2">
                {videoList.map((vid, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      if (idx !== activeVideoIndex) {
                        setIsVideoLoading(true);
                        setActiveVideoIndex(idx);
                      }
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 border ${
                      activeVideoIndex === idx
                        ? 'bg-red-600 text-white border-red-500 shadow-sm'
                        : 'bg-zinc-900 text-zinc-400 hover:text-white border-zinc-800'
                    }`}
                  >
                    <Play className="w-3 h-3" />
                    <span>{vid.title}</span>
                  </button>
                ))}
              </div>
            )}

            <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black border border-zinc-800 shadow-lg">
              {isVideoLoading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-950 text-zinc-400 z-10">
                  <Play className="w-8 h-8 text-red-500 animate-pulse mb-2" />
                  <span className="text-xs">Caricamento video tutorial...</span>
                </div>
              )}
              <iframe
                key={currentVideo.url}
                src={`${currentVideo.url}?rel=0&modestbranding=1`}
                title={currentVideo.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                onLoad={() => setIsVideoLoading(false)}
              />
            </div>
          </div>

          {/* Grip (Presa Corretta) Card */}
          <div className="bg-zinc-900/80 rounded-xl p-4 border border-zinc-800 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
              <Hand className="w-4 h-4 text-amber-400" />
              <span>Presa & Impugnatura Corretta</span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed font-medium">
              {exercise.gripType}
            </p>
          </div>

          {/* Step-by-Step Description */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
              <Info className="w-4 h-4 text-sky-400" />
              <span>Esecuzione Tecnica Passo-Passo</span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed bg-zinc-900/40 p-3.5 rounded-xl border border-zinc-800/60">
              {exercise.setupDescription}
            </p>

            <div className="space-y-2">
              {exercise.executionSteps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-zinc-900/60 p-3 rounded-xl border border-zinc-800/40">
                  <span className="w-5 h-5 rounded-md bg-zinc-800 text-zinc-200 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-snug">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Detailed Structured Sections (if provided) */}
          {exercise.detailedSections && exercise.detailedSections.length > 0 && (
            <div className="space-y-3">
              {exercise.detailedSections.map((sec, sIdx) => (
                <div
                  key={sIdx}
                  className="bg-zinc-900/70 border border-zinc-800 rounded-xl p-4 space-y-2"
                >
                  <h4 className="text-xs sm:text-sm font-black text-sky-300 uppercase tracking-wide">
                    {sec.title}
                  </h4>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-300 list-disc list-inside">
                    {sec.items.map((item, iIdx) => (
                      <li key={iIdx} className="leading-snug">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {/* Key Tips & Muscle Focus */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* Tips */}
            <div className="bg-emerald-950/20 border border-emerald-500/20 rounded-xl p-3.5 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 uppercase tracking-wide">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Consigli Chiave</span>
              </div>
              <ul className="space-y-1.5 text-xs text-zinc-300 list-disc list-inside">
                {exercise.keyTips.map((tip, idx) => (
                  <li key={idx} className="leading-snug">
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            {/* Common Mistakes */}
            <div className="bg-rose-950/20 border border-rose-500/20 rounded-xl p-3.5 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-rose-400 uppercase tracking-wide">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>Errori da Evitare</span>
              </div>
              <ul className="space-y-1.5 text-xs text-zinc-300 list-disc list-inside">
                {exercise.commonMistakes.map((err, idx) => (
                  <li key={idx} className="leading-snug">
                    {err}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Muscle tags */}
          <div className="pt-2 border-t border-zinc-800/80">
            <span className="text-[11px] font-semibold text-zinc-400 block mb-2 uppercase tracking-wider">
              Muscoli Coinvolti
            </span>
            <div className="flex flex-wrap gap-1.5">
              {exercise.targetMuscles.map((muscle, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-[11px] font-medium text-zinc-300"
                >
                  {muscle}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3 bg-zinc-900/90 border-t border-zinc-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-semibold text-xs tracking-wide transition cursor-pointer"
          >
            Chiudi Scheda
          </button>
        </div>
      </div>

      {/* Fullscreen Image Zoom Lightbox */}
      {zoomedImage && (
        <div
          className="fixed inset-0 z-[60] bg-black/95 flex flex-col items-center justify-center p-4 animate-fade-in"
          onClick={(e) => {
            e.stopPropagation();
            setZoomedImage(null);
          }}
        >
          <div className="w-full max-w-4xl flex items-center justify-between mb-3">
            <span className="text-xs sm:text-sm font-bold text-zinc-200 truncate">
              {zoomedImage.label || exercise.name}
            </span>
            <button
              type="button"
              onClick={() => setZoomedImage(null)}
              className="p-2 rounded-xl bg-zinc-900 border border-zinc-700 text-white hover:bg-zinc-800 cursor-pointer"
              aria-label="Chiudi immagine ingrandita"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <img
            src={zoomedImage.url}
            alt={zoomedImage.label || exercise.name}
            className="max-w-full max-h-[82vh] object-contain rounded-xl border border-zinc-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};
