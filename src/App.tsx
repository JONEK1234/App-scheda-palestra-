import React, { useState, useEffect, useMemo } from 'react';
import { 
  WORKOUT_DAYS, 
  getTodayWorkoutDayId, 
  isActualWorkoutDay 
} from './data/workoutData';
import { 
  DayOfWeekId, 
  Exercise, 
  WorkoutSessionLogs, 
  StoredSetLog,
  NoteEntry,
  ActiveViewMode,
  WorkoutCustomizations,
  WorkoutDay,
  GymSubscriptionState,
  ProgressiveOverloadStore,
  OverloadWeekConfig,
  ProgressionPlanStore
} from './types/workout';
import { INITIAL_NOTES } from './data/notesData';
import { Header } from './components/Header';
import { BodyWeightWidget } from './components/BodyWeightWidget';
import { HistoryModal } from './components/HistoryModal';
import { FullPageNotesView } from './components/FullPageNotesView';
import { ProgressiveOverloadView } from './components/ProgressiveOverloadView';
import { FullPageWeightView } from './components/FullPageWeightView';
import { FullPageSubscriptionView } from './components/FullPageSubscriptionView';
import { BackupModal } from './components/BackupModal';
import { InlineEditable } from './components/InlineEditable';
import { DaySelector } from './components/DaySelector';
import { ExerciseCard } from './components/ExerciseCard';
import { ExerciseModal } from './components/ExerciseModal';
import { RestTimer } from './components/RestTimer';
import { OfflineIndicator } from './components/OfflineIndicator';
import { 
  Clock, 
  Dumbbell, 
  Flame, 
  Sparkles, 
  ChevronRight, 
  Share2, 
  Award,
  Layers,
  TrendingUp,
  Check,
  Copy
} from 'lucide-react';
import { formatWorkoutDayForAI, copyTextToClipboard } from './utils/exportDayForAI';
import { preloadWorkoutDaysMedia } from './utils/mediaPreloader';
import { getSavedZoomedPhoto, clearSavedZoomedPhoto } from './utils/photoState';
import {
  PROGRESSIVE_STORE_KEY,
  WEEK_CONFIG_KEY,
  EXERCISE_NOTES_KEY,
  loadProgressiveStore,
  saveProgressiveStore,
  loadWeekConfig,
  saveWeekConfig,
  loadExerciseNotes,
  saveExerciseNotes,
  loadProgressionPlans,
  saveProgressionPlans,
  getTodayIsoDate,
  getCurrentTimeLabel,
  getLatestSavedDateForExercise,
  formatItalianShortDate,
  getWeekNumberForDate,
  reorderArrayItem,
} from './utils/progressiveOverload';

const STORAGE_KEY = 'ironroutine_user_logs_v1';

// Initialize logs with default sets and weights, merging with user's saved data
function getInitialWorkoutLogs(): WorkoutSessionLogs {
  let saved: WorkoutSessionLogs = {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) saved = JSON.parse(raw);
  } catch {
    saved = {};
  }

  const result: WorkoutSessionLogs = { ...saved };

  WORKOUT_DAYS.forEach((day) => {
    day.exercises.forEach((ex) => {
      const setsCount = ex.isTimeBased ? 1 : ex.setsCount;
      const currentSets = result[ex.id] ? [...result[ex.id]] : [];

      for (let i = 0; i < setsCount; i++) {
        const existingSet = currentSets[i];
        if (!existingSet) {
          currentSets[i] = {
            reps: String(ex.defaultReps).split('+')[0].trim(),
            weight: ex.defaultWeightKg !== undefined ? String(ex.defaultWeightKg) : '',
            completed: false,
          };
        } else if (
          ex.isTimeBased &&
          (ex.id === 'g1_ex1' ||
            ex.id === 'g2_ex1' ||
            ex.id === 'g3_ex1' ||
            ex.id === 'g1_ex10' ||
            ex.id === 'g2_ex9' ||
            ex.id === 'g3_ex8')
        ) {
          currentSets[i] = {
            ...existingSet,
            reps: String(ex.defaultReps),
          };
        } else if (
          ex.defaultWeightKg !== undefined &&
          (existingSet.weight === '' || existingSet.weight === undefined ||
           ((ex.id === 'g1_ex5' || ex.id === 'g1_ex6') && (!existingSet.weight || existingSet.weight === '0')))
        ) {
          // Pre-populate with default weight if not set by user
          currentSets[i] = {
            ...existingSet,
            weight: String(ex.defaultWeightKg),
          };
        }
      }
      result[ex.id] = currentSets;
    });
  });

  return result;
}

