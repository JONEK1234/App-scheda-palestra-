import React, { useState, useEffect } from 'react';
import { 
  Check, 
  HelpCircle, 
  Layers, 
  Timer, 
  Play, 
  Pause, 
  RotateCcw, 
  Dumbbell, 
  Flame, 
  ChevronRight, 
  Pencil,
  Save,
  MessageSquare,
  StickyNote
} from 'lucide-react';
import { Exercise, StoredSetLog } from '../types/workout';
import { ExerciseIllustration } from './ExerciseIllustration';
import { InlineEditable } from './InlineEditable';
import { preloadExerciseMedia } from '../utils/mediaPreloader';
import {
  getSavedCardPhotoIdx,
  saveCardPhotoIdx,
  saveLastRefIdx,
} from '../utils/photoState';

interface ExerciseCardProps {
  exercise: Exercise;
  exerciseIndex: number;
  setLogs: StoredSetLog[];
  onUpdateSetLog: (exerciseId: string, setIndex: number, log: Partial<StoredSetLog>) => void;
  onReorderSetLog?: (exerciseId: string, fromIndex: number, toIndex: number) => void;
  onApplyWeightToAllSets?: (exerciseId: string, weight: string) => void;
  onOpenTutorial: (exercise: Exercise) => void;
  onTriggerRestTimer: (restSeconds: number) => void;
  accentColor?: string;
  onEditExerciseText?: (exercise: Exercise) => void;
  isInlineEditing?: boolean;
  onUpdateExerciseField?: (exerciseId: string, field: string, value: string) => void;
  exerciseNote?: string;
  onUpdateExerciseNote?: (exerciseId: string, note: string) => void;
  onSaveToProgressive?: (exercise: Exercise) => void;
  lastSavedLabel?: string | null;
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({
  exercise,
  exerciseIndex,
  setLogs,
  onUpdateSetLog,
  onReorderSetLog,
  onApplyWeightToAllSets,
  onOpenTutorial,
  onTriggerRestTimer,
  accentColor = '#ef4444',
  onEditExerciseText,
  isInlineEditing = false,
  onUpdateExerciseField,
  exerciseNote = '',
  onUpdateExerciseNote,
  onSaveToProgressive,
  lastSavedLabel = null,
}) => {
  // Local state for countdown on time-based exercises (Tappeto, Plank, Cyclette, Vogatore)
  const [timeRemaining, setTimeRemaining] = useState<number>(exercise.timeDurationSeconds || 0);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [previewImgIdx, setPreviewImgIdx] = useState<number>(() =>
    getSavedCardPhotoIdx(exercise.id, exercise.referenceImages?.length || 0)
  );
  const [imgRetryTick, setImgRetryTick] = useState<number>(0);
  const [imgFailed, setImgFailed] = useState<boolean>(false);
  const [openSetNoteIdx, setOpenSetNoteIdx] = useState<number | null>(null);
  const [isExerciseNoteOpen, setIsExerciseNoteOpen] = useState<boolean>(false);
  const [justSaved, setJustSaved] = useState<boolean>(false);

  const handleSaveExercise = () => {
    if (!onSaveToProgressive) return;
    onSaveToProgressive(exercise);
    setJustSaved(true);
    setOpenSetNoteIdx(null);
    setIsExerciseNoteOpen(false);
    window.setTimeout(() => setJustSaved(false), 2200);
  };

  // Restore saved photo tab when exercise changes or syncs from modal
  useEffect(() => {
    setPreviewImgIdx(
      getSavedCardPhotoIdx(exercise.id, exercise.referenceImages?.length || 0)
    );
  }, [exercise.id, exercise.referenceImages?.length]);

  useEffect(() => {
    const handlePhotoSync = (e: Event) => {
      const detail = (e as CustomEvent<{ exerciseId: string; idx: number }>).detail;
      if (detail && detail.exerciseId === exercise.id) {
        const maxLen = exercise.referenceImages?.length || 0;
        if (maxLen > 0) {
          setPreviewImgIdx(Math.max(0, Math.min(maxLen - 1, detail.idx)));
        }
      }
    };
    window.addEventListener('ironroutine-photo-changed', handlePhotoSync);
    return () => window.removeEventListener('ironroutine-photo-changed', handlePhotoSync);
  }, [exercise.id, exercise.referenceImages?.length]);

  // Reset error state when image index or exercise changes
  useEffect(() => {
    setImgFailed(false);
  }, [previewImgIdx, exercise.id]);

  // Automatically retry failed images if connection drops and recovers in the gym
  useEffect(() => {
    if (!imgFailed) return;
    const handleOnline = () => {
      setImgFailed(false);
      setImgRetryTick((t) => t + 1);
    };
    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, [imgFailed]);

  // Sync timer if duration changes
  useEffect(() => {
    setTimeRemaining(exercise.timeDurationSeconds || 0);
  }, [exercise.timeDurationSeconds]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isTimerRunning && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining((prev: number) => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            onUpdateSetLog(exercise.id, 0, { completed: true });
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, timeRemaining, exercise.id, onUpdateSetLog]);

  const allCompleted = exercise.isTimeBased
    ? setLogs[0]?.completed
    : setLogs.length === exercise.setsCount && setLogs.every((s) => s?.completed);

  const formatTimerString = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div
      className={`relative rounded-2xl bg-zinc-950 border transition-all duration-200 overflow-hidden shadow-lg ${
        allCompleted
          ? 'border-emerald-500/40 bg-zinc-950/70 shadow-emerald-950/20'
          : exercise.isSuperset
          ? 'border-rose-600/40 shadow-rose-950/20'
          : 'border-zinc-800/90 hover:border-zinc-700/80'
      }`}
    >
      {/* Top Banner if Superset */}
      {exercise.isSuperset && (
        <div className="bg-gradient-to-r from-red-950/80 to-zinc-900 border-b border-red-500/30 px-3.5 py-1.5 flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5 text-red-400 font-bold tracking-wide">
            <Layers className="w-3.5 h-3.5" />
            <span>SUPERSET</span>
          </div>
          <span className="text-[11px] text-zinc-400 truncate max-w-[220px]">
            {exercise.supersetNote || 'Esegui in sequenza senza pausa'}
          </span>
        </div>
      )}

      {/* Main Card Header */}
      <div className="p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex items-start gap-3.5 flex-1 min-w-0">
          {/* Index Counter or Check Badge */}
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 font-bold text-sm transition-all ${
              allCompleted
                ? 'bg-emerald-500 text-black shadow-md shadow-emerald-500/30'
                : 'bg-zinc-900 border border-zinc-800 text-zinc-300'
            }`}
          >
            {allCompleted ? <Check className="w-5 h-5 stroke-[3]" /> : exerciseIndex + 1}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <InlineEditable
                isEditing={isInlineEditing}
                value={exercise.category}
                onChange={(val) => onUpdateExerciseField && onUpdateExerciseField(exercise.id, 'category', val)}
                className="px-2 py-0.5 rounded-md bg-zinc-900 border border-zinc-800 text-[10px] font-bold uppercase tracking-wider text-zinc-400"
              />
              <InlineEditable
                isEditing={isInlineEditing}
                value={exercise.prescription}
                onChange={(val) => onUpdateExerciseField && onUpdateExerciseField(exercise.id, 'prescription', val)}
                className="px-2 py-0.5 rounded-md font-mono text-xs font-bold text-white tracking-wide"
                style={{ backgroundColor: `${accentColor}33`, color: accentColor }}
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <InlineEditable
                isEditing={isInlineEditing}
                value={exercise.name}
                onChange={(val) => onUpdateExerciseField && onUpdateExerciseField(exercise.id, 'name', val)}
                as="h3"
                className="text-base sm:text-lg font-bold text-white tracking-tight leading-snug"
              />
              {(exercise.weightNote || isInlineEditing) && (
                <InlineEditable
                  isEditing={isInlineEditing}
                  value={exercise.weightNote || ''}
                  placeholder="+ Aggiungi nota carico"
                  onChange={(val) => onUpdateExerciseField && onUpdateExerciseField(exercise.id, 'weightNote', val)}
                  className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-amber-500/20 border border-amber-500/40 text-amber-300"
                />
              )}
            </div>

            <InlineEditable
              isEditing={isInlineEditing}
              value={exercise.setupDescription}
              onChange={(val) => onUpdateExerciseField && onUpdateExerciseField(exercise.id, 'setupDescription', val)}
              as="p"
              className="text-xs text-zinc-400 line-clamp-1 mt-0.5"
            />
          </div>
        </div>

        {/* Action Buttons: Edit Words & Open Tutorial */}
        <div className="flex items-center gap-1.5 self-stretch sm:self-auto shrink-0">
          {onEditExerciseText && (
            <button
              type="button"
              onClick={() => onEditExerciseText(exercise)}
              className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 hover:border-amber-500/50 text-zinc-400 hover:text-amber-400 transition active:scale-95 cursor-pointer shadow-sm"
              title={`Modifica testo per ${exercise.name}`}
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            onClick={() => onOpenTutorial(exercise)}
            onPointerEnter={() => preloadExerciseMedia(exercise)}
            onTouchStart={() => preloadExerciseMedia(exercise)}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 text-xs font-semibold hover:text-white transition active:scale-95 cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5 text-red-500" />
            <span>Guida & Video</span>
            <ChevronRight className="w-3 h-3 text-zinc-500" />
          </button>
        </div>
      </div>

      {/* Visual illustration preview bar (crisp full-width interactive trigger) */}
      <div className="px-4 sm:px-5 pb-3">
        {exercise.referenceImages && exercise.referenceImages.length > 0 ? (
          <div className="relative rounded-2xl overflow-hidden border border-zinc-800 hover:border-emerald-500/50 transition bg-zinc-950">
            {/* Switcher tabs when multiple images exist */}
            {exercise.referenceImages.length > 1 && (
              <div className="flex items-center gap-1.5 px-3 py-2 bg-zinc-900/95 border-b border-zinc-800 overflow-x-auto">
                {exercise.referenceImages.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPreviewImgIdx(idx);
                      saveCardPhotoIdx(exercise.id, idx);
                      saveLastRefIdx(exercise.id, idx);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition whitespace-nowrap cursor-pointer ${
                      previewImgIdx === idx
                        ? 'bg-emerald-500 text-black'
                        : 'bg-zinc-800 text-zinc-300 hover:text-white'
                    }`}
                  >
                    {idx + 1}. {img.label?.split('—')[0]?.trim() || `Foto ${idx + 1}`}
                  </button>
                ))}
              </div>
            )}

            <div
              onClick={() => onOpenTutorial(exercise)}
              onPointerEnter={() => preloadExerciseMedia(exercise)}
              onTouchStart={() => preloadExerciseMedia(exercise)}
              className="cursor-pointer group"
            >
              <div className="w-full bg-[#f4f4f2] flex items-center justify-center overflow-hidden min-h-[140px]">
                {imgFailed ? (
                  <div className="py-8 px-4 flex flex-col items-center justify-center text-center gap-2 bg-zinc-900 w-full">
                    <span className="text-xs font-semibold text-zinc-300">
                      Immagine non ancora caricata (connessione debole)
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setImgFailed(false);
                        setImgRetryTick((t) => t + 1);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-bold cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Ricarica immagine</span>
                    </button>
                  </div>
                ) : (
                  <img
                    key={`${(exercise.referenceImages[previewImgIdx] || exercise.referenceImages[0]).url}-${imgRetryTick}`}
                    src={
                      imgRetryTick > 0
                        ? `${(exercise.referenceImages[previewImgIdx] || exercise.referenceImages[0]).url}?r=${imgRetryTick}`
                        : (exercise.referenceImages[previewImgIdx] || exercise.referenceImages[0]).url
                    }
                    alt={(exercise.referenceImages[previewImgIdx] || exercise.referenceImages[0]).label || exercise.name}
                    loading={exerciseIndex < 3 ? 'eager' : 'lazy'}
                    decoding="async"
                    onError={() => setImgFailed(true)}
                    className="w-full max-h-72 sm:max-h-80 object-contain mx-auto"
                  />
                )}
              </div>

              {/* Bottom info strip */}
              <div className="px-3 py-2 bg-zinc-900/95 border-t border-zinc-800 flex items-center justify-between gap-2 text-[11px] text-zinc-300">
                <span className="font-semibold truncate">
                  {exercise.progressionImages && exercise.progressionImages.length > 0
                    ? `${exercise.referenceImages.length} Schemi + ${exercise.progressionImages.length} Progressione`
                    : (exercise.referenceImages[previewImgIdx] || exercise.referenceImages[0]).label || 'Immagine & Guida Tecnica'}
                </span>
                <span className="text-emerald-400 font-bold shrink-0">
                  Ingrandisci & Video →
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div
            onClick={() => onOpenTutorial(exercise)}
            className="relative rounded-xl overflow-hidden border border-zinc-900 hover:border-zinc-700/60 transition cursor-pointer group"
          >
            <ExerciseIllustration
              illustrationKey={exercise.illustrationKey}
              className="w-full h-28 sm:h-32"
              accentColor={accentColor}
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition flex items-center justify-center opacity-0 group-hover:opacity-100 pointer-events-none">
              <span className="px-3 py-1 rounded-full bg-black/80 text-white text-xs font-bold border border-zinc-700 backdrop-blur-sm">
                Tocca per ingrandire & video
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Interactive Work Section */}
      <div className="px-4 sm:px-5 pb-4 pt-1 border-t border-zinc-900">
        {exercise.isTimeBased ? (
          /* Time-based control for cardio or plank */
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-zinc-900/60 p-3 rounded-xl border border-zinc-800/80">
            <div className="flex items-center gap-2.5">
              <Timer className="w-4 h-4 text-red-500" />
              <div>
                <span className="text-xs font-bold text-white block">Cronometro Esercizio</span>
                <span className="text-[11px] text-zinc-400">Target: {exercise.prescription}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-mono text-lg font-black text-white">
                {formatTimerString(timeRemaining)}
              </span>

              <button
                onClick={() => setIsTimerRunning(!isTimerRunning)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold text-white flex items-center gap-1.5 transition active:scale-95 ${
                  isTimerRunning ? 'bg-amber-600 hover:bg-amber-500' : 'bg-red-600 hover:bg-red-500'
                }`}
              >
                {isTimerRunning ? (
                  <>
                    <Pause className="w-3.5 h-3.5" /> Pausa
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" /> {timeRemaining === 0 ? 'Ricomincia' : 'Avvia'}
                  </>
                )}
              </button>

              <button
                onClick={() => {
                  setIsTimerRunning(false);
                  setTimeRemaining(exercise.timeDurationSeconds || 0);
                  onUpdateSetLog(exercise.id, 0, { completed: false });
                }}
                className="p-1.5 rounded-lg bg-zinc-800 text-zinc-400 hover:text-white transition"
                title="Resetta tempo"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

                <button
                  onClick={() => {
                    const nowCompleted = !(setLogs[0]?.completed);
                    onUpdateSetLog(exercise.id, 0, { completed: nowCompleted });
                  }}
                  className={`p-1.5 rounded-lg border text-xs font-bold transition flex items-center gap-1 ${
                    setLogs[0]?.completed
                      ? 'bg-emerald-500 text-black border-emerald-400'
                      : 'bg-zinc-800 text-zinc-300 border-zinc-700 hover:text-white'
                  }`}
                  title="Segna come completato"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                </button>
              </div>
            </div>
        ) : (
          /* Sets & Reps Table */
          <div className="space-y-2.5">
            {/* Weight note if defined (e.g. Rematore Manubri 5kg però aumenta) */}
            {exercise.weightNote && (
              <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300">
                <span className="flex items-center gap-1.5 font-medium">
                  <Flame className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>{exercise.weightNote}</span>
                </span>
                {onApplyWeightToAllSets && (
                  <button
                    type="button"
                    onClick={() => {
                      const current = parseFloat(setLogs[0]?.weight || String(exercise.defaultWeightKg || 5)) || 5;
                      onApplyWeightToAllSets(exercise.id, String(current + 1));
                    }}
                    className="px-2 py-0.5 rounded-md bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 text-[11px] font-bold transition flex items-center gap-1 cursor-pointer shrink-0"
                    title="Aumenta di 1 kg su tutte le serie"
                  >
                    <span>+1 kg a tutte</span>
                  </button>
                )}
              </div>
            )}

            <div className="flex items-center justify-between px-1 text-[11px] text-zinc-400">
              <span className="font-bold uppercase tracking-wider">Tabella Serie & Carichi</span>
              {exercise.setsCount > 1 && onApplyWeightToAllSets && setLogs[0]?.weight && (
                <button
                  type="button"
                  onClick={() => onApplyWeightToAllSets(exercise.id, setLogs[0]?.weight)}
                  className="text-red-400 hover:text-red-300 text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                  title="Applica il carico della Serie 1 a tutte le serie"
                >
                  <span>Applica {setLogs[0]?.weight}kg a tutte</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-12 gap-2 text-[11px] font-bold uppercase tracking-wider text-zinc-400 px-2 pb-1">
              <span className="col-span-3">Serie</span>
              <span className="col-span-4 sm:col-span-3 text-center">Carico (kg)</span>
              <span className="col-span-3 sm:col-span-3 text-center">Reps</span>
              <span className="col-span-2 sm:col-span-3 text-right">Fatto</span>
            </div>

            {Array.from({ length: exercise.setsCount }).map((_, sIdx) => {
              const currentLog = setLogs[sIdx] || {
                weight: exercise.defaultWeightKg !== undefined ? String(exercise.defaultWeightKg) : '',
                reps: String(exercise.defaultReps).split('+')[0].trim(),
                completed: false,
                note: '',
              };
              const hasSetNote = Boolean(currentLog.note && currentLog.note.trim().length > 0);
              const isSetNoteExpanded = openSetNoteIdx === sIdx;

              return (
                <div
                  key={sIdx}
                  className={`rounded-xl transition border overflow-hidden ${
                    currentLog.completed
                      ? 'bg-emerald-950/20 border-emerald-500/30 text-white'
                      : 'bg-zinc-900/60 border-zinc-800/80 text-zinc-200'
                  }`}
                >
                  <div className="grid grid-cols-12 gap-2 items-center px-3 py-2">
                    {/* Set Name / Reorder selector */}
                    <div className="col-span-3 flex items-center gap-1 min-w-0">
                      <span className="w-2 h-2 rounded-full bg-zinc-700 shrink-0 hidden sm:inline-block" />
                      {exercise.setsCount > 1 && onReorderSetLog ? (
                        <label
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-zinc-200"
                          title="Cambia numero per spostare la serie"
                        >
                          <span className="hidden sm:inline">Serie</span>
                          <span className="sm:hidden">S</span>
                          <select
                            value={sIdx + 1}
                            onChange={(e) => {
                              const targetPos = parseInt(e.target.value, 10) - 1;
                              if (Number.isNaN(targetPos) || targetPos === sIdx) return;
                              onReorderSetLog(exercise.id, sIdx, targetPos);
                              setOpenSetNoteIdx((prevNote) => {
                                if (prevNote === null) return null;
                                if (prevNote === sIdx) return targetPos;
                                if (sIdx < targetPos && prevNote > sIdx && prevNote <= targetPos) return prevNote - 1;
                                if (sIdx > targetPos && prevNote >= targetPos && prevNote < sIdx) return prevNote + 1;
                                return prevNote;
                              });
                            }}
                            aria-label={`Posizione serie ${sIdx + 1}`}
                            className="bg-zinc-950 border border-zinc-700 focus:border-amber-500 rounded-md px-1.5 py-0.5 text-xs font-mono font-black text-amber-300 focus:outline-none cursor-pointer"
                          >
                            {Array.from({ length: exercise.setsCount }).map((_, optIdx) => (
                              <option key={optIdx} value={optIdx + 1}>
                                {optIdx + 1}
                              </option>
                            ))}
                          </select>
                        </label>
                      ) : (
                        <span className="text-xs font-bold text-zinc-200 truncate">
                          Serie {sIdx + 1}
                        </span>
                      )}
                    </div>

                    {/* Weight Input with quick stepper buttons */}
                    <div className="col-span-4 sm:col-span-3 flex items-center justify-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          const currentVal = parseFloat(currentLog.weight || '0') || 0;
                          const nextVal = Math.max(0, currentVal - 1);
                          onUpdateSetLog(exercise.id, sIdx, { weight: nextVal === 0 ? '' : String(nextVal) });
                        }}
                        className="w-5 h-5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white flex items-center justify-center text-xs font-bold cursor-pointer"
                        title="-1 kg"
                      >
                        -
                      </button>
                      <input
                        type="text"
                        inputMode="decimal"
                        placeholder={exercise.defaultWeightKg !== undefined ? String(exercise.defaultWeightKg) : 'kg'}
                        value={currentLog.weight}
                        onChange={(e) =>
                          onUpdateSetLog(exercise.id, sIdx, { weight: e.target.value })
                        }
                        className="w-12 sm:w-14 text-center bg-zinc-950/80 border border-zinc-800 focus:border-red-500 rounded-lg py-1 text-xs font-mono font-bold text-white focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const currentVal = parseFloat(currentLog.weight || '0') || 0;
                          const nextVal = currentVal + 1;
                          onUpdateSetLog(exercise.id, sIdx, { weight: String(nextVal) });
                        }}
                        className="w-5 h-5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white flex items-center justify-center text-xs font-bold cursor-pointer"
                        title="+1 kg"
                      >
                        +
                      </button>
                    </div>

                    {/* Reps Input */}
                    <div className="col-span-3 sm:col-span-3 flex justify-center">
                      <div className="relative w-full max-w-[70px]">
                        <input
                          type="text"
                          placeholder={String(exercise.defaultReps)}
                          value={currentLog.reps}
                          onChange={(e) =>
                            onUpdateSetLog(exercise.id, sIdx, { reps: e.target.value })
                          }
                          className="w-full text-center bg-zinc-950/80 border border-zinc-800 focus:border-red-500 rounded-lg py-1 text-xs font-mono font-bold text-white focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Note Toggle + Complete Checkbox */}
                    <div className="col-span-2 sm:col-span-3 flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => setOpenSetNoteIdx(isSetNoteExpanded ? null : sIdx)}
                        className={`w-7 h-7 rounded-lg flex items-center justify-center transition cursor-pointer border ${
                          hasSetNote || isSetNoteExpanded
                            ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                            : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-zinc-200'
                        }`}
                        title={hasSetNote ? 'Modifica nota serie' : 'Aggiungi nota serie'}
                        aria-label={`Nota serie ${sIdx + 1}`}
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => {
                          const newCompleted = !currentLog.completed;
                          onUpdateSetLog(exercise.id, sIdx, { completed: newCompleted });
                          if (newCompleted) {
                            onTriggerRestTimer(exercise.defaultRestSeconds);
                          }
                        }}
                        className={`w-8 h-8 rounded-lg flex items-center justify-center transition active:scale-90 cursor-pointer ${
                          currentLog.completed
                            ? 'bg-emerald-500 text-black shadow-md shadow-emerald-500/30'
                            : 'bg-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-700 border border-zinc-700'
                        }`}
                        aria-label={`Completata serie ${sIdx + 1}`}
                      >
                        <Check className="w-4 h-4 stroke-[3]" />
                      </button>
                    </div>
                  </div>

                  {/* Per-set note input (only when expanded) or saved note display (only when non-empty) */}
                  {isSetNoteExpanded ? (
                    <div className="px-3 pb-2.5 pt-1 border-t border-zinc-800/60 flex items-center gap-2 bg-zinc-950/50">
                      <input
                        type="text"
                        autoFocus
                        value={currentLog.note || ''}
                        onChange={(e) =>
                          onUpdateSetLog(exercise.id, sIdx, { note: e.target.value })
                        }
                        onKeyDown={(e) => e.key === 'Enter' && setOpenSetNoteIdx(null)}
                        placeholder={`Nota per serie ${sIdx + 1} (es. ultimo sforzo, fermo 1")...`}
                        className="flex-1 bg-zinc-900 border border-zinc-700 focus:border-amber-500 rounded-lg px-2.5 py-1 text-[11px] text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setOpenSetNoteIdx(null)}
                        className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-[11px] font-bold text-zinc-200 cursor-pointer"
                      >
                        Ok
                      </button>
                    </div>
                  ) : hasSetNote ? (
                    <button
                      type="button"
                      onClick={() => setOpenSetNoteIdx(sIdx)}
                      className="w-full text-left px-3 pb-2 pt-0.5 flex items-start gap-1.5 text-[11px] text-amber-300/90 hover:text-amber-200 cursor-pointer"
                    >
                      <MessageSquare className="w-3 h-3 shrink-0 mt-0.5" />
                      <span className="leading-snug">{currentLog.note}</span>
                    </button>
                  ) : null}
                </div>
              );
            })}

            {/* Quick Rest Note & Persistence notification */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between text-[11px] text-zinc-400 pt-1.5 px-2 gap-1">
              <span className="flex items-center gap-1">
                <Timer className="w-3 h-3 text-red-500" />
                <span>Recupero consigliato: <strong>{exercise.defaultRestSeconds}s</strong></span>
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onTriggerRestTimer(exercise.defaultRestSeconds)}
                  className="text-red-400 hover:text-red-300 font-semibold cursor-pointer"
                >
                  Avvia timer ({exercise.defaultRestSeconds}s)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Optional Exercise Note + Save to Sovraccarico Progressivo Bar */}
        {(onSaveToProgressive || onUpdateExerciseNote) && (
          <div className="mt-3 pt-2.5 border-t border-zinc-900 space-y-2">
            {/* Show exercise note input when opened */}
            {isExerciseNoteOpen && onUpdateExerciseNote ? (
              <div className="flex flex-col gap-1.5 bg-zinc-900/70 border border-amber-500/30 rounded-xl p-2.5">
                <textarea
                  rows={2}
                  autoFocus
                  value={exerciseNote}
                  onChange={(e) => onUpdateExerciseNote(exercise.id, e.target.value)}
                  placeholder={`Nota per ${exercise.name} (opzionale)...`}
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-500 rounded-lg px-2.5 py-1.5 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none resize-none"
                />
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      onUpdateExerciseNote(exercise.id, '');
                      setIsExerciseNoteOpen(false);
                    }}
                    className="text-[11px] text-zinc-400 hover:text-rose-400 cursor-pointer"
                  >
                    Rimuovi nota
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsExerciseNoteOpen(false)}
                    className="px-3 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-white cursor-pointer"
                  >
                    Chiudi
                  </button>
                </div>
              </div>
            ) : exerciseNote.trim().length > 0 && onUpdateExerciseNote ? (
              <button
                type="button"
                onClick={() => setIsExerciseNoteOpen(true)}
                className="w-full text-left px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-2 text-xs text-amber-200 hover:border-amber-400/50 transition cursor-pointer"
              >
                <StickyNote className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span className="leading-snug flex-1">{exerciseNote}</span>
              </button>
            ) : null}

            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 min-w-0">
                {onUpdateExerciseNote && !isExerciseNoteOpen && (
                  <button
                    type="button"
                    onClick={() => setIsExerciseNoteOpen(true)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-semibold border transition cursor-pointer ${
                      exerciseNote.trim().length > 0
                        ? 'bg-amber-500/15 border-amber-500/35 text-amber-300 hover:bg-amber-500/25'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                    }`}
                  >
                    <StickyNote className="w-3 h-3" />
                    <span>{exerciseNote.trim().length > 0 ? 'Modifica nota' : '+ Nota'}</span>
                  </button>
                )}

                {lastSavedLabel && (
                  <span className="text-[10px] text-zinc-400 truncate">
                    Salvato: <strong className="text-zinc-200">{lastSavedLabel}</strong>
                  </span>
                )}
              </div>

              {onSaveToProgressive && (
                <button
                  type="button"
                  onClick={handleSaveExercise}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-black transition active:scale-95 cursor-pointer shadow-sm ${
                    justSaved
                      ? 'bg-emerald-500 text-black'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                  }`}
                  title="Salva kg, reps e note di oggi nel Sovraccarico Progressivo"
                >
                  {justSaved ? (
                    <>
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                      <span>Salvato!</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-3.5 h-3.5" />
                      <span>Salva</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
