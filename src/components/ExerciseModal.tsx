import React, { useState, useEffect, useRef } from 'react';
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
  Maximize2,
  Minimize2,
  ArrowLeft,
  RefreshCw,
  WifiOff,
} from 'lucide-react';
import { Exercise } from '../types/workout';
import { ExerciseIllustration } from './ExerciseIllustration';
import { extractYoutubeId, preloadExerciseMedia } from '../utils/mediaPreloader';
import {
  getSavedProgressionIdx,
  saveProgressionIdx,
  getSavedLastRefIdx,
  saveLastRefIdx,
  saveCardPhotoIdx,
  getSavedZoomedPhoto,
  saveZoomedPhoto,
  clearSavedZoomedPhoto,
} from '../utils/photoState';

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
  const [isSlowVideo, setIsSlowVideo] = useState(false);
  const [videoReloadKey, setVideoReloadKey] = useState(0);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [activeProgressionIdx, setActiveProgressionIdx] = useState(0);
  const [lastRefIdx, setLastRefIdx] = useState<number | null>(null);
  const [zoomedImage, setZoomedImage] = useState<{ url: string; label?: string } | null>(null);
  const [isVideoFullscreen, setIsVideoFullscreen] = useState(false);
  const [thumbErrorMap, setThumbErrorMap] = useState<Record<string, boolean>>({});
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const fullscreenContainerRef = useRef<HTMLDivElement | null>(null);
  const refImageBtnRefs = useRef<Record<number, HTMLButtonElement | null>>({});

  useEffect(() => {
    setActiveVideoIndex(0);
    setIsVideoLoading(true);
    setIsSlowVideo(false);
    setVideoReloadKey(0);
    setIsVideoFullscreen(false);
    setThumbErrorMap({});

    if (exercise) {
      const savedProg = getSavedProgressionIdx(
        exercise.id,
        exercise.progressionImages?.length || 0
      );
      setActiveProgressionIdx(savedProg);

      const savedRef = getSavedLastRefIdx(
        exercise.id,
        exercise.referenceImages?.length || 0
      );
      setLastRefIdx(savedRef);

      const savedZoom = getSavedZoomedPhoto();
      if (savedZoom && savedZoom.exerciseId === exercise.id) {
        const refIdx = exercise.referenceImages?.findIndex((i) => i.url === savedZoom.url) ?? -1;
        const progIdx = exercise.progressionImages?.findIndex((i) => i.url === savedZoom.url) ?? -1;
        if (refIdx >= 0 || progIdx >= 0) {
          setZoomedImage({ url: savedZoom.url, label: savedZoom.label });
          if (progIdx >= 0) {
            setActiveProgressionIdx(progIdx);
          }
          if (refIdx >= 0) {
            setLastRefIdx(refIdx);
          }
        } else {
          clearSavedZoomedPhoto();
          setZoomedImage(null);
        }
      } else {
        setZoomedImage(null);
        if (savedRef !== null && savedRef > 0) {
          window.setTimeout(() => {
            refImageBtnRefs.current[savedRef]?.scrollIntoView({
              behavior: 'smooth',
              block: 'center',
            });
          }, 120);
        }
      }

      preloadExerciseMedia(exercise);
    } else {
      setActiveProgressionIdx(0);
      setLastRefIdx(null);
      setZoomedImage(null);
    }
  }, [exercise?.id]);

  // Detect slow loading (>5.5s) in the gym so user gets 1-tap reload instead of toggling Wi-Fi/airplane mode
  useEffect(() => {
    if (!isVideoFullscreen || !isVideoLoading) {
      setIsSlowVideo(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setIsSlowVideo(true);
    }, 5500);
    return () => window.clearTimeout(timer);
  }, [isVideoFullscreen, isVideoLoading, videoReloadKey, activeVideoIndex]);

  // Auto-recover video and YouTube thumbnails the instant connection comes back in the gym
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setThumbErrorMap({});
      if (isVideoFullscreen && (isVideoLoading || isSlowVideo)) {
        setIsVideoLoading(true);
        setIsSlowVideo(false);
        setVideoReloadKey((k) => k + 1);
      }
    };
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [isVideoFullscreen, isVideoLoading, isSlowVideo]);

  // Allow Escape key to exit fullscreen video or zoomed image cleanly
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isVideoFullscreen) {
          setIsVideoFullscreen(false);
        } else if (zoomedImage) {
          clearSavedZoomedPhoto();
          setZoomedImage(null);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVideoFullscreen, zoomedImage]);

  if (!exercise) return null;

  const videoList =
    exercise.extraVideos && exercise.extraVideos.length > 0
      ? exercise.extraVideos
      : [{ title: exercise.videoTitle, url: exercise.videoTutorialUrl }];

  const currentVideo = videoList[activeVideoIndex] || videoList[0];
  const currentVideoId = extractYoutubeId(currentVideo.url);
  const youtubeWatchUrl = currentVideoId
    ? `https://www.youtube.com/watch?v=${currentVideoId}`
    : currentVideo.url.replace('embed/', 'watch?v=');
  const youtubeThumbUrl = currentVideoId
    ? `https://i.ytimg.com/vi/${currentVideoId}/mqdefault.jpg`
    : null;

  const openZoomedImage = (img: { url: string; label?: string }) => {
    setZoomedImage(img);
    saveZoomedPhoto({ exerciseId: exercise.id, url: img.url, label: img.label });
  };

  const closeZoomedImage = () => {
    clearSavedZoomedPhoto();
    setZoomedImage(null);
  };

  const handleOpenReferenceZoom = (img: { url: string; label?: string }, idx: number) => {
    setLastRefIdx(idx);
    saveLastRefIdx(exercise.id, idx);
    saveCardPhotoIdx(exercise.id, idx);
    window.dispatchEvent(
      new CustomEvent('ironroutine-photo-changed', {
        detail: { exerciseId: exercise.id, idx },
      })
    );
    openZoomedImage(img);
  };

  const handleSelectProgressionIdx = (idx: number) => {
    setActiveProgressionIdx(idx);
    saveProgressionIdx(exercise.id, idx);
  };

  const openVideoFullscreen = (idx?: number) => {
    if (typeof idx === 'number') {
      setActiveVideoIndex(idx);
    }
    setIsVideoLoading(true);
    setIsSlowVideo(false);
    setIsVideoFullscreen(true);
  };

  const reloadFullscreenVideo = () => {
    setIsVideoLoading(true);
    setIsSlowVideo(false);
    setVideoReloadKey((k) => k + 1);
  };

  const exitVideoFullscreen = () => {
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    setIsVideoFullscreen(false);
  };

  const triggerNativeFullscreen = () => {
    const el = fullscreenContainerRef.current;
    if (el && el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 safe-top-modal bg-black/85 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div
        className="w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden relative my-auto max-h-[88dvh] flex flex-col"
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
                    ref={(el) => {
                      refImageBtnRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => handleOpenReferenceZoom(img, idx)}
                    className={`group w-full rounded-2xl overflow-hidden bg-zinc-900 border transition text-left cursor-pointer block shadow-lg ${
                      lastRefIdx === idx
                        ? 'border-emerald-500 ring-1 ring-emerald-500/40'
                        : 'border-zinc-800 hover:border-emerald-500/60'
                    }`}
                  >
                    <div className="w-full bg-[#f4f4f2] flex items-center justify-center">
                      <img
                        src={img.url}
                        alt={img.label || exercise.name}
                        decoding="async"
                        loading="eager"
                        className="w-full h-auto max-h-[520px] object-contain mx-auto"
                      />
                    </div>
                    <div className="px-3.5 py-2.5 bg-zinc-900/95 border-t border-zinc-800 flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-zinc-200 truncate">
                        {img.label || `Immagine ${idx + 1}`}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        {lastRefIdx === idx && (
                          <span className="text-[10px] font-bold text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-1.5 py-0.5 rounded-md">
                            Ultima
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 font-semibold">
                          <ZoomIn className="w-3.5 h-3.5 group-hover:scale-110 transition" />
                          <span>Ingrandisci</span>
                        </span>
                      </div>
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
                    onClick={() => handleSelectProgressionIdx(idx)}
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
                      onClick={() => openZoomedImage({ url: currentStep.url, label: currentStep.stepLabel })}
                      className="w-full block cursor-pointer group relative bg-[#f4f4f2]"
                    >
                      <img
                        src={currentStep.url}
                        alt={currentStep.stepLabel}
                        decoding="async"
                        loading="eager"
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
                        onClick={() => handleSelectProgressionIdx(Math.max(0, activeProgressionIdx - 1))}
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
                        onClick={() => handleSelectProgressionIdx(Math.min(exercise.progressionImages!.length - 1, activeProgressionIdx + 1))}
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

          {/* Video Tutorial Section — Clicking opens Fullscreen Player */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
                <Video className="w-4 h-4 text-red-500" />
                <span>Video Tutorial Movimento</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => openVideoFullscreen(activeVideoIndex)}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 hover:text-emerald-300 transition cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Schermo Intero</span>
                </button>
                <a
                  href={youtubeWatchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-zinc-400 hover:text-red-400 transition"
                >
                  <span>Apri su YouTube</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Multiple Videos Switcher if available */}
            {videoList.length > 1 && (
              <div className="flex flex-wrap gap-2">
                {videoList.map((vid, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveVideoIndex(idx)}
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

            {/* Clickable Video Poster Card -> Opens directly in Fullscreen Player */}
            <button
              type="button"
              onClick={() => openVideoFullscreen(activeVideoIndex)}
              className="group relative w-full aspect-video rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800 hover:border-red-500/60 shadow-xl cursor-pointer block text-left"
              aria-label={`Riproduci a schermo intero: ${currentVideo.title}`}
            >
              {youtubeThumbUrl && !thumbErrorMap[currentVideo.url] ? (
                <img
                  src={youtubeThumbUrl}
                  alt={currentVideo.title}
                  decoding="async"
                  onError={() =>
                    setThumbErrorMap((prev) => ({ ...prev, [currentVideo.url]: true }))
                  }
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-95 group-hover:scale-[1.02] transition duration-300"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-zinc-900 via-zinc-950 to-black" />
              )}

              {/* Dark gradient overlay + Play & Fullscreen prompt */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/25 flex flex-col items-center justify-center p-4 text-center">
                <div className="w-16 h-16 rounded-full bg-red-600 group-hover:bg-red-500 text-white flex items-center justify-center shadow-2xl shadow-red-950/70 group-hover:scale-110 transition duration-200 border-2 border-white/20">
                  <Play className="w-7 h-7 fill-white ml-1" />
                </div>
                <span className="mt-3 px-3.5 py-1.5 rounded-full bg-black/80 border border-zinc-700 text-xs font-black text-white inline-flex items-center gap-1.5 backdrop-blur-sm">
                  <Maximize2 className="w-3.5 h-3.5 text-red-400" />
                  <span>Tocca per aprire a Schermo Intero</span>
                </span>
              </div>

              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] text-zinc-200 pointer-events-none">
                <span className="font-bold truncate bg-black/60 px-2.5 py-1 rounded-lg backdrop-blur-sm">
                  {currentVideo.title}
                </span>
              </div>
            </button>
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

      {/* Fullscreen Video Overlay (Plays at 100% viewport with unmistakable Exit controls) */}
      {isVideoFullscreen && (
        <div
          ref={fullscreenContainerRef}
          className="fixed inset-0 z-[70] bg-black text-white flex flex-col animate-fade-in"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Exit & Controls Bar */}
          <header className="shrink-0 bg-zinc-950/95 border-b border-zinc-800 px-3 sm:px-5 pb-3 safe-top-header-compact flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={exitVideoFullscreen}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-black transition active:scale-95 cursor-pointer shadow-lg"
            >
              <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
              <span>Esci da Schermo Intero</span>
            </button>

            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={reloadFullscreenVideo}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 hover:text-white text-xs font-semibold cursor-pointer active:scale-95 transition"
                title="Ricarica video se bloccato"
              >
                <RefreshCw className={`w-3.5 h-3.5 text-emerald-400 ${isVideoLoading ? 'animate-spin' : ''}`} />
                <span className="hidden xs:inline">Ricarica</span>
              </button>

              <button
                type="button"
                onClick={triggerNativeFullscreen}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-xs font-semibold cursor-pointer"
                title="Espandi a schermo intero browser"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Espandi</span>
              </button>

              <a
                href={youtubeWatchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-xs font-semibold"
              >
                <span className="hidden xs:inline">YouTube</span>
                <ExternalLink className="w-3.5 h-3.5 text-red-400" />
              </a>

              <button
                type="button"
                onClick={exitVideoFullscreen}
                className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 hover:text-white cursor-pointer"
                aria-label="Chiudi schermo intero"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </header>

          {/* Optional Multi-Video Switcher inside Fullscreen */}
          {videoList.length > 1 && (
            <div className="shrink-0 bg-zinc-950/90 border-b border-zinc-900 px-3 sm:px-5 py-2 flex items-center gap-2 overflow-x-auto">
              {videoList.map((vid, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    if (idx !== activeVideoIndex) {
                      setIsVideoLoading(true);
                      setIsSlowVideo(false);
                      setActiveVideoIndex(idx);
                    }
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer flex items-center gap-1.5 border ${
                    activeVideoIndex === idx
                      ? 'bg-red-600 text-white border-red-500'
                      : 'bg-zinc-900 text-zinc-400 hover:text-white border-zinc-800'
                  }`}
                >
                  <Play className="w-3 h-3" />
                  <span>{vid.title}</span>
                </button>
              ))}
            </div>
          )}

          {/* Full Viewport Player Area */}
          <div className="relative flex-1 w-full bg-black flex items-center justify-center overflow-hidden p-1 sm:p-4">
            {isVideoLoading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/95 text-zinc-300 z-10 p-5 text-center">
                {!isOnline ? (
                  <>
                    <WifiOff className="w-10 h-10 text-amber-400 mb-3" />
                    <span className="text-sm font-bold text-white mb-1">
                      Sei offline in questo momento
                    </span>
                    <span className="text-xs text-zinc-400 max-w-xs mb-4">
                      Le immagini degli esercizi restano visibili offline; il video si ricaricherà appena torna il segnale.
                    </span>
                  </>
                ) : (
                  <>
                    <Play className="w-10 h-10 text-red-500 animate-pulse mb-2" />
                    <span className="text-xs font-semibold">
                      Caricamento video a schermo intero...
                    </span>
                  </>
                )}

                {(isSlowVideo || !isOnline) && (
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={reloadFullscreenVideo}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition active:scale-95 cursor-pointer shadow-lg"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Ricarica Video</span>
                    </button>
                    <a
                      href={youtubeWatchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-100 text-xs font-bold"
                    >
                      <span>Apri App YouTube</span>
                      <ExternalLink className="w-3.5 h-3.5 text-red-400" />
                    </a>
                  </div>
                )}
              </div>
            )}
            <iframe
              key={`fs-${currentVideo.url}-${videoReloadKey}`}
              src={`${currentVideo.url}?autoplay=1&playsinline=1&rel=0&modestbranding=1&fs=1`}
              title={currentVideo.title}
              className="w-full h-full max-w-5xl rounded-xl border border-zinc-900"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
              onLoad={() => {
                setIsVideoLoading(false);
                setIsSlowVideo(false);
              }}
            />
          </div>

          {/* Bottom Easy-Thumb Exit Bar */}
          <footer className="shrink-0 bg-zinc-950/95 border-t border-zinc-800 px-4 py-2.5 flex items-center justify-between gap-3">
            <span className="text-xs text-zinc-400 font-semibold truncate">
              {currentVideo.title}
            </span>
            <button
              type="button"
              onClick={exitVideoFullscreen}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-white text-xs font-bold transition active:scale-95 cursor-pointer shrink-0"
            >
              <Minimize2 className="w-3.5 h-3.5 text-red-400" />
              <span>Riduci / Esci</span>
            </button>
          </footer>
        </div>
      )}

      {/* Fullscreen Image Zoom Lightbox */}
      {zoomedImage && (
        <div
          className="fixed inset-0 z-[70] bg-black/95 flex flex-col items-center justify-center p-4 safe-top-modal animate-fade-in"
          onClick={(e) => {
            e.stopPropagation();
            closeZoomedImage();
          }}
        >
          <div className="w-full max-w-4xl flex items-center justify-between mb-3">
            <span className="text-xs sm:text-sm font-bold text-zinc-200 truncate">
              {zoomedImage.label || exercise.name}
            </span>
            <button
              type="button"
              onClick={closeZoomedImage}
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
