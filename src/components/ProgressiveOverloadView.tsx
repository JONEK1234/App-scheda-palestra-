import React, { useState, useMemo, useEffect } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  Minus,
  Plus,
  Calendar,
  Check,
  Pencil,
  Save,
  Trash2,
  MessageSquare,
  StickyNote,
  HelpCircle,
  Layers,
  Clock,
  Dumbbell,
  CalendarClock,
  Target,
} from 'lucide-react';
import {
  DayOfWeekId,
  Exercise,
  OverloadWeekConfig,
  ProgressionPlanStore,
  ProgressiveExerciseSnapshot,
  ProgressiveOverloadStore,
  StoredSetLog,
  WorkoutDay,
  WorkoutSessionLogs,
} from '../types/workout';
import {
  computeExerciseDelta,
  createWeekConfigFromDate,
  formatItalianShortDate,
  formatItalianWeekdayDate,
  formatPlanDeltaSummary,
  formatRelativeDaysLabel,
  formatSetDisplay,
  getCurrentTimeLabel,
  getNextOccurrenceForWeekday,
  getSortedDatesForDay,
  getTodayIsoDate,
  getWeekNumberForDate,
  reorderArrayItem,
} from '../utils/progressiveOverload';
import { NextSessionPlanner } from './NextSessionPlanner';

interface ProgressiveOverloadViewProps {
  days: WorkoutDay[];
  initialDayId: DayOfWeekId;
  currentLogs: WorkoutSessionLogs;
  currentExerciseNotes: Record<string, string>;
  store: ProgressiveOverloadStore;
  weekConfig: OverloadWeekConfig;
  plans: ProgressionPlanStore;
  onUpdateStore: (next: ProgressiveOverloadStore) => void;
  onUpdateWeekConfig: (next: OverloadWeekConfig) => void;
  onUpdatePlans: (next: ProgressionPlanStore) => void;
  onApplyTargetToHome: (exerciseId: string, nextSets: StoredSetLog[]) => void;
  onBackToWorkout: () => void;
  onOpenTutorial: (exercise: Exercise) => void;
}