export default function App() {
  // Auto-detect initial day based on real-world today
  const [selectedDayId, setSelectedDayId] = useState<DayOfWeekId>(() => getTodayWorkoutDayId());
  
  // Stored sets and logs: exerciseId -> StoredSetLog[]
  const [logs, setLogs] = useState<WorkoutSessionLogs>(() => getInitialWorkoutLogs());

  // Active full-screen view mode: workout, notes hub, progressive overload, weight, or subscription
  const [viewMode, setViewMode] = useState<ActiveViewMode>('workout');

  // Notes state (ordered from newest to oldest)
  const NOTES_STORAGE_KEY = 'ironroutine_notes_v2';
  const [notes, setNotes] = useState<NoteEntry[]>(() => {
    try {
      const saved = localStorage.getItem(NOTES_STORAGE_KEY);
      if (saved) {
        const parsed: NoteEntry[] = JSON.parse(saved);
        // Refresh notes with latest content and categories
        const resocontoNote = INITIAL_NOTES.find((n) => n.id === 'note_2026_11_03')!;
        const nov04Note = INITIAL_NOTES.find((n) => n.id === 'note_2026_11_04')!;
        const nov10Note = INITIAL_NOTES.find((n) => n.id === 'note_2026_11_10_lunedi')!;
        const oct26Note = INITIAL_NOTES.find((n) => n.id === 'note_2026_10_26')!;
        
        let currentList = parsed.map((n) => {
          if (n.id === 'note_2026_11_03') return resocontoNote;
          if (n.id === 'note_2026_11_04') return nov04Note;
          if (n.id === 'note_2026_10_26') return oct26Note;
          if (n.id === 'note_2026_11_10_lunedi') return nov10Note;

          const parts = n.date ? n.date.split('/') : [];
          const mKey = parts.length === 3 ? `${parts[2].trim()}-${parts[1].trim().padStart(2, '0')}` : '2026-11';
          return {
            ...n,
            category: n.category || (n.id.includes('resoconto') || n.title.includes('Resoconto') ? 'scientific' : 'workout_update'),
            monthKey: n.monthKey || mKey,
          };
        });

        if (!currentList.some((n) => n.id === 'note_2026_11_10_lunedi')) {
          currentList = [nov10Note, ...currentList];
        }
        if (!currentList.some((n) => n.id === 'note_2026_11_04')) {
          currentList = [nov04Note, ...currentList];
        }
        return currentList;
      }
      return INITIAL_NOTES;
    } catch {
      return INITIAL_NOTES;
    }
  });

  // Sync notes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // storage fallback
    }
  }, [notes]);

  const handleAddNote = (newNoteData: Omit<NoteEntry, 'id' | 'timestamp'>) => {
    const newNote: NoteEntry = {
      ...newNoteData,
      id: `note_${Date.now()}`,
      timestamp: Date.now(),
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const handleUpdateNote = (updated: NoteEntry) => {
    setNotes((prev) => prev.map((n) => (n.id === updated.id ? updated : n)));
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  // Backup & Restore Modal state
  const [isBackupModalOpen, setIsBackupModalOpen] = useState(false);

  // App Words & Workout Customizations (Persisted across sessions and backups)
  const WORKOUT_CUSTOMIZATIONS_STORAGE_KEY = 'ironroutine_workout_customizations_v1';
  const REST_TIMER_STORAGE_KEY = 'ironroutine_custom_rest_seconds';
  const GYM_SUBSCRIPTION_STORAGE_KEY = 'ironroutine_gym_subscription_v1';

  const [gymSubscription, setGymSubscription] = useState<GymSubscriptionState>(() => {
    try {
      const saved = localStorage.getItem(GYM_SUBSCRIPTION_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.expiryDate) {
          return {
            expiryDate: parsed.expiryDate,
            activePlanLabel: parsed.activePlanLabel || 'Abbonamento Palestra',
            history: Array.isArray(parsed.history) ? parsed.history : [],
          };
        }
      }
    } catch {}
    return {
      expiryDate: '2026-12-28',
      activePlanLabel: 'Abbonamento Palestra',
      history: [],
    };
  });

  const handleUpdateGymSubscription = (next: GymSubscriptionState) => {
    setGymSubscription(next);
    try {
      localStorage.setItem(GYM_SUBSCRIPTION_STORAGE_KEY, JSON.stringify(next));
    } catch {}
  };

  // Progressive Overload Store, Automatic Week Counter & Optional Exercise Notes
  const [progressiveStore, setProgressiveStore] = useState<ProgressiveOverloadStore>(() =>
    loadProgressiveStore()
  );
  const [weekConfig, setWeekConfig] = useState<OverloadWeekConfig>(() => loadWeekConfig());
  const [exerciseNotes, setExerciseNotes] = useState<Record<string, string>>(() =>
    loadExerciseNotes()
  );
  const [progressionPlans, setProgressionPlans] = useState<ProgressionPlanStore>(() =>
    loadProgressionPlans()
  );

  const handleUpdateProgressiveStore = (next: ProgressiveOverloadStore) => {
    setProgressiveStore(next);
    saveProgressiveStore(next);
  };

  const handleUpdateWeekConfig = (next: OverloadWeekConfig) => {
    setWeekConfig(next);
    saveWeekConfig(next);
  };

  const handleUpdateProgressionPlans = (next: ProgressionPlanStore) => {
    setProgressionPlans(next);
    saveProgressionPlans(next);
  };

  const handleApplyTargetToHome = (exerciseId: string, nextSets: StoredSetLog[]) => {
    setLogs((prev) => ({
      ...prev,
      [exerciseId]: nextSets,
    }));
  };

  const handleUpdateExerciseNote = (exerciseId: string, note: string) => {
    setExerciseNotes((prev) => {
      const next = { ...prev };
      if (note.length === 0) {
        delete next[exerciseId];
      } else {
        next[exerciseId] = note;
      }
      saveExerciseNotes(next);
      return next;
    });
  };

  const handleSaveExerciseToProgressive = (exercise: Exercise) => {
    const todayIso = getTodayIsoDate();
    const setsCount = exercise.isTimeBased ? 1 : exercise.setsCount;
    const rawLogs = logs[exercise.id] || [];
    const sets: StoredSetLog[] = Array.from({ length: setsCount }).map((_, idx) => {
      const s = rawLogs[idx];
      const cleanedNote = s?.note?.trim() || undefined;
      return {
        weight: s?.weight ?? (exercise.defaultWeightKg !== undefined ? String(exercise.defaultWeightKg) : ''),
        reps: s?.reps ?? String(exercise.defaultReps).split('+')[0].trim(),
        completed: Boolean(s?.completed),
        ...(cleanedNote ? { note: cleanedNote } : {}),
      };
    });
    const cleanedExNote = exerciseNotes[exercise.id]?.trim() || undefined;
    const existingExercises = progressiveStore[selectedDayId]?.[todayIso]?.exercises || {};
    const nextStore: ProgressiveOverloadStore = {
      ...progressiveStore,
      [selectedDayId]: {
        ...(progressiveStore[selectedDayId] || {}),
        [todayIso]: {
          date: todayIso,
          exercises: {
            ...existingExercises,
            [exercise.id]: {
              exerciseId: exercise.id,
              exerciseName: exercise.name,
              sets,
              ...(cleanedExNote ? { exerciseNote: cleanedExNote } : {}),
              savedAt: Date.now(),
              savedTimeLabel: getCurrentTimeLabel(),
              isTimeBased: exercise.isTimeBased,
            },
          },
        },
      },
    };
    handleUpdateProgressiveStore(nextStore);
  };

  const [allSavedDayId, setAllSavedDayId] = useState<DayOfWeekId | null>(null);

  const handleSaveAllDayToProgressive = (day: WorkoutDay) => {
    const todayIso = getTodayIsoDate();
    const timeLabel = getCurrentTimeLabel();
    const existingExercises = progressiveStore[day.id]?.[todayIso]?.exercises || {};
    const mergedExercises = { ...existingExercises };

    day.exercises.forEach((exercise) => {
      const setsCount = exercise.isTimeBased ? 1 : exercise.setsCount;
      const rawLogs = logs[exercise.id] || [];
      const sets: StoredSetLog[] = Array.from({ length: setsCount }).map((_, idx) => {
        const s = rawLogs[idx];
        const cleanedNote = s?.note?.trim() || undefined;
        return {
          weight: s?.weight ?? (exercise.defaultWeightKg !== undefined ? String(exercise.defaultWeightKg) : ''),
          reps: s?.reps ?? String(exercise.defaultReps).split('+')[0].trim(),
          completed: Boolean(s?.completed),
          ...(cleanedNote ? { note: cleanedNote } : {}),
        };
      });
      const cleanedExNote = exerciseNotes[exercise.id]?.trim() || undefined;
      mergedExercises[exercise.id] = {
        exerciseId: exercise.id,
        exerciseName: exercise.name,
        sets,
        ...(cleanedExNote ? { exerciseNote: cleanedExNote } : {}),
        savedAt: Date.now(),
        savedTimeLabel: timeLabel,
        isTimeBased: exercise.isTimeBased,
      };
    });

    const nextStore: ProgressiveOverloadStore = {
      ...progressiveStore,
      [day.id]: {
        ...(progressiveStore[day.id] || {}),
        [todayIso]: {
          date: todayIso,
          exercises: mergedExercises,
        },
      },
    };
    handleUpdateProgressiveStore(nextStore);
    setAllSavedDayId(day.id);
    window.setTimeout(() => {
      setAllSavedDayId((prev) => (prev === day.id ? null : prev));
    }, 2500);
  };

  const [workoutCustomizations, setWorkoutCustomizations] = useState<WorkoutCustomizations>(() => {
    try {
      const saved = localStorage.getItem(WORKOUT_CUSTOMIZATIONS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });

  // Direct In-Place Edit Mode state
  const [isInlineEditing, setIsInlineEditing] = useState(false);
  const [preEditCustomizations, setPreEditCustomizations] = useState<WorkoutCustomizations | null>(null);

  // Rest Timer duration state (permanent custom user default)
  const [restTimerSeconds, setRestTimerSeconds] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(REST_TIMER_STORAGE_KEY);
      if (saved) {
        const val = parseInt(saved, 10);
        if (!isNaN(val) && val > 0) return val;
      }
    } catch {}
    return 90;
  });

  const handleUpdateDefaultRestSeconds = (secs: number) => {
    setRestTimerSeconds(secs);
    try {
      localStorage.setItem(REST_TIMER_STORAGE_KEY, String(secs));
    } catch {}
  };

  const handleToggleInlineEdit = () => {
    if (!isInlineEditing) {
      setPreEditCustomizations(workoutCustomizations);
      setIsInlineEditing(true);
    } else {
      handleConfirmInlineEdit();
    }
  };

  const handleConfirmInlineEdit = () => {
    // Blur any active element to commit pending contentEditable changes
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    try {
      localStorage.setItem(WORKOUT_CUSTOMIZATIONS_STORAGE_KEY, JSON.stringify(workoutCustomizations));
    } catch {}
    setIsInlineEditing(false);
    setPreEditCustomizations(null);
  };

  const handleCancelInlineEdit = () => {
    if (preEditCustomizations) {
      setWorkoutCustomizations(preEditCustomizations);
    }
    setIsInlineEditing(false);
    setPreEditCustomizations(null);
  };

  const handleUpdateDayField = (dayId: DayOfWeekId, field: string, value: string) => {
    setWorkoutCustomizations((prev) => {
      const existing = prev.dayOverrides?.[dayId] || {};
      return {
        ...prev,
        dayOverrides: {
          ...prev.dayOverrides,
          [dayId]: {
            ...existing,
            [field]: value,
          },
        },
      };
    });
  };

  const handleUpdateExerciseField = (exerciseId: string, field: string, value: string) => {
    setWorkoutCustomizations((prev) => {
      const existing = prev.exerciseOverrides?.[exerciseId] || {};
      return {
        ...prev,
        exerciseOverrides: {
          ...prev.exerciseOverrides,
          [exerciseId]: {
            ...existing,
            [field]: value,
          },
        },
      };
    });
  };

  // Dynamically computed workout days applying user custom words and overrides
  const workoutDays: WorkoutDay[] = useMemo(() => {
    return WORKOUT_DAYS.map((d) => {
      const dayOver = workoutCustomizations.dayOverrides?.[d.id];
      return {
        ...d,
        title: dayOver?.title !== undefined && dayOver.title !== '' ? dayOver.title : d.title,
        subtitle: dayOver?.subtitle !== undefined && dayOver.subtitle !== '' ? dayOver.subtitle : d.subtitle,
        dayName: dayOver?.dayName !== undefined && dayOver.dayName !== '' ? dayOver.dayName : d.dayName,
        estimatedDuration: dayOver?.estimatedDuration !== undefined && dayOver.estimatedDuration !== '' ? dayOver.estimatedDuration : d.estimatedDuration,
        exercises: d.exercises.map((ex) => {
          const exOver = workoutCustomizations.exerciseOverrides?.[ex.id];
          if (!exOver) return ex;
          return {
            ...ex,
            name: exOver.name !== undefined && exOver.name !== '' ? exOver.name : ex.name,
            prescription: exOver.prescription !== undefined && exOver.prescription !== '' ? exOver.prescription : ex.prescription,
            category: exOver.category !== undefined && exOver.category !== '' ? exOver.category : ex.category,
            weightNote: exOver.weightNote !== undefined ? exOver.weightNote : ex.weightNote,
            gripType: exOver.gripType !== undefined && exOver.gripType !== '' ? exOver.gripType : ex.gripType,
            setupDescription: exOver.setupDescription !== undefined && exOver.setupDescription !== '' ? exOver.setupDescription : ex.setupDescription,
          };
        }),
      };
    });
  }, [workoutCustomizations]);

  // Restore all application data from backup
  const handleRestoreData = (restored: {
    logs?: WorkoutSessionLogs;
    bodyWeight?: string;
    notes?: NoteEntry[];
    monthlySnapshots?: any;
    monthlyAnnotations?: any;
    customOverrides?: any;
    workoutCustomizations?: WorkoutCustomizations;
    workoutPeriods?: any;
    weightPeriods?: any;
    gymSubscription?: GymSubscriptionState;
    progressiveOverload?: ProgressiveOverloadStore;
    overloadWeekConfig?: OverloadWeekConfig;
    exerciseNotes?: Record<string, string>;
    progressionPlans?: ProgressionPlanStore;
  }) => {
    if (restored.logs) {
      setLogs(restored.logs);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(restored.logs));
      } catch {}
    }
    if (restored.bodyWeight) {
      setBodyWeight(restored.bodyWeight);
      try {
        localStorage.setItem(BODYWEIGHT_STORAGE_KEY, restored.bodyWeight);
      } catch {}
    }
    if (restored.notes && Array.isArray(restored.notes)) {
      setNotes(restored.notes);
      try {
        localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(restored.notes));
      } catch {}
    }
    if (restored.monthlySnapshots) {
      try {
        localStorage.setItem('ironroutine_monthly_snapshots_v2', JSON.stringify(restored.monthlySnapshots));
      } catch {}
    }
    if (restored.monthlyAnnotations) {
      try {
        localStorage.setItem('ironroutine_monthly_annotations_v2', JSON.stringify(restored.monthlyAnnotations));
      } catch {}
    }
    if (restored.customOverrides) {
      try {
        localStorage.setItem('ironroutine_custom_month_overrides_v1', JSON.stringify(restored.customOverrides));
      } catch {}
    }
    if (restored.workoutCustomizations) {
      setWorkoutCustomizations(restored.workoutCustomizations);
      try {
        localStorage.setItem(WORKOUT_CUSTOMIZATIONS_STORAGE_KEY, JSON.stringify(restored.workoutCustomizations));
      } catch {}
    }
    if (restored.workoutPeriods) {
      try {
        localStorage.setItem('ironroutine_workout_periods_v1', JSON.stringify(restored.workoutPeriods));
      } catch {}
    }
    if (restored.weightPeriods) {
      try {
        localStorage.setItem('ironroutine_weight_periods_v1', JSON.stringify(restored.weightPeriods));
      } catch {}
    }
    if (restored.gymSubscription && restored.gymSubscription.expiryDate) {
      handleUpdateGymSubscription(restored.gymSubscription);
    }
    if (restored.progressiveOverload && typeof restored.progressiveOverload === 'object') {
      handleUpdateProgressiveStore(restored.progressiveOverload);
    }
    if (restored.overloadWeekConfig && restored.overloadWeekConfig.anchorDate) {
      handleUpdateWeekConfig(restored.overloadWeekConfig);
    }
    if (restored.exerciseNotes && typeof restored.exerciseNotes === 'object') {
      setExerciseNotes(restored.exerciseNotes);
      saveExerciseNotes(restored.exerciseNotes);
    }
    if (restored.progressionPlans && typeof restored.progressionPlans === 'object') {
      handleUpdateProgressionPlans(restored.progressionPlans);
    }
  };

  // Modal for technical guide & tutorial video
  const [activeExerciseModal, setActiveExerciseModal] = useState<Exercise | null>(null);

  // Restore last zoomed photo if the user exited/reloaded the app while it was open
  useEffect(() => {
    const savedZoom = getSavedZoomedPhoto();
    if (!savedZoom) return;
    for (const day of workoutDays) {
      const found = day.exercises.find((ex) => ex.id === savedZoom.exerciseId);
      if (found) {
        const hasImg =
          found.referenceImages?.some((i) => i.url === savedZoom.url) ||
          found.progressionImages?.some((i) => i.url === savedZoom.url);
        if (hasImg) {
          setSelectedDayId(day.id);
          setActiveExerciseModal(found);
          return;
        }
      }
    }
    clearSavedZoomedPhoto();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // History & Notes Modal state
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);

  const BODYWEIGHT_STORAGE_KEY = 'ironroutine_user_bodyweight';

  // Body weight state (default 74 kg, permanent across days & sessions)
  const [bodyWeight, setBodyWeight] = useState<string>(() => {
    try {
      return localStorage.getItem(BODYWEIGHT_STORAGE_KEY) || '74';
    } catch {
      return '74';
    }
  });

  const handleUpdateBodyWeight = (newWeight: string) => {
    setBodyWeight(newWeight);
    try {
      localStorage.setItem(BODYWEIGHT_STORAGE_KEY, newWeight);
    } catch {
      // storage fallback
    }
  };

  // Rest Timer open/close state
  const [isRestTimerOpen, setIsRestTimerOpen] = useState(false);

  // Sync logs to localStorage permanently
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
    } catch {
      // Storage error fallback
    }
  }, [logs]);

  // Always start full-screen views at the very top so top navigation is immediately accessible
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [viewMode]);

  // Current active workout day data
  const currentDay = workoutDays.find((d) => d.id === selectedDayId) || workoutDays[0];

  // Progressively warm and cache exercise diagrams (active day first, auto-retries on reconnect)
  useEffect(() => {
    let cleanup = preloadWorkoutDaysMedia(workoutDays, selectedDayId);
    const handleOnline = () => {
      cleanup();
      cleanup = preloadWorkoutDaysMedia(workoutDays, selectedDayId);
    };
    window.addEventListener('online', handleOnline);
    return () => {
      cleanup();
      window.removeEventListener('online', handleOnline);
    };
  }, [workoutDays, selectedDayId]);

  // Update a specific set for an exercise
  const handleUpdateSetLog = (
    exerciseId: string,
    setIndex: number,
    updated: Partial<StoredSetLog>
  ) => {
    setLogs((prev) => {
      const currentSets = prev[exerciseId] ? [...prev[exerciseId]] : [];
      while (currentSets.length <= setIndex) {
        currentSets.push({ reps: '', weight: '', completed: false });
      }
      currentSets[setIndex] = {
        ...currentSets[setIndex],
        ...updated,
      };
      return {
        ...prev,
        [exerciseId]: currentSets,
      };
    });
  };

  // Reorder sets of an exercise by moving fromIndex to toIndex
  const handleReorderSetLog = (
    exerciseId: string,
    fromIndex: number,
    toIndex: number
  ) => {
    setLogs((prev) => {
      const exercise = workoutDays.flatMap((d) => d.exercises).find((e) => e.id === exerciseId);
      const setsCount = exercise ? (exercise.isTimeBased ? 1 : exercise.setsCount) : Math.max(fromIndex, toIndex) + 1;
      const baseList = prev[exerciseId] ? [...prev[exerciseId]] : [];
      while (baseList.length < setsCount) {
        baseList.push({
          weight: exercise?.defaultWeightKg !== undefined ? String(exercise.defaultWeightKg) : '',
          reps: exercise ? String(exercise.defaultReps).split('+')[0].trim() : '',
          completed: false,
        });
      }
      return {
        ...prev,
        [exerciseId]: reorderArrayItem(baseList, fromIndex, toIndex),
      };
    });
  };

  // Apply a weight to all sets of an exercise
  const handleApplyWeightToAllSets = (exerciseId: string, weight: string) => {
    setLogs((prev) => {
      const exercise = WORKOUT_DAYS.flatMap((d) => d.exercises).find((e) => e.id === exerciseId);
      const setsCount = exercise ? (exercise.isTimeBased ? 1 : exercise.setsCount) : 3;
      const currentSets = prev[exerciseId] ? [...prev[exerciseId]] : [];
      while (currentSets.length < setsCount) {
        currentSets.push({
          reps: exercise ? String(exercise.defaultReps).split('+')[0].trim() : '10',
          weight: '',
          completed: false,
        });
      }
      const updatedSets = currentSets.map((s) => ({
        ...s,
        weight,
      }));
      return {
        ...prev,
        [exerciseId]: updatedSets,
      };
    });
  };

  // Trigger rest timer
  const handleTriggerRestTimer = (seconds: number) => {
    setRestTimerSeconds(seconds);
    setIsRestTimerOpen(true);
  };

  // Copy selected day (exercises + descriptions + guides) for AI
  const [copiedDayId, setCopiedDayId] = useState<DayOfWeekId | null>(null);

  useEffect(() => {
    setCopiedDayId(null);
  }, [selectedDayId]);

  const handleCopyDayForAI = async () => {
    const formattedText = formatWorkoutDayForAI(currentDay, logs, bodyWeight);
    const ok = await copyTextToClipboard(formattedText);
    if (ok) {
      setCopiedDayId(currentDay.id);
      window.setTimeout(() => {
        setCopiedDayId((prev) => (prev === currentDay.id ? null : prev));
      }, 2500);
    }
  };

  // Reset current day's progress (keeps user saved weights and reps!)
  const handleResetCurrentDay = () => {
    setLogs((prev) => {
      const next = { ...prev };
      currentDay.exercises.forEach((ex) => {
        if (next[ex.id]) {
          next[ex.id] = next[ex.id].map((s) => ({ ...s, completed: false }));
        }
      });
      return next;
    });
  };

  // Compute completed exercises count for the current workout
  const completedExercisesCount = currentDay.exercises.filter((ex) => {
    const exLogs = logs[ex.id] || [];
    if (ex.isTimeBased) {
      return exLogs[0]?.completed === true;
    }
    return (
      exLogs.length >= ex.setsCount &&
      exLogs.slice(0, ex.setsCount).every((s) => s?.completed === true)
    );
  }).length;

  const totalExercisesCount = currentDay.exercises.length;
  const isDayFinished = completedExercisesCount === totalExercisesCount && totalExercisesCount > 0;

  // Check if current active day has notes
  const hasNotesForDay = notes.some((n) => n.dayId === selectedDayId) || selectedDayId === 1;

  // 1. FULL-SCREEN NOTES VIEW (Replaces whole screen as requested)
  if (viewMode === 'notes') {
    return (
      <FullPageNotesView
        notes={notes}
        onAddNote={handleAddNote}
        onUpdateNote={handleUpdateNote}
        onDeleteNote={handleDeleteNote}
        onBackToWorkout={() => setViewMode('workout')}
        activeDayId={selectedDayId}
        activeDayName={currentDay.dayName}
      />
    );
  }

  // 1.5 FULL-SCREEN PROGRESSIVE OVERLOAD VIEW
  if (viewMode === 'progressive') {
    return (
      <>
        <ProgressiveOverloadView
          days={workoutDays}
          initialDayId={selectedDayId}
          currentLogs={logs}
          currentExerciseNotes={exerciseNotes}
          store={progressiveStore}
          weekConfig={weekConfig}
          plans={progressionPlans}
          onUpdateStore={handleUpdateProgressiveStore}
          onUpdateWeekConfig={handleUpdateWeekConfig}
          onUpdatePlans={handleUpdateProgressionPlans}
          onApplyTargetToHome={handleApplyTargetToHome}
          onBackToWorkout={() => setViewMode('workout')}
          onOpenTutorial={(ex) => setActiveExerciseModal(ex)}
        />
        <ExerciseModal
          exercise={activeExerciseModal}
          onClose={() => setActiveExerciseModal(null)}
          accentColor={currentDay.accentColor}
        />
      </>
    );
  }

  // 2. FULL-SCREEN BODY WEIGHT VIEW (Replaces whole screen)
  if (viewMode === 'weight') {
    return (
      <FullPageWeightView
        currentWeight={bodyWeight}
        onUpdateCurrentWeight={handleUpdateBodyWeight}
        onBackToWorkout={() => setViewMode('workout')}
      />
    );
  }

  // 3.5 FULL-SCREEN GYM SUBSCRIPTION & RENEWAL VIEW
  if (viewMode === 'subscription') {
    return (
      <FullPageSubscriptionView
        subscription={gymSubscription}
        onUpdateSubscription={handleUpdateGymSubscription}
        onBackToWorkout={() => setViewMode('workout')}
      />
    );
  }

  // 4. STANDARD WORKOUT VIEW
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col selection:bg-red-600 selection:text-white">
      {/* Offline Connectivity Toast */}
      <OfflineIndicator />

      {/* Main App Header */}
      <Header
        completedCount={completedExercisesCount}
        totalCount={totalExercisesCount}
        onToggleTimer={() => setIsRestTimerOpen(!isRestTimerOpen)}
        isTimerOpen={isRestTimerOpen}
        onResetSession={handleResetCurrentDay}
        onOpenBackup={() => setIsBackupModalOpen(true)}
        onToggleInlineEdit={handleToggleInlineEdit}
        isInlineEditing={isInlineEditing}
        restSeconds={restTimerSeconds}
        appTitle={workoutCustomizations.appTitle}
        appBadge={workoutCustomizations.appBadge}
        appSubtitle={workoutCustomizations.appSubtitle}
        onUpdateAppTitle={(val) => setWorkoutCustomizations((p) => ({ ...p, appTitle: val }))}
        onUpdateAppSubtitle={(val) => setWorkoutCustomizations((p) => ({ ...p, appSubtitle: val }))}
        subscriptionExpiryDate={gymSubscription.expiryDate}
        onOpenSubscription={() => setViewMode('subscription')}
      />

      {/* Sticky Banner when Inline Editing is Active */}
      {isInlineEditing && (
        <div className="sticky top-0 z-40 bg-amber-950/95 border-b border-amber-500/60 backdrop-blur-md px-4 pb-3 safe-top-header-compact shadow-2xl animate-fade-in">
          <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
              <span className="text-xs sm:text-sm font-bold text-amber-200">
                ✏️ Modifica Testi Attiva: tocca qualsiasi parola evidenziata per cambiarla direttamente
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCancelInlineEdit}
                className="px-3.5 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-semibold text-zinc-300 hover:text-white transition cursor-pointer"
              >
                Annulla
              </button>
              <button
                type="button"
                onClick={handleConfirmInlineEdit}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-black transition active:scale-95 shadow-md shadow-emerald-950/40 cursor-pointer"
              >
                <Check className="w-4 h-4 stroke-[3]" />
                <span>Conferma e Salva</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Container */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-5 space-y-6">
        {/* Permanent iPhone-Style Body Weight Widget with Notes, Sovraccarico Progressivo and Weight Section buttons */}
        <BodyWeightWidget
          weight={bodyWeight}
          onUpdateWeight={handleUpdateBodyWeight}
          hasNotesForDay={hasNotesForDay}
          onOpenNotes={() => setViewMode('notes')}
          onOpenProgressiveOverload={() => setViewMode('progressive')}
          onOpenWeightView={() => setViewMode('weight')}
          activeDayName={currentDay.dayName}
        />

        {/* Day Selector Navigation */}
        <DaySelector
          days={workoutDays}
          selectedDayId={selectedDayId}
          onSelectDay={(dayId) => setSelectedDayId(dayId)}
        />

        {/* Current Workout Hero Header */}
        <div className="relative rounded-3xl bg-gradient-to-br from-zinc-900 via-zinc-950 to-black border border-zinc-800 p-5 sm:p-6 shadow-2xl overflow-hidden">
          {/* Subtle glowing orb in background */}
          <div
            className="absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none"
            style={{ backgroundColor: currentDay.accentColor }}
          />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider bg-red-600/20 text-red-400 border border-red-500/30">
                  <InlineEditable
                    isEditing={isInlineEditing}
                    value={currentDay.dayName}
                    onChange={(val) => handleUpdateDayField(currentDay.id, 'dayName', val)}
                  />
                </span>
                <span className="flex items-center gap-1 text-xs text-zinc-400">
                  <Clock className="w-3.5 h-3.5 text-zinc-400" />
                  <InlineEditable
                    isEditing={isInlineEditing}
                    value={currentDay.estimatedDuration}
                    onChange={(val) => handleUpdateDayField(currentDay.id, 'estimatedDuration', val)}
                  />
                </span>
                <button
                  type="button"
                  onClick={() => setViewMode('progressive')}
                  className="px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-500/20 border border-amber-500/35 text-amber-300 hover:bg-amber-500/30 transition cursor-pointer"
                  title="Vedi o imposta numero settimana nel Sovraccarico Progressivo"
                >
                  Settimana #{getWeekNumberForDate(getTodayIsoDate(), weekConfig)}
                </button>
              </div>

              <InlineEditable
                isEditing={isInlineEditing}
                value={currentDay.title}
                onChange={(val) => handleUpdateDayField(currentDay.id, 'title', val)}
                as="h2"
                className="text-xl sm:text-2xl font-black text-white tracking-tight"
              />
              <InlineEditable
                isEditing={isInlineEditing}
                value={currentDay.subtitle}
                onChange={(val) => handleUpdateDayField(currentDay.id, 'subtitle', val)}
                as="p"
                className="text-xs sm:text-sm text-zinc-400 font-medium"
              />
            </div>

            {/* Workout Quick Summary + Copy for AI Action */}
            <div className="flex flex-col sm:items-end gap-2.5 shrink-0">
              <div className="flex items-center justify-around sm:justify-start gap-3 bg-zinc-900/90 border border-zinc-800 p-3 rounded-2xl">
                <div className="text-center px-2">
                  <span className="block text-lg font-black text-white">
                    {currentDay.exercises.length}
                  </span>
                  <span className="text-[10px] text-zinc-400 uppercase font-semibold">
                    Esercizi
                  </span>
                </div>
                <div className="w-px h-8 bg-zinc-800" />
                <div className="text-center px-2">
                  <span className="block text-lg font-black text-emerald-400">
                    {completedExercisesCount}
                  </span>
                  <span className="text-[10px] text-zinc-400 uppercase font-semibold">
                    Completati
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => handleSaveAllDayToProgressive(currentDay)}
                  className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black border transition active:scale-[0.98] cursor-pointer shadow-md ${
                    allSavedDayId === currentDay.id
                      ? 'bg-emerald-500 border-emerald-400 text-black'
                      : 'bg-emerald-600 hover:bg-emerald-500 border-emerald-500/80 text-white'
                  }`}
                  title={`Salva subito tutti gli esercizi di ${currentDay.dayName} nel Sovraccarico Progressivo`}
                >
                  {allSavedDayId === currentDay.id ? (
                    <>
                      <Check className="w-4 h-4 stroke-[3] shrink-0" />
                      <span>Salvati tutti ({currentDay.exercises.length})!</span>
                    </>
                  ) : (
                    <>
                      <TrendingUp className="w-4 h-4 shrink-0" />
                      <span>Salva tutto ({currentDay.dayName})</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleCopyDayForAI}
                  className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border transition active:scale-[0.98] cursor-pointer ${
                    copiedDayId === currentDay.id
                      ? 'bg-emerald-500/20 border-emerald-500/60 text-emerald-300 shadow-lg shadow-emerald-950/30'
                      : 'bg-zinc-900 hover:bg-zinc-800 border-zinc-700/80 hover:border-zinc-500 text-zinc-100 shadow-md'
                  }`}
                >
                  {copiedDayId === currentDay.id ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Scheda {currentDay.dayName} copiata!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-red-400 shrink-0" />
                      <span>Copia {currentDay.dayName} per AI</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Celebration banner when entire workout is finished */}
          {isDayFinished && (
            <div className="mt-4 pt-4 border-t border-zinc-800/80 flex items-center gap-3 bg-emerald-950/40 p-3.5 rounded-2xl border border-emerald-500/40 animate-fade-in text-emerald-300 text-xs">
              <Award className="w-6 h-6 text-emerald-400 shrink-0" />
              <div>
                <strong className="block font-bold text-white text-sm">
                  Ottimo lavoro! Sessione completata con successo! 🔥
                </strong>
                <span>
                  Hai completato tutti i movimenti di {currentDay.dayName}. I tuoi carichi sono salvati per la prossima volta.
                </span>
              </div>
            </div>
          )}
        </div>

        {/* List of Exercises for the Day */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
              <Dumbbell className="w-3.5 h-3.5 text-red-500" />
              <span>Sequenza Esercizi ({currentDay.exercises.length})</span>
            </h3>
            <span className="text-[11px] text-zinc-400">
              Tocca un esercizio per video tutorial e guida alla presa
            </span>
          </div>

          <div className="space-y-4">
            {currentDay.exercises.map((exercise, index) => {
              const currentExerciseLogs = logs[exercise.id] || [];
              const latestSavedDate = getLatestSavedDateForExercise(
                progressiveStore,
                currentDay.id,
                exercise.id
              );
              const lastSavedLabel = latestSavedDate
                ? `${formatItalianShortDate(latestSavedDate)} • S#${getWeekNumberForDate(latestSavedDate, weekConfig)}`
                : null;

              return (
                <ExerciseCard
                  key={exercise.id}
                  exercise={exercise}
                  exerciseIndex={index}
                  setLogs={currentExerciseLogs}
                  onUpdateSetLog={handleUpdateSetLog}
                  onReorderSetLog={handleReorderSetLog}
                  onApplyWeightToAllSets={handleApplyWeightToAllSets}
                  onOpenTutorial={(ex) => setActiveExerciseModal(ex)}
                  onTriggerRestTimer={handleTriggerRestTimer}
                  accentColor={currentDay.accentColor}
                  isInlineEditing={isInlineEditing}
                  onUpdateExerciseField={handleUpdateExerciseField}
                  exerciseNote={exerciseNotes[exercise.id] || ''}
                  onUpdateExerciseNote={handleUpdateExerciseNote}
                  onSaveToProgressive={handleSaveExerciseToProgressive}
                  lastSavedLabel={lastSavedLabel}
                />
              );
            })}
          </div>
        </div>
      </main>

      {/* Floating / Minimized Rest Timer */}
      <RestTimer
        initialSeconds={restTimerSeconds}
        isOpen={isRestTimerOpen}
        onClose={() => setIsRestTimerOpen(false)}
        accentColor={currentDay.accentColor}
        onUpdateDefaultRestSeconds={handleUpdateDefaultRestSeconds}
      />

      {/* Full Detailed Exercise Modal (Photo/Illustration, Video Tutorial, Grip, Errors) */}
      <ExerciseModal
        exercise={activeExerciseModal}
        onClose={() => setActiveExerciseModal(null)}
        accentColor={currentDay.accentColor}
      />

      {/* History & Progression Notes Modal */}
      <HistoryModal
        isOpen={isHistoryModalOpen}
        onClose={() => setIsHistoryModalOpen(false)}
      />

      {/* Backup & Data Synchronization Modal */}
      <BackupModal
        isOpen={isBackupModalOpen}
        onClose={() => setIsBackupModalOpen(false)}
        logs={logs}
        bodyWeight={bodyWeight}
        notes={notes}
        workoutCustomizations={workoutCustomizations}
        gymSubscription={gymSubscription}
        onRestoreData={handleRestoreData}
      />

      {/* Clean Minimalist Footer */}
      <footer className="mt-12 py-6 border-t border-zinc-900 text-center text-xs text-zinc-400 space-y-1">
        <p className="font-semibold text-zinc-300">
          IronRoutine — La tua scheda palestra tascabile (PWA Offline)
        </p>
        <p className="text-[11px]">
          Lunedì (Push & Core) • Mercoledì (Pull & Cardio) • Venerdì (Legs & Polpacci)
        </p>
      </footer>
    </div>
  );
}