export const ProgressiveOverloadView: React.FC<ProgressiveOverloadViewProps> = ({
  days,
  initialDayId,
  currentLogs,
  currentExerciseNotes,
  store,
  weekConfig,
  plans,
  onUpdateStore,
  onUpdateWeekConfig,
  onUpdatePlans,
  onApplyTargetToHome,
  onBackToWorkout,
  onOpenTutorial,
}) => {
  const [selectedDayId, setSelectedDayId] = useState<DayOfWeekId>(initialDayId);
  const [activeSection, setActiveSection] = useState<'history' | 'planner'>('history');
  const [isWeekEditorOpen, setIsWeekEditorOpen] = useState(false);
  const [weekInputVal, setWeekInputVal] = useState(String(weekConfig.anchorWeek));
  const [customDateOpen, setCustomDateOpen] = useState(false);
  const [customDateValue, setCustomDateValue] = useState(getTodayIsoDate());
  const [confirmDeleteDate, setConfirmDeleteDate] = useState<string | null>(null);
  const [confirmDeleteExerciseId, setConfirmDeleteExerciseId] = useState<string | null>(null);

  // Move / change date state for the active saved day
  const [isChangeDateOpen, setIsChangeDateOpen] = useState(false);
  const [newDayDateValue, setNewDayDateValue] = useState(getTodayIsoDate());
  const [dateConflictTarget, setDateConflictTarget] = useState<string | null>(null);

  // Per-exercise editing state inside Sovraccarico Progressivo
  const [editingExerciseId, setEditingExerciseId] = useState<string | null>(null);
  const [draftSets, setDraftSets] = useState<StoredSetLog[]>([]);
  const [draftExerciseNote, setDraftExerciseNote] = useState('');
  const [draftExerciseDate, setDraftExerciseDate] = useState(getTodayIsoDate());
  const [openDraftSetNoteIdx, setOpenDraftSetNoteIdx] = useState<number | null>(null);

  const selectedDay = useMemo(
    () => days.find((d) => d.id === selectedDayId) || days[0],
    [days, selectedDayId]
  );

  // Sorted ascending dates saved specifically for the selected day (Mon/Wed/Fri completely separate!)
  const sortedDates = useMemo(
    () => getSortedDatesForDay(store, selectedDayId),
    [store, selectedDayId]
  );

  // Track active date index per day so switching Lunedì <-> Mercoledì <-> Venerdì remembers position
  const [activeDateByDay, setActiveDateByDay] = useState<Partial<Record<DayOfWeekId, string>>>({});

  const activeDate = useMemo(() => {
    if (sortedDates.length === 0) return null;
    const savedChoice = activeDateByDay[selectedDayId];
    if (savedChoice && sortedDates.includes(savedChoice)) return savedChoice;
    return sortedDates[sortedDates.length - 1]; // default to newest saved date
  }, [sortedDates, activeDateByDay, selectedDayId]);

  const activeDateIdx = activeDate ? sortedDates.indexOf(activeDate) : -1;
  const previousDate = activeDateIdx > 0 ? sortedDates[activeDateIdx - 1] : null;

  const activeEntry = activeDate ? store[selectedDayId]?.[activeDate] : undefined;
  const previousEntry = previousDate ? store[selectedDayId]?.[previousDate] : undefined;

  const referenceDateForWeek = activeDate || getTodayIsoDate();
  const activeWeekNumber = getWeekNumberForDate(referenceDateForWeek, weekConfig);
  const todayWeekNumber = getWeekNumberForDate(getTodayIsoDate(), weekConfig);

  const nextWeekdayIso = useMemo(
    () => getNextOccurrenceForWeekday(selectedDay.dayNumber),
    [selectedDay.dayNumber]
  );
  const nextWeekdayWeekNum = getWeekNumberForDate(nextWeekdayIso, weekConfig);
  const activePlansForDay = useMemo(() => {
    const map = plans[selectedDayId] || {};
    return selectedDay.exercises.filter((ex) => map[ex.id] && map[ex.id].status !== 'done').length;
  }, [plans, selectedDayId, selectedDay.exercises]);

  useEffect(() => {
    setWeekInputVal(String(activeWeekNumber));
  }, [activeWeekNumber]);

  useEffect(() => {
    setEditingExerciseId(null);
    setConfirmDeleteDate(null);
    setConfirmDeleteExerciseId(null);
    setOpenDraftSetNoteIdx(null);
    setIsChangeDateOpen(false);
    setDateConflictTarget(null);
  }, [selectedDayId, activeDate]);

  const selectDate = (isoDate: string) => {
    setActiveDateByDay((prev) => ({ ...prev, [selectedDayId]: isoDate }));
  };

  const goToPrevDate = () => {
    if (activeDateIdx > 0) {
      selectDate(sortedDates[activeDateIdx - 1]);
    }
  };

  const goToNextDate = () => {
    if (activeDateIdx >= 0 && activeDateIdx < sortedDates.length - 1) {
      selectDate(sortedDates[activeDateIdx + 1]);
    }
  };

  const handleApplyWeekNumber = (nextWeekNum: number) => {
    const safe = Math.max(1, Math.floor(nextWeekNum) || 1);
    const updated = createWeekConfigFromDate(referenceDateForWeek, safe);
    onUpdateWeekConfig(updated);
    setWeekInputVal(String(safe));
  };

  const buildSnapshotFromHome = (ex: Exercise): ProgressiveExerciseSnapshot => {
    const setsCount = ex.isTimeBased ? 1 : ex.setsCount;
    const rawLogs = currentLogs[ex.id] || [];
    const sets: StoredSetLog[] = Array.from({ length: setsCount }).map((_, idx) => {
      const s = rawLogs[idx];
      const cleanedNote = s?.note?.trim() || undefined;
      return {
        weight: s?.weight ?? (ex.defaultWeightKg !== undefined ? String(ex.defaultWeightKg) : ''),
        reps: s?.reps ?? String(ex.defaultReps).split('+')[0].trim(),
        completed: Boolean(s?.completed),
        ...(cleanedNote ? { note: cleanedNote } : {}),
      };
    });
    const exNote = currentExerciseNotes[ex.id]?.trim() || undefined;
    return {
      exerciseId: ex.id,
      exerciseName: ex.name,
      sets,
      ...(exNote ? { exerciseNote: exNote } : {}),
      savedAt: Date.now(),
      savedTimeLabel: getCurrentTimeLabel(),
      isTimeBased: ex.isTimeBased,
    };
  };

  const saveAllCurrentDayAtDate = (targetDate: string) => {
    const exercisesMap: Record<string, ProgressiveExerciseSnapshot> = {
      ...(store[selectedDayId]?.[targetDate]?.exercises || {}),
    };
    selectedDay.exercises.forEach((ex) => {
      exercisesMap[ex.id] = buildSnapshotFromHome(ex);
    });

    const nextStore: ProgressiveOverloadStore = {
      ...store,
      [selectedDayId]: {
        ...(store[selectedDayId] || {}),
        [targetDate]: {
          date: targetDate,
          exercises: exercisesMap,
        },
      },
    };
    onUpdateStore(nextStore);
    selectDate(targetDate);
    setCustomDateOpen(false);
  };

  const saveSingleExerciseFromHome = (ex: Exercise, targetDate: string) => {
    const existingExercises = store[selectedDayId]?.[targetDate]?.exercises || {};
    const nextStore: ProgressiveOverloadStore = {
      ...store,
      [selectedDayId]: {
        ...(store[selectedDayId] || {}),
        [targetDate]: {
          date: targetDate,
          exercises: {
            ...existingExercises,
            [ex.id]: buildSnapshotFromHome(ex),
          },
        },
      },
    };
    onUpdateStore(nextStore);
    selectDate(targetDate);
  };

  const startEditSnapshot = (ex: Exercise, existing?: ProgressiveExerciseSnapshot) => {
    const baseSets: StoredSetLog[] = existing
      ? existing.sets.map((s) => ({ ...s }))
      : buildSnapshotFromHome(ex).sets;
    setDraftSets(baseSets);
    setDraftExerciseNote(existing?.exerciseNote || '');
    setDraftExerciseDate(activeDate || getTodayIsoDate());
    setOpenDraftSetNoteIdx(null);
    setEditingExerciseId(ex.id);
  };

  const commitEditSnapshot = (ex: Exercise) => {
    const originalDate = activeDate || getTodayIsoDate();
    const targetDate = draftExerciseDate || originalDate;
    const cleanedSets: StoredSetLog[] = draftSets.map((s) => {
      const cleanedNote = s.note?.trim() || undefined;
      return {
        weight: s.weight,
        reps: s.reps,
        completed: s.completed,
        ...(cleanedNote ? { note: cleanedNote } : {}),
      };
    });
    const cleanedExNote = draftExerciseNote.trim() || undefined;
    const currentDayMap = { ...(store[selectedDayId] || {}) };
    const existingTargetExercises = currentDayMap[targetDate]?.exercises || {};

    currentDayMap[targetDate] = {
      date: targetDate,
      exercises: {
        ...existingTargetExercises,
        [ex.id]: {
          exerciseId: ex.id,
          exerciseName: ex.name,
          sets: cleanedSets,
          ...(cleanedExNote ? { exerciseNote: cleanedExNote } : {}),
          savedAt: Date.now(),
          savedTimeLabel: getCurrentTimeLabel(),
          isTimeBased: ex.isTimeBased,
        },
      },
    };

    // If the user moved this single exercise to a different date, remove it from the old date
    if (targetDate !== originalDate && currentDayMap[originalDate]) {
      const nextOldExercises = { ...currentDayMap[originalDate].exercises };
      delete nextOldExercises[ex.id];
      if (Object.keys(nextOldExercises).length === 0) {
        delete currentDayMap[originalDate];
      } else {
        currentDayMap[originalDate] = {
          ...currentDayMap[originalDate],
          exercises: nextOldExercises,
        };
      }
    }

    const nextStore: ProgressiveOverloadStore = {
      ...store,
      [selectedDayId]: currentDayMap,
    };
    onUpdateStore(nextStore);
    selectDate(targetDate);
    setEditingExerciseId(null);
    setOpenDraftSetNoteIdx(null);
  };

  const handleMoveWholeDayDate = (fromDate: string, toDate: string, allowMerge = false) => {
    if (!fromDate || !toDate || fromDate === toDate) {
      setIsChangeDateOpen(false);
      setDateConflictTarget(null);
      return;
    }
    const currentDayMap = { ...(store[selectedDayId] || {}) };
    const sourceEntry = currentDayMap[fromDate];
    if (!sourceEntry) return;

    const existingTarget = currentDayMap[toDate];
    if (
      existingTarget &&
      existingTarget.exercises &&
      Object.keys(existingTarget.exercises).length > 0 &&
      !allowMerge
    ) {
      setDateConflictTarget(toDate);
      return;
    }

    currentDayMap[toDate] = {
      date: toDate,
      exercises: {
        ...(existingTarget?.exercises || {}),
        ...sourceEntry.exercises,
      },
    };
    delete currentDayMap[fromDate];

    const nextStore: ProgressiveOverloadStore = {
      ...store,
      [selectedDayId]: currentDayMap,
    };
    onUpdateStore(nextStore);
    setIsChangeDateOpen(false);
    setDateConflictTarget(null);
    selectDate(toDate);
  };

  const handleDeleteDate = (isoDate: string) => {
    const currentDayMap = { ...(store[selectedDayId] || {}) };
    delete currentDayMap[isoDate];
    const nextStore: ProgressiveOverloadStore = {
      ...store,
      [selectedDayId]: currentDayMap,
    };
    onUpdateStore(nextStore);
    setConfirmDeleteDate(null);
    const remaining = Object.keys(currentDayMap).sort((a, b) => a.localeCompare(b));
    setActiveDateByDay((prev) => ({
      ...prev,
      [selectedDayId]: remaining.length > 0 ? remaining[remaining.length - 1] : undefined,
    }));
  };

  const handleDeleteExerciseSnapshot = (isoDate: string, exerciseId: string) => {
    const currentDayMap = { ...(store[selectedDayId] || {}) };
    const entry = currentDayMap[isoDate];
    if (!entry) return;
    const nextExercises = { ...entry.exercises };
    delete nextExercises[exerciseId];
    if (Object.keys(nextExercises).length === 0) {
      delete currentDayMap[isoDate];
    } else {
      currentDayMap[isoDate] = { ...entry, exercises: nextExercises };
    }
    const nextStore: ProgressiveOverloadStore = {
      ...store,
      [selectedDayId]: currentDayMap,
    };
    onUpdateStore(nextStore);
    setConfirmDeleteExerciseId(null);
    if (editingExerciseId === exerciseId) {
      setEditingExerciseId(null);
    }
    if (!currentDayMap[isoDate]) {
      const remaining = Object.keys(currentDayMap).sort((a, b) => a.localeCompare(b));
      setActiveDateByDay((prev) => ({
        ...prev,
        [selectedDayId]: remaining.length > 0 ? remaining[remaining.length - 1] : undefined,
      }));
    }
  };

  const activeExerciseIds = useMemo(
    () => new Set(selectedDay.exercises.map((ex) => ex.id)),
    [selectedDay.exercises]
  );

  const archivedSnapshots = useMemo(() => {
    if (!activeEntry?.exercises) return [] as ProgressiveExerciseSnapshot[];
    return Object.values(activeEntry.exercises).filter(
      (snap) => snap && !activeExerciseIds.has(snap.exerciseId)
    );
  }, [activeEntry, activeExerciseIds]);

  const savedExercisesCount = activeEntry
    ? selectedDay.exercises.filter((ex) => Boolean(activeEntry.exercises[ex.id])).length
    : 0;

  return (
    <div
      className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col font-sans selection:bg-amber-500 selection:text-black"
      style={{ WebkitOverflowScrolling: 'touch' }}
    >
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-30 bg-zinc-950/95 border-b border-zinc-800 backdrop-blur-md px-4 sm:px-6 pb-3.5 safe-top-header shadow-lg">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={onBackToWorkout}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 hover:text-white text-xs font-bold transition active:scale-95 cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Torna alla Scheda</span>
          </button>

          <div className="min-w-0 text-center hidden sm:block">
            <h1 className="text-sm font-black tracking-tight text-white flex items-center justify-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-amber-400" />
              <span>Sovraccarico Progressivo</span>
            </h1>
          </div>

          <button
            type="button"
            onClick={() => setIsWeekEditorOpen((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-black transition active:scale-95 cursor-pointer shrink-0 ${
              isWeekEditorOpen
                ? 'bg-amber-500 text-black border-amber-400'
                : 'bg-amber-500/15 hover:bg-amber-500/25 border-amber-500/40 text-amber-300'
            }`}
            title="Imposta numero settimana (es. Settimana #1)"
          >
            <span>Settimana #{activeWeekNumber}</span>
            <Pencil className="w-3 h-3" />
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-3 sm:px-4 pt-3.5 pb-10 space-y-3.5">
        {/* Mobile Title */}
        <div className="sm:hidden flex items-center gap-2 px-1">
          <TrendingUp className="w-5 h-5 text-amber-400 shrink-0" />
          <h1 className="text-lg font-black tracking-tight text-white">
            Sovraccarico Progressivo
          </h1>
        </div>

        {/* Inline Week Number Configurator */}
        {isWeekEditorOpen && (
          <div className="rounded-2xl bg-zinc-950 border border-amber-500/40 p-4 shadow-xl space-y-3 animate-fade-in">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xs sm:text-sm font-black text-amber-300 uppercase tracking-wide">
                  Imposta Numero Settimana
                </h2>
                <p className="text-[11px] text-zinc-400 mt-0.5 leading-snug">
                  Scegli che settimana corrisponde a{' '}
                  <strong className="text-zinc-200">{formatItalianShortDate(referenceDateForWeek)}</strong>.
                  Andando avanti con i giorni il numero salirà automaticamente (#2, #3, #4...).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsWeekEditorOpen(false)}
                className="text-xs text-zinc-400 hover:text-white px-2 py-1 rounded-lg bg-zinc-900 border border-zinc-800 cursor-pointer"
              >
                Chiudi
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-xl p-1 gap-1">
                <button
                  type="button"
                  onClick={() => handleApplyWeekNumber(Math.max(1, activeWeekNumber - 1))}
                  className="w-8 h-8 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 flex items-center justify-center cursor-pointer"
                  aria-label="Settimana precedente"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <div className="flex items-center px-2 gap-1">
                  <span className="text-xs font-bold text-amber-400">#</span>
                  <input
                    type="number"
                    min={1}
                    max={999}
                    value={weekInputVal}
                    onChange={(e) => setWeekInputVal(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleApplyWeekNumber(parseInt(weekInputVal, 10));
                        setIsWeekEditorOpen(false);
                      }
                    }}
                    className="w-12 bg-zinc-950 border border-zinc-700 rounded-lg py-1 text-center font-mono text-sm font-black text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => handleApplyWeekNumber(activeWeekNumber + 1)}
                  className="w-8 h-8 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 flex items-center justify-center cursor-pointer"
                  aria-label="Settimana successiva"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  handleApplyWeekNumber(parseInt(weekInputVal, 10));
                  setIsWeekEditorOpen(false);
                }}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-black cursor-pointer transition active:scale-95"
              >
                Applica Settimana
              </button>

              <button
                type="button"
                onClick={() => {
                  const resetCfg = createWeekConfigFromDate(getTodayIsoDate(), 1);
                  onUpdateWeekConfig(resetCfg);
                  setWeekInputVal('1');
                }}
                className="px-3 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 text-xs font-semibold cursor-pointer"
              >
                Oggi = Settimana #1
              </button>
            </div>
          </div>
        )}

        {/* Day Selector Tabs (Same look as Home, completely separate history per day) */}
        <div className="grid grid-cols-3 gap-2 p-1.5 bg-zinc-950/90 rounded-2xl border border-zinc-800/80 backdrop-blur-md">
          {days.map((day) => {
            const isSelected = selectedDayId === day.id;
            const dayDatesCount = getSortedDatesForDay(store, day.id).length;

            return (
              <button
                key={day.id}
                type="button"
                onClick={() => setSelectedDayId(day.id)}
                className={`relative flex flex-col items-center justify-center py-2.5 px-2 rounded-xl transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-zinc-900 text-white shadow-lg border border-red-500/40'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40 border border-transparent'
                }`}
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-0.5">
                  Giorno {day.id}
                </span>
                <span className={`text-xs sm:text-sm font-black tracking-tight ${isSelected ? 'text-white' : 'text-zinc-300'}`}>
                  {day.dayName}
                </span>
                <span className="text-[10px] text-zinc-400 mt-0.5">
                  {dayDatesCount === 0
                    ? '0 date'
                    : dayDatesCount === 1
                    ? '1 data'
                    : `${dayDatesCount} date`}
                </span>
                {isSelected && (
                  <div
                    className="w-6 h-0.5 rounded-full mt-1.5"
                    style={{ backgroundColor: day.accentColor }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Section Toggle: Storico Salvati vs Prossima Sessione */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-zinc-950 rounded-2xl border border-zinc-800/90">
          <button
            type="button"
            onClick={() => setActiveSection('history')}
            className={`py-2.5 px-3 rounded-xl text-xs font-black transition flex items-center justify-center gap-1.5 cursor-pointer ${
              activeSection === 'history'
                ? 'bg-zinc-800 text-white shadow'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Calendar className="w-3.5 h-3.5 text-emerald-400" />
            <span>Storico Salvati</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveSection('planner')}
            className={`py-2.5 px-3 rounded-xl text-xs font-black transition flex items-center justify-center gap-1.5 cursor-pointer ${
              activeSection === 'planner'
                ? 'bg-amber-500 text-black shadow'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <CalendarClock className="w-3.5 h-3.5" />
            <span>Prossimo {selectedDay.dayName}</span>
            {activePlansForDay > 0 && (
              <span
                className={`px-1.5 py-0.5 rounded-md text-[10px] font-black leading-none ${
                  activeSection === 'planner'
                    ? 'bg-black/20 text-black'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/35'
                }`}
              >
                {activePlansForDay}
              </span>
            )}
          </button>
        </div>

        {activeSection === 'planner' ? (
          <NextSessionPlanner
            selectedDay={selectedDay}
            store={store}
            weekConfig={weekConfig}
            currentLogs={currentLogs}
            plans={plans}
            onUpdatePlans={onUpdatePlans}
            onUpdateStore={onUpdateStore}
            onApplyTargetToHome={onApplyTargetToHome}
          />
        ) : (
        <>
        {/* TOP DATE NAVIGATOR BAR (Left & Right arrows cycling saved dates for this day) */}
        <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-3.5 sm:p-4 shadow-xl space-y-3">
          <div className="flex items-center justify-between gap-2 sm:gap-4">
            <button
              type="button"
              disabled={activeDateIdx <= 0}
              onClick={goToPrevDate}
              className="w-10 h-10 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white flex items-center justify-center transition active:scale-95 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed shrink-0"
              aria-label="Data precedente"
              title="Data precedente"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex-1 min-w-0 text-center">
              {activeDate ? (
                <div className="space-y-1">
                  <div className="flex items-center justify-center gap-2 flex-wrap">
                    <button
                      type="button"
                      onClick={() => {
                        setCustomDateOpen(false);
                        setConfirmDeleteDate(null);
                        setDateConflictTarget(null);
                        setNewDayDateValue(activeDate);
                        setIsChangeDateOpen((v) => !v);
                      }}
                      className="inline-flex items-center gap-1.5 text-sm sm:text-base font-black text-white hover:text-amber-300 transition cursor-pointer rounded-xl px-2 py-0.5 hover:bg-zinc-900/80"
                      title="Tocca per cambiare questa data"
                    >
                      <Calendar className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>{formatItalianWeekdayDate(activeDate)}</span>
                      <Pencil className="w-3.5 h-3.5 text-zinc-500" />
                    </button>
                  </div>
                  <div className="flex items-center justify-center gap-2 flex-wrap text-[11px]">
                    <span className="px-2 py-0.5 rounded-md bg-amber-500/20 border border-amber-500/35 text-amber-300 font-black">
                      Settimana #{activeWeekNumber}
                    </span>
                    <span className="text-zinc-400 font-semibold">
                      Salvataggio {activeDateIdx + 1} di {sortedDates.length}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="space-y-0.5">
                  <span className="text-sm font-bold text-zinc-300 block">
                    Nessuna data salvata per {selectedDay.dayName}
                  </span>
                  <span className="text-[11px] text-zinc-500 block">
                    Oggi sei nella Settimana #{todayWeekNumber}
                  </span>
                </div>
              )}
            </div>

            <button
              type="button"
              disabled={activeDateIdx < 0 || activeDateIdx >= sortedDates.length - 1}
              onClick={goToNextDate}
              className="w-10 h-10 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white flex items-center justify-center transition active:scale-95 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed shrink-0"
              aria-label="Data successiva"
              title="Data successiva"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Date Pills + Action Controls */}
          <div className="flex items-center justify-between gap-2 flex-wrap pt-2 border-t border-zinc-900">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 max-w-full">
              {sortedDates.map((d) => {
                const isCurr = d === activeDate;
                const wk = getWeekNumberForDate(d, weekConfig);
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => selectDate(d)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition cursor-pointer border ${
                      isCurr
                        ? 'bg-amber-500 text-black border-amber-400'
                        : 'bg-zinc-900 text-zinc-400 hover:text-white border-zinc-800'
                    }`}
                  >
                    {formatItalianShortDate(d)} • S#{wk}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 ml-auto flex-wrap">
              {activeDate && (
                <button
                  type="button"
                  onClick={() => {
                    setCustomDateOpen(false);
                    setConfirmDeleteDate(null);
                    setDateConflictTarget(null);
                    setNewDayDateValue(activeDate);
                    setIsChangeDateOpen((v) => !v);
                  }}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] font-bold transition cursor-pointer ${
                    isChangeDateOpen
                      ? 'bg-amber-500 text-black border-amber-400'
                      : 'bg-zinc-900 hover:bg-zinc-800 border-zinc-800 hover:border-amber-500/40 text-zinc-200 hover:text-amber-300'
                  }`}
                  title="Sposta questo salvataggio a un'altra data"
                >
                  <Calendar className="w-3 h-3" />
                  <span>Cambia data</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setIsChangeDateOpen(false);
                  setDateConflictTarget(null);
                  setCustomDateValue(getTodayIsoDate());
                  setCustomDateOpen((v) => !v);
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/35 text-emerald-300 text-[11px] font-bold transition cursor-pointer"
              >
                <Save className="w-3 h-3" />
                <span>Salva tutto oggi</span>
              </button>

              {activeDate && confirmDeleteDate !== activeDate && (
                <button
                  type="button"
                  onClick={() => {
                    setIsChangeDateOpen(false);
                    setCustomDateOpen(false);
                    setConfirmDeleteDate(activeDate);
                  }}
                  className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg bg-zinc-900 hover:bg-rose-950/40 border border-zinc-800 hover:border-rose-500/40 text-zinc-400 hover:text-rose-400 text-[11px] font-bold transition cursor-pointer"
                  title="Elimina l'intera data salvata"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Elimina data</span>
                </button>
              )}
            </div>
          </div>

          {/* Inline Change Saved Date Picker */}
          {activeDate && isChangeDateOpen && (
            <div className="pt-2.5 border-t border-amber-500/30 space-y-2 animate-fade-in">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[11px] text-amber-200 font-semibold">
                    Sposta il salvataggio del <strong>{formatItalianShortDate(activeDate)}</strong> alla data:
                  </span>
                  <input
                    type="date"
                    value={newDayDateValue}
                    onChange={(e) => {
                      setNewDayDateValue(e.target.value);
                      setDateConflictTarget(null);
                    }}
                    className="bg-zinc-900 border border-zinc-700 rounded-lg px-2.5 py-1 text-xs font-mono text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsChangeDateOpen(false);
                      setDateConflictTarget(null);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white text-xs font-semibold cursor-pointer"
                  >
                    Annulla
                  </button>
                  <button
                    type="button"
                    disabled={!newDayDateValue || newDayDateValue === activeDate}
                    onClick={() => handleMoveWholeDayDate(activeDate, newDayDateValue, false)}
                    className="px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-black text-xs font-black cursor-pointer"
                  >
                    Salva nuova data
                  </button>
                </div>
              </div>

              {dateConflictTarget && (
                <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/35 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="text-amber-200">
                    La data <strong>{formatItalianShortDate(dateConflictTarget)}</strong> ha già degli esercizi salvati per {selectedDay.dayName}. Vuoi unirli insieme?
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setDateConflictTarget(null)}
                      className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-300 font-semibold cursor-pointer"
                    >
                      Scegli altra data
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveWholeDayDate(activeDate, dateConflictTarget, true)}
                      className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-black cursor-pointer"
                    >
                      Unisci al {formatItalianShortDate(dateConflictTarget)}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Inline Save Current Day with Date Picker */}
          {customDateOpen && (
            <div className="pt-2 border-t border-zinc-900 flex flex-wrap items-center justify-between gap-2 animate-fade-in">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] text-zinc-400 font-semibold">
                  Salva tutti i dati attuali di {selectedDay.dayName} in data:
                </span>
                <input
                  type="date"
                  value={customDateValue}
                  onChange={(e) => setCustomDateValue(e.target.value)}
                  className="bg-zinc-900 border border-zinc-700 rounded-lg px-2.5 py-1 text-xs font-mono text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCustomDateOpen(false)}
                  className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white text-xs font-semibold cursor-pointer"
                >
                  Annulla
                </button>
                <button
                  type="button"
                  onClick={() => saveAllCurrentDayAtDate(customDateValue || getTodayIsoDate())}
                  className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black cursor-pointer"
                >
                  Conferma Salvataggio
                </button>
              </div>
            </div>
          )}

          {/* Inline Delete Confirm */}
          {activeDate && confirmDeleteDate === activeDate && (
            <div className="pt-2 border-t border-rose-500/30 flex items-center justify-between gap-2 text-xs animate-fade-in">
              <span className="text-rose-300 font-semibold">
                Eliminare i salvataggi del {formatItalianShortDate(activeDate)} per {selectedDay.dayName}?
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setConfirmDeleteDate(null)}
                  className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-200 font-semibold cursor-pointer"
                >
                  Annulla
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteDate(activeDate)}
                  className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-black cursor-pointer"
                >
                  Elimina
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Hero Summary Card (Same graphic style as Home Hero) */}
        <div className="relative rounded-2xl bg-gradient-to-br from-zinc-900 via-zinc-950 to-black border border-zinc-700/80 p-3.5 sm:p-4 shadow-xl overflow-hidden">
          <div
            className="absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none"
            style={{ backgroundColor: selectedDay.accentColor }}
          />
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider text-white"
                  style={{ backgroundColor: `${selectedDay.accentColor}cc` }}
                >
                  {selectedDay.dayName}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-amber-500/20 border border-amber-500/40 text-amber-300">
                  Settimana #{activeWeekNumber}
                </span>
                {previousDate && (
                  <span className="text-[11px] text-zinc-400">
                    Confronto con <strong className="text-zinc-200">{formatItalianShortDate(previousDate)}</strong>
                  </span>
                )}
              </div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                {selectedDay.title}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400">
                {activeDate
                  ? archivedSnapshots.length > 0
                    ? `${savedExercisesCount + archivedSnapshots.length} esercizi registrati il ${formatItalianShortDate(activeDate)} (include ${archivedSnapshots.length} ${archivedSnapshots.length === 1 ? 'precedente' : 'precedenti'})`
                    : `${savedExercisesCount} su ${selectedDay.exercises.length} esercizi registrati il ${formatItalianShortDate(activeDate)}`
                  : 'Premi "Salva" su un esercizio dalla Home per iniziare a tracciare i tuoi progressi'}
              </p>
            </div>
          </div>
        </div>

        {/* Compact Next Session Callout Banner */}
        <button
          type="button"
          onClick={() => setActiveSection('planner')}
          className="w-full text-left rounded-2xl bg-amber-500/10 hover:bg-amber-500/15 border border-amber-500/30 p-3.5 sm:px-4 flex items-center justify-between gap-3 transition cursor-pointer group"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0">
              <CalendarClock className="w-4.5 h-4.5 text-amber-400" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs sm:text-sm font-black text-amber-200 truncate">
                  Prossimo {selectedDay.dayName}: {formatItalianShortDate(nextWeekdayIso)}
                </span>
                <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300">
                  S#{nextWeekdayWeekNum}
                </span>
                <span className="text-[11px] text-emerald-300 font-semibold">
                  {formatRelativeDaysLabel(nextWeekdayIso)}
                </span>
              </div>
              <span className="text-[11px] text-zinc-400 block truncate">
                {activePlansForDay > 0
                  ? `${activePlansForDay} ${activePlansForDay === 1 ? 'esercizio' : 'esercizi'} con aumento o nota pianificata`
                  : 'Tocca per pianificare +rip, +kg o note sui singoli esercizi'}
              </span>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-500 text-black text-[11px] font-black shrink-0 group-hover:bg-amber-400 transition">
            <span>Pianifica</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </span>
        </button>

        {/* Content: Empty State or Exercise Cards matching Home layout */}
        {!activeDate ? (
          <div className="rounded-3xl bg-zinc-950 border border-zinc-800 border-dashed p-8 sm:p-10 text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto">
              <Dumbbell className="w-7 h-7 text-amber-400" />
            </div>
            <div className="space-y-1 max-w-md mx-auto">
              <h3 className="text-base font-black text-white">
                Ancora nessun allenamento salvato per {selectedDay.dayName}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Quando compili kg e ripetizioni nella scheda della Home, premi il tasto{' '}
                <strong className="text-emerald-400">Salva</strong> sotto ogni esercizio: apparirà qui
                in automatico con la data del giorno e il numero della settimana.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => saveAllCurrentDayAtDate(getTodayIsoDate())}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black transition active:scale-95 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Salva adesso la scheda di {selectedDay.dayName}</span>
              </button>
              <button
                type="button"
                onClick={onBackToWorkout}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 text-xs font-bold cursor-pointer"
              >
                <span>Vai alla Home</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {selectedDay.exercises.map((exercise, exIdx) => {
              const snapshot = activeEntry?.exercises[exercise.id];
              const prevSnapshot = previousEntry?.exercises[exercise.id];
              const delta = computeExerciseDelta(snapshot, prevSnapshot);
              const isEditing = editingExerciseId === exercise.id;
              const hasExerciseNote = Boolean(snapshot?.exerciseNote && snapshot.exerciseNote.trim().length > 0);

              return (
                <div
                  key={exercise.id}
                  className={`relative rounded-2xl border-2 transition-all overflow-hidden shadow-xl ${
                    !snapshot
                      ? 'bg-zinc-950 border-zinc-700/70 opacity-85'
                      : exercise.isSuperset
                      ? 'bg-[#111114] border-rose-500/75 shadow-rose-950/30'
                      : 'bg-[#111114] border-zinc-600/80 shadow-black/50'
                  }`}
                >
                  {/* Top Banner if Superset */}
                  {exercise.isSuperset && (
                    <div className="bg-gradient-to-r from-red-950/80 to-zinc-900 border-b border-red-500/30 px-3 py-1 flex items-center justify-between text-[11px]">
                      <div className="flex items-center gap-1.5 text-red-400 font-bold tracking-wide">
                        <Layers className="w-3 h-3" />
                        <span>SUPERSET</span>
                      </div>
                      <span className="text-[10px] text-zinc-400 truncate max-w-[210px]">
                        {exercise.supersetNote || 'Esegui in sequenza senza pausa'}
                      </span>
                    </div>
                  )}

                  {/* Card Header (Matches Home ExerciseCard) */}
                  <div className="px-3.5 py-2.5 sm:px-4 sm:py-3 flex flex-col sm:flex-row gap-2 items-start sm:items-center justify-between">
                    <div className="flex items-start gap-2.5 flex-1 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 font-bold text-xs ${
                          snapshot
                            ? 'bg-emerald-500 text-black shadow-md shadow-emerald-500/20'
                            : 'bg-zinc-900 border border-zinc-800 text-zinc-500'
                        }`}
                      >
                        {snapshot ? <Check className="w-4 h-4 stroke-[3]" /> : exIdx + 1}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap mb-0.5">
                          <span className="px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[9px] font-bold uppercase tracking-wider text-zinc-400">
                            {exercise.category}
                          </span>
                          <span
                            className="px-2 py-0.5 rounded-md font-mono text-xs font-bold tracking-wide"
                            style={{
                              backgroundColor: `${selectedDay.accentColor}33`,
                              color: selectedDay.accentColor,
                            }}
                          >
                            {exercise.prescription}
                          </span>
                          {delta && (
                            <span
                              className={`px-2 py-0.5 rounded-md text-[10px] font-black inline-flex items-center gap-1 border ${
                                delta.direction === 'up'
                                  ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                                  : delta.direction === 'down'
                                  ? 'bg-rose-500/15 border-rose-500/35 text-rose-300'
                                  : 'bg-zinc-900 border-zinc-700 text-zinc-400'
                              }`}
                            >
                              {delta.direction === 'up' ? (
                                <TrendingUp className="w-3 h-3" />
                              ) : delta.direction === 'down' ? (
                                <TrendingDown className="w-3 h-3" />
                              ) : null}
                              <span>{delta.label}</span>
                            </span>
                          )}
                          {plans[selectedDayId]?.[exercise.id] &&
                            plans[selectedDayId][exercise.id].status !== 'done' && (
                              <button
                                type="button"
                                onClick={() => setActiveSection('planner')}
                                className="px-2 py-0.5 rounded-md text-[10px] font-black inline-flex items-center gap-1 border bg-amber-500/15 border-amber-500/35 text-amber-300 hover:bg-amber-500/25 cursor-pointer"
                                title="Vai al piano per la prossima sessione"
                              >
                                <Target className="w-2.5 h-2.5" />
                                <span>
                                  {formatItalianShortDate(plans[selectedDayId][exercise.id].targetDate)}:{' '}
                                  {formatPlanDeltaSummary(plans[selectedDayId][exercise.id])}
                                </span>
                              </button>
                            )}
                        </div>

                        <h3 className="text-[15px] sm:text-base font-bold text-white tracking-tight leading-snug">
                          {exercise.name}
                        </h3>

                        {snapshot?.savedTimeLabel && (
                          <span className="text-[10px] text-zinc-400 inline-flex items-center gap-1 mt-0.5">
                            <Clock className="w-3 h-3 text-zinc-500" />
                            <span>Salvato il {formatItalianShortDate(activeDate)} alle {snapshot.savedTimeLabel}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 self-stretch sm:self-auto shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setConfirmDeleteExerciseId(null);
                          if (isEditing) {
                            setEditingExerciseId(null);
                          } else {
                            startEditSnapshot(exercise, snapshot);
                          }
                        }}
                        className={`p-1.5 rounded-lg border transition cursor-pointer ${
                          isEditing
                            ? 'bg-amber-500 text-black border-amber-400'
                            : 'bg-zinc-900 hover:bg-zinc-800 border-zinc-700 text-zinc-300 hover:text-amber-400'
                        }`}
                        title={isEditing ? 'Annulla modifica' : 'Modifica dati e note'}
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>

                      {snapshot && (
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmDeleteExerciseId(
                              confirmDeleteExerciseId === exercise.id ? null : exercise.id
                            )
                          }
                          className={`p-1.5 rounded-lg border transition cursor-pointer ${
                            confirmDeleteExerciseId === exercise.id
                              ? 'bg-rose-600 text-white border-rose-500'
                              : 'bg-zinc-900 hover:bg-rose-950/40 border-zinc-700 hover:border-rose-500/40 text-zinc-300 hover:text-rose-400'
                          }`}
                          title="Elimina questo salvataggio"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => onOpenTutorial(exercise)}
                        className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-[11px] font-semibold hover:text-white transition cursor-pointer"
                      >
                        <HelpCircle className="w-3.5 h-3.5 text-red-500" />
                        <span>Guida</span>
                      </button>
                    </div>
                  </div>

                  {/* Inline Delete Confirm for Single Exercise */}
                  {snapshot && confirmDeleteExerciseId === exercise.id && (
                    <div className="mx-4 sm:mx-5 mb-3 p-2.5 rounded-xl bg-rose-950/30 border border-rose-500/40 flex items-center justify-between gap-2 text-xs animate-fade-in">
                      <span className="text-rose-200 font-semibold">
                        Eliminare il salvataggio di <strong>{exercise.name}</strong> dal {formatItalianShortDate(activeDate)}?
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteExerciseId(null)}
                          className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-200 font-semibold cursor-pointer"
                        >
                          Annulla
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteExerciseSnapshot(activeDate, exercise.id)}
                          className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-black cursor-pointer"
                        >
                          Elimina
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Body: Edit Mode, Saved Read View, or Unsaved State */}
                  <div className="px-3 sm:px-4 pb-3.5 pt-2 border-t border-zinc-700/70">
                    {isEditing ? (
                      <div className="space-y-2.5">
                        {/* Inline Date Editor for single exercise */}
                        <div className="flex items-center justify-between gap-2 flex-wrap px-2.5 py-2 rounded-xl bg-zinc-900/70 border border-zinc-800">
                          <label className="text-[11px] font-bold text-zinc-300 inline-flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-amber-400" />
                            <span>Data salvataggio:</span>
                          </label>
                          <input
                            type="date"
                            value={draftExerciseDate}
                            onChange={(e) => setDraftExerciseDate(e.target.value)}
                            className="bg-zinc-950 border border-zinc-700 focus:border-amber-500 rounded-lg px-2.5 py-1 text-xs font-mono font-bold text-white focus:outline-none"
                          />
                        </div>

                        {!exercise.isTimeBased && (
                          <>
                            {draftSets.length > 1 && draftSets[0]?.weight && (
                              <div className="flex items-center justify-between px-1 text-[11px] gap-2 flex-wrap">
                                <button
                                  type="button"
                                  onClick={() => {
                                    const base = parseFloat(draftSets[0]?.weight || '0') || 0;
                                    const bumped = String(base + 1);
                                    setDraftSets(draftSets.map((ds) => ({ ...ds, weight: bumped })));
                                  }}
                                  className="px-2 py-0.5 rounded-md bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/30 text-amber-300 font-bold cursor-pointer"
                                >
                                  +1 kg a tutte
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    const w = draftSets[0]?.weight || '';
                                    setDraftSets(draftSets.map((ds) => ({ ...ds, weight: w })));
                                  }}
                                  className="text-red-400 hover:text-red-300 font-semibold cursor-pointer"
                                >
                                  Applica {draftSets[0].weight} kg a tutte
                                </button>
                              </div>
                            )}

                            <div className="grid grid-cols-12 gap-2 text-[11px] font-bold uppercase tracking-wider text-zinc-400 px-2 pb-0.5">
                              <span className="col-span-3">Serie</span>
                              <span className="col-span-4 text-center">Carico (kg)</span>
                              <span className="col-span-2 text-center">Reps</span>
                              <span className="col-span-3 text-right">Azioni</span>
                            </div>
                          </>
                        )}

                        {draftSets.map((s, sIdx) => {
                          const hasNote = Boolean(s.note && s.note.trim().length > 0);
                          const isNoteOpen = openDraftSetNoteIdx === sIdx;
                          return (
                            <div
                              key={sIdx}
                              className={`rounded-xl border overflow-hidden ${
                                s.completed
                                  ? 'bg-emerald-950/20 border-emerald-500/30'
                                  : 'bg-zinc-900/70 border-zinc-800'
                              }`}
                            >
                              <div className="grid grid-cols-12 gap-1.5 items-center px-2.5 sm:px-3 py-2">
                                <div className="col-span-3 flex items-center gap-1 min-w-0">
                                  {exercise.isTimeBased || draftSets.length <= 1 ? (
                                    <span className="text-xs font-bold text-zinc-200 truncate">
                                      {exercise.isTimeBased ? 'Tempo' : `Serie ${sIdx + 1}`}
                                    </span>
                                  ) : (
                                    <label
                                      className="inline-flex items-center gap-1 text-[11px] font-bold text-zinc-300"
                                      title="Cambia numero per spostare la serie"
                                    >
                                      <span className="hidden sm:inline">Serie</span>
                                      <span className="sm:hidden">S</span>
                                      <select
                                        value={sIdx + 1}
                                        onChange={(e) => {
                                          const targetPos = parseInt(e.target.value, 10) - 1;
                                          if (Number.isNaN(targetPos) || targetPos === sIdx) return;
                                          setDraftSets((prev) => reorderArrayItem(prev, sIdx, targetPos));
                                          setOpenDraftSetNoteIdx((prevNote) => {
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
                                        {draftSets.map((_, optIdx) => (
                                          <option key={optIdx} value={optIdx + 1}>
                                            {optIdx + 1}
                                          </option>
                                        ))}
                                      </select>
                                    </label>
                                  )}
                                </div>
                                {exercise.isTimeBased ? (
                                  <div className="col-span-6 flex justify-center">
                                    <input
                                      type="text"
                                      value={s.reps}
                                      onChange={(e) => {
                                        const next = [...draftSets];
                                        next[sIdx] = { ...next[sIdx], reps: e.target.value };
                                        setDraftSets(next);
                                      }}
                                      className="w-full max-w-[140px] text-center bg-zinc-950 border border-zinc-700 focus:border-amber-500 rounded-lg py-1 text-xs font-mono font-bold text-white focus:outline-none"
                                    />
                                  </div>
                                ) : (
                                  <>
                                    <div className="col-span-4 flex items-center justify-center gap-1">
                                      <button
                                        type="button"
                                        onClick={() => {
                                          const currentVal = parseFloat(s.weight || '0') || 0;
                                          const nextVal = Math.max(0, currentVal - 1);
                                          const next = [...draftSets];
                                          next[sIdx] = { ...next[sIdx], weight: nextVal === 0 ? '' : String(nextVal) };
                                          setDraftSets(next);
                                        }}
                                        className="w-5 h-5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white flex items-center justify-center text-xs font-bold cursor-pointer shrink-0"
                                        title="-1 kg"
                                      >
                                        -
                                      </button>
                                      <input
                                        type="text"
                                        inputMode="decimal"
                                        value={s.weight}
                                        onChange={(e) => {
                                          const next = [...draftSets];
                                          next[sIdx] = { ...next[sIdx], weight: e.target.value };
                                          setDraftSets(next);
                                        }}
                                        placeholder="kg"
                                        className="w-11 sm:w-14 text-center bg-zinc-950 border border-zinc-700 focus:border-amber-500 rounded-lg py-1 text-xs font-mono font-bold text-white focus:outline-none"
                                      />
                                      <button
                                        type="button"
                                        onClick={() => {
                                          const currentVal = parseFloat(s.weight || '0') || 0;
                                          const next = [...draftSets];
                                          next[sIdx] = { ...next[sIdx], weight: String(currentVal + 1) };
                                          setDraftSets(next);
                                        }}
                                        className="w-5 h-5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white flex items-center justify-center text-xs font-bold cursor-pointer shrink-0"
                                        title="+1 kg"
                                      >
                                        +
                                      </button>
                                    </div>
                                    <div className="col-span-2 flex justify-center">
                                      <input
                                        type="text"
                                        value={s.reps}
                                        onChange={(e) => {
                                          const next = [...draftSets];
                                          next[sIdx] = { ...next[sIdx], reps: e.target.value };
                                          setDraftSets(next);
                                        }}
                                        placeholder="reps"
                                        className="w-full max-w-[52px] text-center bg-zinc-950 border border-zinc-700 focus:border-amber-500 rounded-lg py-1 text-xs font-mono font-bold text-white focus:outline-none"
                                      />
                                    </div>
                                  </>
                                )}
                                <div className="col-span-3 flex items-center justify-end gap-1">
                                  <button
                                    type="button"
                                    onClick={() => setOpenDraftSetNoteIdx(isNoteOpen ? null : sIdx)}
                                    className={`w-7 h-7 rounded-lg flex items-center justify-center border cursor-pointer ${
                                      hasNote || isNoteOpen
                                        ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                                        : 'bg-zinc-950 border-zinc-800 text-zinc-500 hover:text-zinc-200'
                                    }`}
                                    title={hasNote ? 'Modifica nota serie' : 'Aggiungi nota serie'}
                                  >
                                    <MessageSquare className="w-3.5 h-3.5" />
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      const next = [...draftSets];
                                      next[sIdx] = { ...next[sIdx], completed: !next[sIdx].completed };
                                      setDraftSets(next);
                                    }}
                                    className={`w-7 h-7 rounded-lg flex items-center justify-center transition cursor-pointer ${
                                      s.completed
                                        ? 'bg-emerald-500 text-black'
                                        : 'bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-700'
                                    }`}
                                    title="Segna serie completata"
                                  >
                                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                                  </button>

                                  {!exercise.isTimeBased && draftSets.length > 1 && (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setDraftSets(draftSets.filter((_, idx) => idx !== sIdx));
                                        if (openDraftSetNoteIdx === sIdx) setOpenDraftSetNoteIdx(null);
                                      }}
                                      className="w-6 h-7 rounded-lg flex items-center justify-center text-zinc-500 hover:text-rose-400 hover:bg-rose-950/30 cursor-pointer"
                                      title="Rimuovi questa serie"
                                    >
                                      <Trash2 className="w-3 h-3" />
                                    </button>
                                  )}
                                </div>
                              </div>

                              {(isNoteOpen || hasNote) && (
                                <div className="px-3 pb-2 pt-1 border-t border-zinc-800/60 bg-zinc-950/50 flex items-center gap-1.5">
                                  <input
                                    type="text"
                                    value={s.note || ''}
                                    onChange={(e) => {
                                      const next = [...draftSets];
                                      next[sIdx] = { ...next[sIdx], note: e.target.value };
                                      setDraftSets(next);
                                    }}
                                    placeholder={`Nota opzionale serie ${sIdx + 1}...`}
                                    className="flex-1 bg-zinc-900 border border-zinc-700 focus:border-amber-500 rounded-lg px-2.5 py-1 text-[11px] text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
                                  />
                                  {hasNote && (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        const next = [...draftSets];
                                        next[sIdx] = { ...next[sIdx], note: '' };
                                        setDraftSets(next);
                                        setOpenDraftSetNoteIdx(null);
                                      }}
                                      className="px-2 py-1 rounded-lg bg-zinc-900 hover:bg-rose-950/40 border border-zinc-800 text-[10px] font-bold text-zinc-400 hover:text-rose-400 cursor-pointer"
                                      title="Cancella nota serie"
                                    >
                                      Rimuovi
                                    </button>
                                  )}
                                </div>
                              )}
                            </div>
                          );
                        })}

                        {!exercise.isTimeBased && (
                          <button
                            type="button"
                            onClick={() => {
                              const last = draftSets[draftSets.length - 1];
                              setDraftSets([
                                ...draftSets,
                                {
                                  weight: last?.weight || '',
                                  reps: last?.reps || String(exercise.defaultReps).split('+')[0].trim(),
                                  completed: true,
                                },
                              ]);
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white text-xs font-bold cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Aggiungi serie</span>
                          </button>
                        )}

                        <div className="space-y-1 pt-1">
                          <div className="flex items-center justify-between gap-2">
                            <label className="text-[11px] font-bold text-zinc-400 flex items-center gap-1">
                              <StickyNote className="w-3 h-3 text-amber-400" />
                              <span>Nota esercizio (opzionale)</span>
                            </label>
                            {draftExerciseNote.trim().length > 0 && (
                              <button
                                type="button"
                                onClick={() => setDraftExerciseNote('')}
                                className="text-[11px] text-zinc-400 hover:text-rose-400 cursor-pointer"
                              >
                                Rimuovi nota
                              </button>
                            )}
                          </div>
                          <textarea
                            rows={2}
                            value={draftExerciseNote}
                            onChange={(e) => setDraftExerciseNote(e.target.value)}
                            placeholder="Es. ottima esecuzione, prossima volta +1 kg..."
                            className="w-full bg-zinc-900 border border-zinc-700 focus:border-amber-500 rounded-xl px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none resize-none"
                          />
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-1 flex-wrap">
                          {snapshot ? (
                            <button
                              type="button"
                              onClick={() => {
                                setConfirmDeleteExerciseId(exercise.id);
                                setEditingExerciseId(null);
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-950/30 hover:bg-rose-950/60 border border-rose-500/35 text-rose-300 text-xs font-bold cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Elimina salvataggio</span>
                            </button>
                          ) : (
                            <span />
                          )}

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingExerciseId(null)}
                              className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-semibold cursor-pointer"
                            >
                              Annulla
                            </button>
                            <button
                              type="button"
                              onClick={() => commitEditSnapshot(exercise)}
                              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black cursor-pointer"
                            >
                              <Save className="w-3.5 h-3.5" />
                              <span>Salva</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : !snapshot ? (
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 py-2 text-xs text-zinc-400">
                        <span>Non salvato in data {formatItalianShortDate(activeDate)}.</span>
                        <button
                          type="button"
                          onClick={() => saveSingleExerciseFromHome(exercise, activeDate)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-emerald-600/20 border border-zinc-800 hover:border-emerald-500/40 text-zinc-200 hover:text-emerald-300 text-xs font-bold transition cursor-pointer"
                        >
                          <Save className="w-3 h-3" />
                          <span>Salva qui i dati attuali</span>
                        </button>
                      </div>
                    ) : exercise.isTimeBased ? (
                      <div className="space-y-1.5">
                        <div className="rounded-xl bg-zinc-900/90 border-2 border-zinc-600/75 p-1.5 grid grid-cols-12 gap-1.5 items-stretch">
                          <div className="col-span-7 rounded-lg bg-zinc-950 border border-zinc-500/75 px-2.5 py-1.5 flex items-center">
                            <span className="text-xs font-bold text-zinc-100">Durata salvata</span>
                          </div>
                          <div className="col-span-5 rounded-lg bg-zinc-950 border border-zinc-500/75 px-2.5 py-1.5 flex items-center justify-center">
                            <span className="font-mono text-xs sm:text-sm font-black text-white">
                              {snapshot.sets[0]?.reps || exercise.defaultReps}
                            </span>
                          </div>
                        </div>
                        {hasExerciseNote && (
                          <div className="px-2.5 py-1.5 rounded-lg bg-amber-500/15 border border-amber-400/55 flex items-start gap-1.5 text-[11px] text-amber-100">
                            <StickyNote className="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5" />
                            <span className="leading-snug">{snapshot.exerciseNote}</span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        <div className="grid grid-cols-12 gap-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-300 px-1.5">
                          <span className="col-span-4 text-center">Serie</span>
                          <span className="col-span-5 text-center">Carico (kg)</span>
                          <span className="col-span-3 text-center">Reps</span>
                        </div>

                        {snapshot.sets.map((s, sIdx) => {
                          const hasSetNote = Boolean(s.note && s.note.trim().length > 0);
                          const { weightLabel, repsLabel, isBodyweight, isEmpty } = formatSetDisplay(
                            s.weight,
                            s.reps
                          );
                          return (
                            <div
                              key={sIdx}
                              className={`rounded-xl border-2 p-1.5 transition-colors ${
                                s.completed
                                  ? 'bg-emerald-950/30 border-emerald-500/65'
                                  : 'bg-zinc-900/90 border-zinc-600/75'
                              }`}
                            >
                              <div className="grid grid-cols-12 gap-1.5 items-stretch">
                                {/* Box 1: Serie */}
                                <div
                                  className={`col-span-4 rounded-lg border px-1.5 py-1.5 flex items-center justify-center gap-1.5 ${
                                    s.completed
                                      ? 'bg-emerald-950/55 border-emerald-400/65'
                                      : 'bg-zinc-950 border-zinc-500/75'
                                  }`}
                                >
                                  <span
                                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                      s.completed ? 'bg-emerald-400' : 'bg-zinc-400'
                                    }`}
                                  />
                                  <span className="text-[11px] sm:text-xs font-bold text-white whitespace-nowrap">
                                    Serie {sIdx + 1}
                                  </span>
                                </div>

                                {/* Box 2: Carico (kg) / Corpo libero / - */}
                                <div
                                  className={`col-span-5 rounded-lg border px-1.5 py-1.5 flex items-center justify-center ${
                                    s.completed
                                      ? 'bg-emerald-950/55 border-emerald-400/65'
                                      : 'bg-zinc-950 border-zinc-500/75'
                                  }`}
                                >
                                  <span
                                    className={`whitespace-nowrap ${
                                      isEmpty
                                        ? 'font-mono text-xs sm:text-sm font-bold text-zinc-400'
                                        : isBodyweight
                                        ? 'text-[11px] sm:text-xs font-black text-sky-300'
                                        : 'font-mono text-xs sm:text-sm font-black text-white'
                                    }`}
                                  >
                                    {weightLabel}
                                  </span>
                                </div>

                                {/* Box 3: Reps / - */}
                                <div
                                  className={`col-span-3 rounded-lg border px-1.5 py-1.5 flex items-center justify-center ${
                                    s.completed
                                      ? 'bg-emerald-950/55 border-emerald-400/65'
                                      : 'bg-zinc-950 border-zinc-500/75'
                                  }`}
                                >
                                  <span
                                    className={`font-mono whitespace-nowrap ${
                                      repsLabel === '-'
                                        ? 'text-xs sm:text-sm font-bold text-zinc-400'
                                        : 'text-xs sm:text-sm font-black text-white'
                                    }`}
                                  >
                                    {repsLabel}
                                  </span>
                                </div>
                              </div>

                              {/* Per-set note inside its own crisp box, shown ONLY if non-empty */}
                              {hasSetNote && (
                                <div className="mt-1.5 px-2.5 py-1.5 rounded-lg bg-amber-500/15 border border-amber-400/55 flex items-start gap-1.5 text-[11px] text-amber-100">
                                  <MessageSquare className="w-3 h-3 text-amber-300 shrink-0 mt-0.5" />
                                  <span className="leading-snug">{s.note}</span>
                                </div>
                              )}
                            </div>
                          );
                        })}

                        {/* Exercise note shown ONLY if non-empty */}
                        {hasExerciseNote && (
                          <div className="px-2.5 py-1.5 rounded-lg bg-amber-500/15 border border-amber-400/55 flex items-start gap-1.5 text-[11px] text-amber-100">
                            <StickyNote className="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5" />
                            <span className="leading-snug">{snapshot.exerciseNote}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Archived / Replaced Exercises preserved from older dates (e.g. Dips su Panca) */}
            {archivedSnapshots.map((snapshot) => {
              const prevSnap = previousEntry?.exercises[snapshot.exerciseId];
              const delta = computeExerciseDelta(snapshot, prevSnap);
              const hasExNote = Boolean(snapshot.exerciseNote && snapshot.exerciseNote.trim().length > 0);
              const isConfirmingDel = confirmDeleteExerciseId === snapshot.exerciseId;

              return (
                <div
                  key={`archived-${snapshot.exerciseId}`}
                  className="relative rounded-2xl border-2 border-zinc-600/80 bg-[#111114] transition-all overflow-hidden shadow-xl shadow-black/50"
                >
                  <div className="px-3.5 py-2.5 sm:px-4 sm:py-3 flex flex-col sm:flex-row gap-2 items-start sm:items-center justify-between">
                    <div className="flex items-start gap-2.5 flex-1 min-w-0">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 font-bold text-xs bg-emerald-500 text-black shadow-md shadow-emerald-500/20">
                        <Check className="w-4 h-4 stroke-[3]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap mb-0.5">
                          <span className="px-1.5 py-0.5 rounded bg-zinc-800 border border-zinc-600 text-[9px] font-bold uppercase tracking-wider text-amber-300">
                            Esercizio precedente
                          </span>
                          {delta && (
                            <span
                              className={`px-2 py-0.5 rounded-md text-[10px] font-black inline-flex items-center gap-1 border ${
                                delta.direction === 'up'
                                  ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                                  : delta.direction === 'down'
                                  ? 'bg-rose-500/15 border-rose-500/35 text-rose-300'
                                  : 'bg-zinc-900 border-zinc-700 text-zinc-400'
                              }`}
                            >
                              {delta.direction === 'up' ? (
                                <TrendingUp className="w-3 h-3" />
                              ) : delta.direction === 'down' ? (
                                <TrendingDown className="w-3 h-3" />
                              ) : null}
                              <span>{delta.label}</span>
                            </span>
                          )}
                        </div>
                        <h3 className="text-[15px] sm:text-base font-bold text-white tracking-tight leading-snug">
                          {snapshot.exerciseName}
                        </h3>
                        {snapshot.savedTimeLabel && (
                          <span className="text-[10px] text-zinc-400 inline-flex items-center gap-1 mt-0.5">
                            <Clock className="w-3 h-3 text-zinc-500" />
                            <span>Salvato il {formatItalianShortDate(activeDate)} alle {snapshot.savedTimeLabel}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmDeleteExerciseId(isConfirmingDel ? null : snapshot.exerciseId)
                        }
                        className={`p-1.5 rounded-lg border transition cursor-pointer ${
                          isConfirmingDel
                            ? 'bg-rose-600 text-white border-rose-500'
                            : 'bg-zinc-900 hover:bg-rose-950/40 border-zinc-700 hover:border-rose-500/40 text-zinc-300 hover:text-rose-400'
                        }`}
                        title="Elimina questo salvataggio"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {isConfirmingDel && (
                    <div className="mx-3.5 mb-2.5 p-2.5 rounded-xl bg-rose-950/30 border border-rose-500/40 flex items-center justify-between gap-2 text-xs">
                      <span className="text-rose-200 font-semibold">
                        Eliminare il salvataggio storico di <strong>{snapshot.exerciseName}</strong>?
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteExerciseId(null)}
                          className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-200 font-semibold cursor-pointer"
                        >
                          Annulla
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteExerciseSnapshot(activeDate, snapshot.exerciseId)}
                          className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-black cursor-pointer"
                        >
                          Elimina
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="px-3 sm:px-4 pb-3.5 pt-2 border-t border-zinc-700/70">
                    {snapshot.isTimeBased ? (
                      <div className="space-y-1.5">
                        <div className="rounded-xl bg-zinc-900/90 border-2 border-zinc-600/75 p-1.5 grid grid-cols-12 gap-1.5 items-stretch">
                          <div className="col-span-7 rounded-lg bg-zinc-950 border border-zinc-500/75 px-2.5 py-1.5 flex items-center">
                            <span className="text-xs font-bold text-zinc-100">Durata salvata</span>
                          </div>
                          <div className="col-span-5 rounded-lg bg-zinc-950 border border-zinc-500/75 px-2.5 py-1.5 flex items-center justify-center">
                            <span className="font-mono text-xs sm:text-sm font-black text-white">
                              {snapshot.sets[0]?.reps || '-'}
                            </span>
                          </div>
                        </div>
                        {hasExNote && (
                          <div className="px-2.5 py-1.5 rounded-lg bg-amber-500/15 border border-amber-400/55 flex items-start gap-1.5 text-[11px] text-amber-100">
                            <StickyNote className="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5" />
                            <span className="leading-snug">{snapshot.exerciseNote}</span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        <div className="grid grid-cols-12 gap-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-300 px-1.5">
                          <span className="col-span-4 text-center">Serie</span>
                          <span className="col-span-5 text-center">Carico (kg)</span>
                          <span className="col-span-3 text-center">Reps</span>
                        </div>
                        {snapshot.sets.map((s, sIdx) => {
                          const hasSetNote = Boolean(s.note && s.note.trim().length > 0);
                          const { weightLabel, repsLabel, isBodyweight, isEmpty } = formatSetDisplay(
                            s.weight,
                            s.reps
                          );
                          return (
                            <div
                              key={sIdx}
                              className={`rounded-xl border-2 p-1.5 ${
                                s.completed
                                  ? 'bg-emerald-950/30 border-emerald-500/65'
                                  : 'bg-zinc-900/90 border-zinc-600/75'
                              }`}
                            >
                              <div className="grid grid-cols-12 gap-1.5 items-stretch">
                                <div
                                  className={`col-span-4 rounded-lg border px-1.5 py-1.5 flex items-center justify-center gap-1.5 ${
                                    s.completed
                                      ? 'bg-emerald-950/55 border-emerald-400/65'
                                      : 'bg-zinc-950 border-zinc-500/75'
                                  }`}
                                >
                                  <span
                                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                      s.completed ? 'bg-emerald-400' : 'bg-zinc-400'
                                    }`}
                                  />
                                  <span className="text-[11px] sm:text-xs font-bold text-white whitespace-nowrap">
                                    Serie {sIdx + 1}
                                  </span>
                                </div>
                                <div
                                  className={`col-span-5 rounded-lg border px-1.5 py-1.5 flex items-center justify-center ${
                                    s.completed
                                      ? 'bg-emerald-950/55 border-emerald-400/65'
                                      : 'bg-zinc-950 border-zinc-500/75'
                                  }`}
                                >
                                  <span
                                    className={`whitespace-nowrap ${
                                      isEmpty
                                        ? 'font-mono text-xs sm:text-sm font-bold text-zinc-400'
                                        : isBodyweight
                                        ? 'text-[11px] sm:text-xs font-black text-sky-300'
                                        : 'font-mono text-xs sm:text-sm font-black text-white'
                                    }`}
                                  >
                                    {weightLabel}
                                  </span>
                                </div>
                                <div
                                  className={`col-span-3 rounded-lg border px-1.5 py-1.5 flex items-center justify-center ${
                                    s.completed
                                      ? 'bg-emerald-950/55 border-emerald-400/65'
                                      : 'bg-zinc-950 border-zinc-500/75'
                                  }`}
                                >
                                  <span
                                    className={`font-mono whitespace-nowrap ${
                                      repsLabel === '-'
                                        ? 'text-xs sm:text-sm font-bold text-zinc-400'
                                        : 'text-xs sm:text-sm font-black text-white'
                                    }`}
                                  >
                                    {repsLabel}
                                  </span>
                                </div>
                              </div>
                              {hasSetNote && (
                                <div className="mt-1.5 px-2.5 py-1.5 rounded-lg bg-amber-500/15 border border-amber-400/55 flex items-start gap-1.5 text-[11px] text-amber-100">
                                  <MessageSquare className="w-3 h-3 text-amber-300 shrink-0 mt-0.5" />
                                  <span className="leading-snug">{s.note}</span>
                                </div>
                              )}
                            </div>
                          );
                        })}
                        {hasExNote && (
                          <div className="px-2.5 py-1.5 rounded-lg bg-amber-500/15 border border-amber-400/55 flex items-start gap-1.5 text-[11px] text-amber-100">
                            <StickyNote className="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5" />
                            <span className="leading-snug">{snapshot.exerciseNote}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
        </>
        )}
      </main>
    </div>
  );
};
