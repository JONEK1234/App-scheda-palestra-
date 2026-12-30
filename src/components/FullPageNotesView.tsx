import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  Plus, 
  Trash2, 
  FileText, 
  Sparkles, 
  CheckCircle2, 
  ChevronRight, 
  Copy, 
  Check, 
  Dumbbell, 
  BookOpen, 
  Edit3, 
  Save, 
  Zap, 
  Activity, 
  Filter, 
  Flame, 
  Footprints, 
  Target 
} from 'lucide-react';
import { NoteEntry, DayOfWeekId } from '../types/workout';
import { StructuredResocontoView } from './StructuredResocontoView';

interface FullPageNotesViewProps {
  notes: NoteEntry[];
  onAddNote: (note: Omit<NoteEntry, 'id' | 'timestamp'>) => void;
  onUpdateNote: (note: NoteEntry) => void;
  onDeleteNote: (id: string) => void;
  onBackToWorkout: () => void;
  activeDayId: DayOfWeekId;
  activeDayName: string;
}

function parseMonthKey(dateStr: string): string {
  if (!dateStr) {
    const d = new Date();
    return `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}`;
  }
  const parts = dateStr.split('/');
  if (parts.length === 3) {
    const y = parts[2].trim();
    const m = parts[1].trim().padStart(2, '0');
    return `${y}-${m}`;
  }
  return '2026-11';
}

function formatMonthLabel(monthKey: string): string {
  const [year, month] = monthKey.split('-');
  const monthNames: Record<string, string> = {
    '01': 'Gennaio',
    '02': 'Febbraio',
    '03': 'Marzo',
    '04': 'Aprile',
    '05': 'Maggio',
    '06': 'Giugno',
    '07': 'Luglio',
    '08': 'Agosto',
    '09': 'Settembre',
    '10': 'Ottobre',
    '11': 'Novembre',
    '12': 'Dicembre'
  };
  return `${monthNames[month] || month} ${year}`;
}

export const FullPageNotesView: React.FC<FullPageNotesViewProps> = ({
  notes,
  onAddNote,
  onUpdateNote,
  onDeleteNote,
  onBackToWorkout,
  activeDayId,
}) => {
  // Main Section Toggle: "workout_updates" (Aggiornamenti Allenamenti) vs "scientific" (Note Scientifiche)
  const [activeSection, setActiveSection] = useState<'workout_updates' | 'scientific'>('workout_updates');

  // Sub-view: list vs reading a specific note
  const [selectedNote, setSelectedNote] = useState<NoteEntry | null>(null);
  const [readingMode, setReadingMode] = useState<'structured' | 'raw'>('structured');

  // Filter states inside "workout_updates"
  const [monthFilter, setMonthFilter] = useState<string>('all');
  const [dayFilter, setDayFilter] = useState<'all' | DayOfWeekId>('all');

  // New Note Form State
  const [isCreating, setIsCreating] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newCategory, setNewCategory] = useState<'workout_update' | 'scientific'>('workout_update');
  const [newDayId, setNewDayId] = useState<DayOfWeekId | undefined>(activeDayId);
  const [newBadge, setNewBadge] = useState('Aggiornamento');
  const [newDate, setNewDate] = useState(() => {
    const now = new Date();
    return `${now.getDate().toString().padStart(2, '0')}/${(now.getMonth() + 1).toString().padStart(2, '0')}/${now.getFullYear()}`;
  });
  const [copied, setCopied] = useState(false);

  // Edit Note State
  const [editingNote, setEditingNote] = useState<NoteEntry | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [editCategory, setEditCategory] = useState<'workout_update' | 'scientific'>('workout_update');
  const [editDayId, setEditDayId] = useState<DayOfWeekId | undefined>(1);
  const [editDayName, setEditDayName] = useState('Lunedì');
  const [editBadge, setEditBadge] = useState('');
  const [editDate, setEditDate] = useState('');

  // Extract all available months from notes
  const availableMonths = useMemo(() => {
    const set = new Set<string>();
    notes.forEach((n) => {
      const key = n.monthKey || parseMonthKey(n.date);
      if (key) set.add(key);
    });
    // Ensure 2026-11 and 2026-10 are always present as reference
    set.add('2026-11');
    set.add('2026-10');
    return Array.from(set).sort().reverse();
  }, [notes]);

  // Workout update notes count
  const workoutNotes = useMemo(() => {
    return notes.filter((n) => {
      const cat = n.category || (n.id.includes('resoconto') || n.title.includes('Resoconto') ? 'scientific' : 'workout_update');
      return cat === 'workout_update';
    });
  }, [notes]);

  // Scientific notes count
  const scientificNotes = useMemo(() => {
    return notes.filter((n) => {
      const cat = n.category || (n.id.includes('resoconto') || n.title.includes('Resoconto') ? 'scientific' : 'workout_update');
      return cat === 'scientific';
    });
  }, [notes]);

  // Filtered workout notes based on selected month and day
  const filteredWorkoutNotes = useMemo(() => {
    return [...workoutNotes]
      .filter((n) => {
        const mKey = n.monthKey || parseMonthKey(n.date);
        const matchMonth = monthFilter === 'all' || mKey === monthFilter;
        const matchDay = dayFilter === 'all' || n.dayId === dayFilter || !n.dayId;
        return matchMonth && matchDay;
      })
      .sort((a, b) => b.timestamp - a.timestamp);
  }, [workoutNotes, monthFilter, dayFilter]);

  const openEditModal = (note: NoteEntry) => {
    setEditingNote(note);
    setEditTitle(note.title);
    setEditContent(note.content);
    setEditCategory(note.category || (note.id.includes('resoconto') || note.title.includes('Resoconto') ? 'scientific' : 'workout_update'));
    setEditDayId(note.dayId);
    setEditDayName(note.dayName || 'Lunedì');
    setEditBadge(note.badge || '');
    setEditDate(note.date);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingNote || !editTitle.trim() || !editContent.trim()) return;

    const dayNames: Record<number, string> = { 1: 'Lunedì', 2: 'Mercoledì', 3: 'Venerdì' };
    const dateUsed = editDate.trim() || editingNote.date;
    const computedMonthKey = parseMonthKey(dateUsed);

    const updated: NoteEntry = {
      ...editingNote,
      title: editTitle.trim(),
      content: editContent.trim(),
      category: editCategory,
      dayId: editCategory === 'scientific' ? undefined : editDayId,
      dayName: editCategory === 'scientific' ? undefined : (editDayId ? dayNames[editDayId] : undefined),
      badge: editBadge.trim() || undefined,
      date: dateUsed,
      monthKey: computedMonthKey,
    };

    onUpdateNote(updated);
    if (selectedNote?.id === updated.id) {
      setSelectedNote(updated);
    }
    setEditingNote(null);
  };

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const now = new Date();
    const dateStr = newDate.trim() || `${now.getDate().toString().padStart(2, '0')}/${(now.getMonth() + 1).toString().padStart(2, '0')}/${now.getFullYear()}`;
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    const dayNames: Record<number, string> = { 1: 'Lunedì', 2: 'Mercoledì', 3: 'Venerdì' };
    const computedMonthKey = parseMonthKey(dateStr);

    onAddNote({
      title: newTitle.trim(),
      date: dateStr,
      time: timeStr,
      category: newCategory,
      dayId: newCategory === 'scientific' ? undefined : newDayId,
      dayName: newCategory === 'scientific' ? undefined : (newDayId ? dayNames[newDayId] : undefined),
      content: newContent.trim(),
      badge: newBadge.trim() || (newCategory === 'scientific' ? 'Nota Scientifica' : 'Aggiornamento Allenamento'),
      monthKey: computedMonthKey,
      isCustom: true,
    });

    setNewTitle('');
    setNewContent('');
    setNewBadge('Aggiornamento');
    setIsCreating(false);
  };

  const handleCopyNoteContent = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // 1. DETAIL / READING SUB-PAGE FOR A SPECIFIC NOTE
  if (selectedNote) {
    const isResoconto = 
      selectedNote.id === 'note_2026_11_03' || 
      selectedNote.title.includes('Resoconto Allenamento e Crescita Muscolare');

    const isNov10Note = 
      selectedNote.id === 'note_2026_11_10_lunedi' || 
      selectedNote.title.includes('PEC Fly, Shoulder Press, French Press');

    const isNov04Note = 
      selectedNote.id === 'note_2026_11_04' || 
      selectedNote.title.includes('Tapis Roulant, Cyclette, Alzate');

    const isNote2610 = 
      selectedNote.id === 'note_2026_10_26' || 
      selectedNote.title.includes('26/10');

    return (
      <div className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col selection:bg-red-600 selection:text-white">
        {/* Full-width Top Navigation Bar */}
        <header className="sticky top-0 z-30 bg-zinc-950/95 border-b border-zinc-800 backdrop-blur-md px-4 sm:px-6 pb-3.5 safe-top-header">
          <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
            <button
              onClick={() => setSelectedNote(null)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white text-xs font-semibold transition active:scale-95 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-emerald-400" />
              <span>Torna all'Elenco</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={() => openEditModal(selectedNote)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-amber-400 hover:text-amber-300 text-xs font-semibold transition active:scale-95 cursor-pointer"
                title="Modifica nota"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Modifica</span>
              </button>

              <button
                onClick={() => {
                  onDeleteNote(selectedNote.id);
                  setSelectedNote(null);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-red-950/40 border border-zinc-800 text-red-400 hover:text-red-300 text-xs font-semibold transition active:scale-95 cursor-pointer"
                title="Elimina nota definitivamente"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Elimina</span>
              </button>

              <button
                onClick={() => handleCopyNoteContent(selectedNote.content)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white text-xs font-medium transition cursor-pointer"
                title="Copia testo negli appunti"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400 font-bold">Copiato!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-zinc-400" />
                    <span>Copia</span>
                  </>
                )}
              </button>

              <button
                onClick={onBackToWorkout}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition active:scale-95 cursor-pointer shadow-sm"
              >
                <span>Torna alla Scheda</span>
              </button>
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
          {/* Note Header Card */}
          <div className="rounded-3xl bg-gradient-to-br from-zinc-900 via-zinc-950 to-black border border-zinc-800 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              {/* Category Pill */}
              <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider flex items-center gap-1 ${
                selectedNote.category === 'scientific'
                  ? 'bg-purple-950/40 text-purple-300 border border-purple-500/30'
                  : 'bg-emerald-950/40 text-emerald-300 border border-emerald-500/30'
              }`}>
                {selectedNote.category === 'scientific' ? (
                  <>
                    <BookOpen className="w-3 h-3" />
                    <span>Nota Scientifica & Guida</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-3 h-3" />
                    <span>Aggiornamento Allenamento</span>
                  </>
                )}
              </span>

              <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-zinc-900 text-zinc-300 border border-zinc-800 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                <span>{selectedNote.date}</span>
              </span>

              <span className="px-3 py-1 rounded-full text-xs font-medium text-zinc-400 bg-zinc-900 border border-zinc-800 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-zinc-500" />
                <span>{selectedNote.time}</span>
              </span>

              {selectedNote.dayName && (
                <span className="px-3 py-1 rounded-full text-xs font-bold text-red-400 bg-red-950/30 border border-red-500/30">
                  {selectedNote.dayName}
                </span>
              )}

              {selectedNote.monthKey && (
                <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold text-amber-300 bg-amber-950/30 border border-amber-500/30">
                  {formatMonthLabel(selectedNote.monthKey)}
                </span>
              )}

              {selectedNote.badge && (
                <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-zinc-800 text-zinc-300">
                  {selectedNote.badge}
                </span>
              )}
            </div>

            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-snug">
              {selectedNote.title}
            </h1>

            {/* View Mode Switcher Pills */}
            <div className="mt-5 pt-4 border-t border-zinc-800/80 flex items-center gap-2">
              <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider mr-1">
                Visualizzazione:
              </span>
              <button
                onClick={() => setReadingMode('structured')}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                  readingMode === 'structured'
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/40'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Strutturata & Chiara</span>
              </button>
              <button
                onClick={() => setReadingMode('raw')}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                  readingMode === 'raw'
                    ? 'bg-white text-black shadow-md'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Testo Integrale</span>
              </button>
            </div>
          </div>

          {/* Render based on mode */}
          {readingMode === 'structured' ? (
            isResoconto ? (
              <StructuredResocontoView onCopyText={() => handleCopyNoteContent(selectedNote.content)} />
            ) : isNov10Note ? (
              /* DEDICATED STRUCTURED VIEW FOR LUNEDÌ (PEC FLY, SHOULDER PRESS, FRENCH PRESS, PUSH DOWN, CRUNCH, TAPILURAN) */
              <div className="space-y-4 animate-fade-in">
                <div className="rounded-2xl bg-zinc-900/90 border border-emerald-500/30 p-5 space-y-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Aggiornamento Sessione Lunedì</span>
                  </div>
                  <p className="text-sm font-semibold text-white">
                    Registrati i carichi effettivi, le ripetizioni con cedimento muscolare e i parametri del Tapis Roulant.
                  </p>
                </div>

                <div className="space-y-3.5">
                  {/* 1. PEC FLY */}
                  <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-4 sm:p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Dumbbell className="w-4 h-4 text-emerald-400" />
                        <h3 className="text-sm sm:text-base font-black text-white">PEC Fly</h3>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-lg bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 font-bold text-xs">
                        18 kg → 23 kg
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 font-mono">
                        1ª serie: <strong className="text-white">18 kg</strong>
                      </span>
                      <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-emerald-500/30 text-xs text-emerald-300 font-mono">
                        2ª serie: <strong className="text-white">23 kg</strong> (Aumento carico)
                      </span>
                      <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-emerald-500/30 text-xs text-emerald-300 font-mono">
                        3ª serie: <strong className="text-white">23 kg</strong> (Mantenuto)
                      </span>
                    </div>
                  </div>

                  {/* 2. SHOULDER PRESS 9 KG */}
                  <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-4 sm:p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Dumbbell className="w-4 h-4 text-red-400" />
                        <h3 className="text-sm sm:text-base font-black text-white">Shoulder Press</h3>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-lg bg-red-600/20 text-red-300 border border-red-500/30 font-bold text-xs">
                        9 kg
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 font-mono">
                        Serie 1: <strong className="text-white">13 rip.</strong>
                      </span>
                      <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 font-mono">
                        Serie 2: <strong className="text-white">12 rip.</strong>
                      </span>
                      <span className="px-3 py-1.5 rounded-xl bg-red-950/40 border border-red-500/40 text-xs text-red-200 font-mono">
                        Serie 3: <strong className="text-white">14 rip.</strong> (Cedimento muscolare raggiunto 🔥)
                      </span>
                    </div>
                  </div>

                  {/* 3. FRENCH PRESS 5 KG */}
                  <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-4 sm:p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Dumbbell className="w-4 h-4 text-purple-400" />
                        <h3 className="text-sm sm:text-base font-black text-white">French Press</h3>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-lg bg-purple-600/20 text-purple-300 border border-purple-500/30 font-bold text-xs">
                        5 kg
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 font-mono">
                        Serie 1: <strong className="text-white">10 rip.</strong>
                      </span>
                      <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 font-mono">
                        Serie 2: <strong className="text-white">6 rip.</strong> (fatti bene)
                      </span>
                      <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 font-mono">
                        Serie 3: <strong className="text-white">6 rip.</strong> (fatti bene)
                      </span>
                      <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-purple-300 font-mono">
                        Serie finale: <strong className="text-white">9 rip.</strong>
                      </span>
                    </div>
                  </div>

                  {/* 4. PUSH DOWN SBARRA DIRITTA 18 KG */}
                  <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-4 sm:p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Dumbbell className="w-4 h-4 text-blue-400" />
                        <h3 className="text-sm sm:text-base font-black text-white">Push Down Sbarra Diritta</h3>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-lg bg-blue-600/20 text-blue-300 border border-blue-500/30 font-bold text-xs">
                        18 kg
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 font-mono">
                        Serie 1: <strong className="text-white">12 rip.</strong>
                      </span>
                      <span className="px-3 py-1.5 rounded-xl bg-amber-950/30 border border-amber-500/30 text-xs text-amber-200 font-mono">
                        Serie 2: <strong className="text-white">12 rip.</strong> (però cedimento)
                      </span>
                      <span className="px-3 py-1.5 rounded-xl bg-blue-950/40 border border-blue-500/40 text-xs text-blue-200 font-mono">
                        Serie 3: <strong className="text-white">16 rip.</strong> (sblocco di forza!)
                      </span>
                    </div>
                  </div>

                  {/* 5. CRUNCH ALLA TORRETTA */}
                  <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-4 sm:p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Flame className="w-4 h-4 text-orange-400" />
                        <h3 className="text-sm sm:text-base font-black text-white">Crunch alla Torretta</h3>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-lg bg-orange-600/20 text-orange-300 border border-orange-500/30 font-bold text-xs">
                        4 serie da 15 rip.
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 italic">
                      "Forse perché alta o perché era da tanto che non lo facevo o tutti e due"
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 font-mono">
                        Serie 1: <strong className="text-emerald-400">Va bene</strong> (15 rip.)
                      </span>
                      <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 font-mono">
                        Serie 2: <strong className="text-amber-400">Stanco</strong> (15 rip.)
                      </span>
                      <span className="px-3 py-1.5 rounded-xl bg-red-950/30 border border-red-500/30 text-xs text-red-200 font-mono">
                        Serie 3: <strong className="text-red-400">Cedimento</strong>
                      </span>
                      <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 font-mono">
                        Serie 4: <strong className="text-white">Completata</strong>
                      </span>
                    </div>
                  </div>

                  {/* 6. TAPILURAN */}
                  <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-4 sm:p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Footprints className="w-4 h-4 text-teal-400" />
                        <h3 className="text-sm sm:text-base font-black text-white">Tapiluran (Tapis Roulant)</h3>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-lg bg-teal-600/20 text-teal-300 border border-teal-500/30 font-bold text-xs">
                        Cardio & Pendenza
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                      <div className="bg-zinc-900/80 p-2.5 rounded-xl border border-zinc-800">
                        <span className="text-[10px] uppercase text-zinc-400 block font-bold">Durata</span>
                        <span className="text-sm font-bold text-white font-mono">10 min</span>
                      </div>
                      <div className="bg-zinc-900/80 p-2.5 rounded-xl border border-zinc-800">
                        <span className="text-[10px] uppercase text-zinc-400 block font-bold">Pendenza</span>
                        <span className="text-sm font-bold text-teal-400 font-mono">Livello 9</span>
                      </div>
                      <div className="bg-zinc-900/80 p-2.5 rounded-xl border border-zinc-800">
                        <span className="text-[10px] uppercase text-zinc-400 block font-bold">Velocità</span>
                        <span className="text-sm font-bold text-teal-400 font-mono">7.0 km/h</span>
                      </div>
                      <div className="bg-zinc-900/80 p-2.5 rounded-xl border border-zinc-800">
                        <span className="text-[10px] uppercase text-zinc-400 block font-bold">Modalità</span>
                        <span className="text-xs font-bold text-zinc-200">Camminata tenendosi</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : isNov04Note ? (
              /* DEDICATED STRUCTURED VIEW FOR 04/11 */
              <div className="space-y-4 animate-fade-in">
                <div className="rounded-2xl bg-zinc-900/90 border border-zinc-800 p-5 space-y-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Aggiornamento 04/11</span>
                  </div>
                  <p className="text-sm font-semibold text-white">
                    Parametri e carichi aggiornati per Lunedì: Tapis Roulant, Cyclette, Alzate & French Press.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-4 space-y-2">
                    <h4 className="text-sm font-black text-white flex items-center gap-2">
                      <Footprints className="w-4 h-4 text-emerald-400" />
                      <span>Tapis Roulant (Tapiluran)</span>
                    </h4>
                    <p className="text-xs text-zinc-300">
                      10 min • Pendenza 4 • Velocità 8.5 (fine resistenza a 7:30 per ora, poi leggero rallentamento e ripartenza fino a 10:30).
                    </p>
                  </div>

                  <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-4 space-y-2">
                    <h4 className="text-sm font-black text-white flex items-center gap-2">
                      <Activity className="w-4 h-4 text-teal-400" />
                      <span>Defaticamento Cyclette</span>
                    </h4>
                    <p className="text-xs text-zinc-300">
                      10:30 min a Livello 3 e negli ultimi minuti salita a Livello 4.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-4 space-y-2">
                    <h4 className="text-sm font-black text-white flex items-center gap-2">
                      <Dumbbell className="w-4 h-4 text-red-400" />
                      <span>Alzate Laterali + Alzate Frontali</span>
                    </h4>
                    <p className="text-xs text-zinc-300">
                      Inizio mese 5 kg (senza parentesi), nell'attuale 5 kg (un po’ pesanti).
                    </p>
                  </div>

                  <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-4 space-y-2">
                    <h4 className="text-sm font-black text-white flex items-center gap-2">
                      <Dumbbell className="w-4 h-4 text-purple-400" />
                      <span>French Press</span>
                    </h4>
                    <p className="text-xs text-zinc-300">
                      5 kg (leggermente pesanti).
                    </p>
                  </div>
                </div>
              </div>
            ) : isNote2610 ? (
              /* DEDICATED STRUCTURED VIEW FOR 26/10 */
              <div className="space-y-4 animate-fade-in">
                <div className="rounded-2xl bg-zinc-900/90 border border-zinc-800 p-5 space-y-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Aggiornamento Eseguito 26/10</span>
                  </div>
                  <p className="text-sm font-semibold text-white">
                    Fatto! Sostituito il cavo singolo con le dips su panca.
                  </p>
                </div>

                <div className="space-y-3.5">
                  <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-black text-white">Shoulder Press</h3>
                      <span className="px-2 py-0.5 rounded bg-red-600/20 text-red-300 text-xs font-bold">14 kg</span>
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs font-mono text-zinc-300">
                      <span className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800">10 rip.</span>
                      <span className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800">6/7 rip.</span>
                      <span className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800">5 rip.</span>
                      <span className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800">7 rip.</span>
                      <span className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800">5 rip.</span>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-black text-white">PEC Fly</h3>
                      <span className="px-2 py-0.5 rounded bg-emerald-600/20 text-emerald-300 text-xs font-bold">18 kg</span>
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs font-mono text-zinc-300">
                      <span className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800">12 rip.</span>
                      <span className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800">12 rip.</span>
                      <span className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800">12 rip.</span>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-black text-white">Push Down Sbarra Dritta</h3>
                      <span className="px-2 py-0.5 rounded bg-blue-600/20 text-blue-300 text-xs font-bold">18 - 23 kg</span>
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs font-mono text-zinc-300">
                      <span className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800">18 kg — 12 rip.</span>
                      <span className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800">23 kg — 10 rip.</span>
                      <span className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800">23 kg — 5 rip.</span>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-black text-white">French Press</h3>
                      <span className="px-2 py-0.5 rounded bg-purple-600/20 text-purple-300 text-xs font-bold">2.5 - 6 kg</span>
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs font-mono text-zinc-300">
                      <span className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800">2.5 kg — 12 rip.</span>
                      <span className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800">5 kg — 6 rip.</span>
                      <span className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800">5 kg — 5 rip.</span>
                      <span className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800">6 kg — 5 rip.</span>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-black text-white">Dips su Panca</h3>
                      <span className="px-2 py-0.5 rounded bg-amber-600/20 text-amber-300 text-xs font-bold">Corpo Libero</span>
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs font-mono text-zinc-300">
                      <span className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800">3 serie da 12 rip.</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* GENERIC STRUCTURED VIEW */
              <div className="rounded-3xl bg-zinc-950 border border-zinc-800 p-5 sm:p-7 space-y-4">
                <div className="space-y-3 text-sm leading-relaxed text-zinc-200">
                  {selectedNote.content.split('\n\n').map((block, bIdx) => (
                    <div key={bIdx} className="bg-zinc-900/60 p-4 rounded-2xl border border-zinc-800/80 space-y-1.5">
                      {block.split('\n').map((line, lIdx) => (
                        <p key={lIdx} className="text-zinc-200 text-xs sm:text-sm">
                          {line}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )
          ) : (
            /* RAW FULL TEXT VIEW */
            <div className="rounded-3xl bg-zinc-950 border border-zinc-800 p-5 sm:p-8 shadow-xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  Testo Integrale Originale
                </span>
                <button
                  onClick={() => handleCopyNoteContent(selectedNote.content)}
                  className="text-xs text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copia tutto</span>
                </button>
              </div>

              <div className="bg-zinc-900/80 rounded-2xl p-4 sm:p-6 border border-zinc-800/90 font-mono text-xs sm:text-sm text-zinc-200 whitespace-pre-wrap leading-relaxed select-text">
                {selectedNote.content}
              </div>
            </div>
          )}

          {/* Footer Back navigation */}
          <div className="pt-4 border-t border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-zinc-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Nota salvata sul tuo dispositivo</span>
            </span>

            <button
              onClick={() => setSelectedNote(null)}
              className="text-emerald-400 hover:text-emerald-300 font-bold self-start sm:self-auto cursor-pointer"
            >
              ← Torna all'elenco delle note
            </button>
          </div>
        </main>
      </div>
    );
  }

  // 2. MAIN HUB VIEW WITH TWO DEDICATED SECTIONS
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col selection:bg-red-600 selection:text-white">
      {/* Top Navigation Header */}
      <header className="sticky top-0 z-30 bg-zinc-950/95 border-b border-zinc-800 backdrop-blur-md px-4 sm:px-6 pb-3.5 safe-top-header">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToWorkout}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white text-xs font-semibold transition active:scale-95 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-red-500" />
              <span>← Torna alla Scheda</span>
            </button>
            <div className="hidden sm:block w-px h-5 bg-zinc-800" />
            <span className="text-xs font-bold text-zinc-400 hidden sm:inline">
              Hub Note & Aggiornamenti
            </span>
          </div>

          <button
            onClick={() => {
              setNewCategory(activeSection === 'scientific' ? 'scientific' : 'workout_update');
              setIsCreating(!isCreating);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition active:scale-95 cursor-pointer shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Nuova Nota</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* TWO PRIMARY SECTION BUTTONS / TABS (Side by side on all screen sizes) */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
          {/* Tab 1: Aggiornamenti Allenamenti */}
          <button
            type="button"
            onClick={() => setActiveSection('workout_updates')}
            className={`p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl border transition-all duration-200 text-left cursor-pointer flex flex-col justify-between gap-2.5 sm:gap-3 h-full ${
              activeSection === 'workout_updates'
                ? 'bg-gradient-to-br from-emerald-950/60 via-zinc-950 to-zinc-900 border-emerald-500 shadow-xl shadow-emerald-950/40 ring-1 ring-emerald-500/50'
                : 'bg-zinc-950/70 border-zinc-800 hover:border-zinc-700 opacity-80 hover:opacity-100'
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <span className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-black uppercase tracking-wider shrink-0 ${
                activeSection === 'workout_updates'
                  ? 'bg-emerald-500 text-black'
                  : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
              }`}>
                {workoutNotes.length} {workoutNotes.length === 1 ? 'Nota' : 'Note'}
              </span>
            </div>

            <div className="mt-1">
              <h2 className="text-xs sm:text-base font-black text-white flex items-center gap-1.5 leading-snug">
                <span>Aggiornamenti</span>
                {activeSection === 'workout_updates' && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                )}
              </h2>
              <span className="text-[10px] sm:text-xs font-bold text-emerald-400/90 block -mt-0.5 sm:mt-0">
                Allenamenti
              </span>
              <p className="text-[10px] sm:text-xs text-zinc-400 mt-1 line-clamp-2 leading-tight sm:leading-relaxed">
                Carichi sul campo, serie, cedimento e cardio per ogni giorno.
              </p>
            </div>
          </button>

          {/* Tab 2: Note Scientifiche */}
          <button
            type="button"
            onClick={() => setActiveSection('scientific')}
            className={`p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl border transition-all duration-200 text-left cursor-pointer flex flex-col justify-between gap-2.5 sm:gap-3 h-full ${
              activeSection === 'scientific'
                ? 'bg-gradient-to-br from-purple-950/60 via-zinc-950 to-zinc-900 border-purple-500 shadow-xl shadow-purple-950/40 ring-1 ring-purple-500/50'
                : 'bg-zinc-950/70 border-zinc-800 hover:border-zinc-700 opacity-80 hover:opacity-100'
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-purple-500/20 border border-purple-500/40 text-purple-400 flex items-center justify-center shrink-0">
                <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <span className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-black uppercase tracking-wider shrink-0 ${
                activeSection === 'scientific'
                  ? 'bg-purple-500 text-white'
                  : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
              }`}>
                {scientificNotes.length} {scientificNotes.length === 1 ? 'Nota' : 'Note'}
              </span>
            </div>

            <div className="mt-1">
              <h2 className="text-xs sm:text-base font-black text-white flex items-center gap-1.5 leading-snug">
                <span>Note Scientifiche</span>
                {activeSection === 'scientific' && (
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse shrink-0" />
                )}
              </h2>
              <span className="text-[10px] sm:text-xs font-bold text-purple-400/90 block -mt-0.5 sm:mt-0">
                & Guide
              </span>
              <p className="text-[10px] sm:text-xs text-zinc-400 mt-1 line-clamp-2 leading-tight sm:leading-relaxed">
                Ipertrofia, stimolo delle fibre muscolari, cedimento e recupero.
              </p>
            </div>
          </button>
        </div>

        {/* SECTION 1: AGGIORNAMENTI ALLENAMENTI WITH MONTH & DAY FILTERS */}
        {activeSection === 'workout_updates' && (
          <div className="space-y-6 animate-fade-in">
            {/* Filter Header Box */}
            <div className="rounded-3xl bg-zinc-950 border border-zinc-800 p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-black uppercase tracking-wider text-white">
                    Filtri Aggiornamenti Allenamenti
                  </span>
                </div>
                <span className="text-xs text-zinc-400">
                  Mostrando {filteredWorkoutNotes.length} di {workoutNotes.length} aggiornamenti
                </span>
              </div>

              {/* 1. Month Filter Selector */}
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-2">
                  1. Seleziona il Mese:
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setMonthFilter('all')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                      monthFilter === 'all'
                        ? 'bg-white text-black shadow-md'
                        : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                    }`}
                  >
                    <span>Tutti i Mesi</span>
                    <span className="px-1.5 py-0.2 rounded-md bg-zinc-800 text-zinc-300 text-[10px]">
                      {workoutNotes.length}
                    </span>
                  </button>

                  {availableMonths.map((mKey) => {
                    const countForMonth = workoutNotes.filter((n) => (n.monthKey || parseMonthKey(n.date)) === mKey).length;
                    return (
                      <button
                        key={mKey}
                        type="button"
                        onClick={() => setMonthFilter(mKey)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                          monthFilter === mKey
                            ? 'bg-amber-400 text-black shadow-md font-black'
                            : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                        }`}
                      >
                        <Calendar className="w-3 h-3 text-amber-500" />
                        <span>{formatMonthLabel(mKey)}</span>
                        <span className={`px-1.5 py-0.2 rounded-md text-[10px] ${
                          monthFilter === mKey ? 'bg-black text-amber-300 font-bold' : 'bg-zinc-800 text-zinc-400'
                        }`}>
                          {countForMonth}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Day Filter Selector */}
              <div className="pt-3 border-t border-zinc-900">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-2">
                  2. Seleziona il Giorno di Allenamento:
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setDayFilter('all')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                      dayFilter === 'all'
                        ? 'bg-zinc-200 text-black'
                        : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                    }`}
                  >
                    <span>Tutti i Giorni</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDayFilter(1)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                      dayFilter === 1
                        ? 'bg-red-600 text-white shadow-md shadow-red-950/40'
                        : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                    }`}
                  >
                    <span>Lunedì (Push)</span>
                    <span className="px-1.5 py-0.2 rounded bg-red-950/80 text-red-300 text-[10px]">
                      {workoutNotes.filter((n) => n.dayId === 1 && (monthFilter === 'all' || (n.monthKey || parseMonthKey(n.date)) === monthFilter)).length}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDayFilter(2)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                      dayFilter === 2
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-950/40'
                        : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                    }`}
                  >
                    <span>Mercoledì (Pull)</span>
                    <span className="px-1.5 py-0.2 rounded bg-blue-950/80 text-blue-300 text-[10px]">
                      {workoutNotes.filter((n) => n.dayId === 2 && (monthFilter === 'all' || (n.monthKey || parseMonthKey(n.date)) === monthFilter)).length}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDayFilter(3)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                      dayFilter === 3
                        ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950/40'
                        : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                    }`}
                  >
                    <span>Venerdì (Legs)</span>
                    <span className="px-1.5 py-0.2 rounded bg-emerald-950/80 text-emerald-300 text-[10px]">
                      {workoutNotes.filter((n) => n.dayId === 3 && (monthFilter === 'all' || (n.monthKey || parseMonthKey(n.date)) === monthFilter)).length}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Creation Drawer */}
            {isCreating && (
              <div className="rounded-3xl bg-zinc-950 border border-emerald-500/40 p-5 sm:p-6 shadow-2xl animate-fade-in space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-400" />
                    <h3 className="text-sm font-bold text-white">Nuova Nota / Aggiornamento</h3>
                  </div>
                  <span className="text-[11px] text-emerald-400 font-mono">
                    Salvataggio permanente
                  </span>
                </div>

                <form onSubmit={handleCreateNote} className="space-y-4">
                  {/* Category Selection */}
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-1">
                      Destinazione Nota
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setNewCategory('workout_update')}
                        className={`p-2.5 rounded-xl text-xs font-bold border text-left flex items-center gap-2 ${
                          newCategory === 'workout_update'
                            ? 'bg-emerald-950/40 border-emerald-500 text-emerald-300'
                            : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                        }`}
                      >
                        <Zap className="w-3.5 h-3.5" />
                        <span>Aggiornamento Allenamento</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setNewCategory('scientific')}
                        className={`p-2.5 rounded-xl text-xs font-bold border text-left flex items-center gap-2 ${
                          newCategory === 'scientific'
                            ? 'bg-purple-950/40 border-purple-500 text-purple-300'
                            : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                        }`}
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Nota Scientifica & Guida</span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-1">
                      Titolo dell'Aggiornamento
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Es. PEC Fly 23 kg, Shoulder Press cedimento e Tapis Roulant"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-emerald-500 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {newCategory === 'workout_update' && (
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-1">
                          Giorno di Allenamento
                        </label>
                        <select
                          value={newDayId || ''}
                          onChange={(e) => setNewDayId(e.target.value ? Number(e.target.value) as DayOfWeekId : undefined)}
                          className="w-full bg-zinc-900 border border-zinc-800 focus:border-emerald-500 rounded-xl px-3 py-2 text-xs text-white focus:outline-none cursor-pointer"
                        >
                          <option value="1">Lunedì (Push & Spalle)</option>
                          <option value="2">Mercoledì (Pull & Dorso)</option>
                          <option value="3">Venerdì (Legs & Gambe)</option>
                          <option value="">Tutte le Giornate</option>
                        </select>
                      </div>
                    )}

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-1">
                        Data (GG/MM/AAAA)
                      </label>
                      <input
                        type="text"
                        value={newDate}
                        onChange={(e) => setNewDate(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-emerald-500 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-1">
                        Etichetta / Badge
                      </label>
                      <input
                        type="text"
                        placeholder="Es. Aggiornamento Lunedì"
                        value={newBadge}
                        onChange={(e) => setNewBadge(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-emerald-500 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-1">
                      Note sui Carichi e Ripetizioni
                    </label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Scrivi qui i dettagli delle serie, chili usati, sensazioni e parametri cardio..."
                      value={newContent}
                      onChange={(e) => setNewContent(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-emerald-500 rounded-xl p-3.5 text-xs sm:text-sm text-white focus:outline-none resize-none leading-relaxed"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsCreating(false)}
                      className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white text-xs font-semibold cursor-pointer"
                    >
                      Annulla
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition shadow-md cursor-pointer"
                    >
                      Salva Aggiornamento
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* List of Filtered Workout Notes */}
            <div className="space-y-4">
              {filteredWorkoutNotes.length === 0 ? (
                <div className="text-center py-12 rounded-3xl bg-zinc-950 border border-zinc-900 p-8 space-y-3">
                  <FileText className="w-8 h-8 text-zinc-600 mx-auto" />
                  <p className="text-sm font-semibold text-zinc-300">
                    Nessun aggiornamento trovato per questo mese o giorno.
                  </p>
                  <p className="text-xs text-zinc-500">
                    Prova a selezionare "Tutti i Mesi" o "Tutti i Giorni" per visualizzare tutti i registri.
                  </p>
                  <div className="flex items-center justify-center gap-2 pt-2">
                    <button
                      onClick={() => {
                        setMonthFilter('all');
                        setDayFilter('all');
                      }}
                      className="px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs text-emerald-400 font-semibold cursor-pointer"
                    >
                      Azzera Filtri
                    </button>
                  </div>
                </div>
              ) : (
                filteredWorkoutNotes.map((note, index) => (
                  <div
                    key={note.id}
                    onClick={() => setSelectedNote(note)}
                    className="group relative rounded-3xl bg-zinc-950 hover:bg-zinc-900/80 border border-zinc-800 hover:border-emerald-500/50 p-5 sm:p-6 shadow-xl transition-all duration-200 cursor-pointer overflow-hidden"
                  >
                    {/* Header info bar inside card */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="w-6 h-6 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[10px] font-black text-zinc-300">
                          #{index + 1}
                        </span>

                        <span className="px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>{note.date}</span>
                        </span>

                        <span className="text-xs font-medium text-zinc-400 flex items-center gap-1">
                          <Clock className="w-3 h-3 text-zinc-500" />
                          <span>{note.time}</span>
                        </span>

                        {note.dayName && (
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold text-red-400 bg-red-950/20 border border-red-500/20">
                            {note.dayName}
                          </span>
                        )}

                        {note.monthKey && (
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold text-amber-300 bg-amber-950/20 border border-amber-500/20">
                            {formatMonthLabel(note.monthKey)}
                          </span>
                        )}

                        {note.badge && (
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-zinc-800 text-zinc-300">
                            {note.badge}
                          </span>
                        )}
                      </div>

                      {/* Quick Edit and Delete buttons */}
                      <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          onClick={() => openEditModal(note)}
                          className="text-zinc-400 hover:text-amber-300 p-1.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 transition active:scale-95 cursor-pointer"
                          title="Modifica questo aggiornamento"
                        >
                          <Edit3 className="w-3.5 h-3.5 text-amber-400" />
                        </button>

                        <button
                          type="button"
                          onClick={() => onDeleteNote(note.id)}
                          className="text-zinc-400 hover:text-red-400 p-1.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-red-500/40 transition active:scale-95 cursor-pointer"
                          title="Elimina aggiornamento"
                        >
                          <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                        </button>
                      </div>
                    </div>

                    <h3 className="text-base sm:text-lg font-black text-white group-hover:text-emerald-300 transition tracking-tight mb-2">
                      {note.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-zinc-400 line-clamp-3 leading-relaxed">
                      {note.content}
                    </p>

                    <div className="mt-4 pt-3 border-t border-zinc-900 flex items-center justify-between text-xs">
                      <span className="text-[11px] text-zinc-400 font-medium">
                        Tocca per aprire la scheda dettagliata dell'allenamento
                      </span>
                      <span className="inline-flex items-center gap-1 text-emerald-400 font-bold group-hover:translate-x-1 transition">
                        <span>Vedi dettagli</span>
                        <ChevronRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* SECTION 2: NOTE SCIENTIFICHE & GUIDE */}
        {activeSection === 'scientific' && (
          <div className="space-y-6 animate-fade-in">
            {/* Scientific Banner */}
            <div className="rounded-3xl bg-gradient-to-br from-purple-950/40 via-zinc-950 to-zinc-900 border border-purple-500/30 p-6 sm:p-7 shadow-2xl space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-purple-500/20 border border-purple-500/40 text-purple-300 flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-purple-500/20 text-purple-300 border border-purple-500/30">
                    Sezione Scientifica & Fisiologia
                  </span>
                  <h2 className="text-lg sm:text-xl font-black text-white tracking-tight">
                    Principi di Ipertrofia, Cedimento & Teoria
                  </h2>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                Qui trovi i resoconti scientifici e le risposte approfondite sul perché e come crescono i tuoi muscoli, la biomeccanica degli esercizi, e la differenza tra lavorare sul volume e sulla forza massimale.
              </p>
            </div>

            {/* Scientific Notes List */}
            <div className="space-y-4">
              {scientificNotes.map((note, index) => (
                <div
                  key={note.id}
                  onClick={() => setSelectedNote(note)}
                  className="group relative rounded-3xl bg-zinc-950 hover:bg-zinc-900/80 border border-zinc-800 hover:border-purple-500/50 p-5 sm:p-6 shadow-xl transition-all duration-200 cursor-pointer overflow-hidden"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider bg-purple-600/20 text-purple-300 border border-purple-500/30 flex items-center gap-1">
                        <BookOpen className="w-3 h-3" />
                        <span>{note.badge || 'Scienza & Tecnica'}</span>
                      </span>

                      <span className="text-xs font-medium text-zinc-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-zinc-500" />
                        <span>{note.date}</span>
                      </span>

                      <span className="text-xs font-medium text-zinc-400 flex items-center gap-1">
                        <Clock className="w-3 h-3 text-zinc-500" />
                        <span>{note.time}</span>
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => openEditModal(note)}
                        className="text-zinc-400 hover:text-amber-300 p-1.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-amber-500/40 transition active:scale-95 cursor-pointer"
                        title="Modifica nota scientifica"
                      >
                        <Edit3 className="w-3.5 h-3.5 text-amber-400" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeleteNote(note.id)}
                        className="text-zinc-400 hover:text-red-400 p-1.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-red-500/40 transition active:scale-95 cursor-pointer"
                        title="Elimina nota scientifica"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                      </button>
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-black text-white group-hover:text-purple-300 transition tracking-tight mb-2">
                    {note.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-zinc-400 line-clamp-3 leading-relaxed">
                    {note.content}
                  </p>

                  <div className="mt-4 pt-3 border-t border-zinc-900 flex items-center justify-between text-xs">
                    <span className="text-[11px] text-zinc-400 font-medium">
                      Tocca per aprire la spiegazione scientifica completa
                    </span>
                    <span className="inline-flex items-center gap-1 text-purple-400 font-bold group-hover:translate-x-1 transition">
                      <span>Leggi resoconto</span>
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Edit Note Full Screen View */}
      {editingNote && (
        <div 
          className="fixed inset-0 z-50 bg-[#09090b] text-zinc-100 flex flex-col overflow-y-auto animate-fade-in selection:bg-emerald-500 selection:text-black"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {/* Top Sticky Header */}
          <header className="sticky top-0 z-30 bg-zinc-950/95 border-b border-zinc-800 backdrop-blur-md px-4 sm:px-6 pb-3.5 safe-top-header shrink-0 shadow-lg">
            <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setEditingNote(null)}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 hover:text-white text-xs font-bold transition active:scale-95 cursor-pointer shadow-sm"
              >
                <ArrowLeft className="w-4 h-4 text-emerald-400 stroke-[2.5]" />
                <span>← Annulla e Torna alle Note</span>
              </button>

              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-400 border border-amber-500/30">
                Modifica Nota
              </span>
            </div>
          </header>

          <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6 pb-24">
            <div className="flex items-start gap-3.5 pb-2 border-b border-zinc-800/80">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center shrink-0 shadow-lg shadow-amber-950/30">
                <Edit3 className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  Modifica Nota o Aggiornamento
                </h1>
                <p className="text-xs text-zinc-400">
                  Modifica titolo, sezione (Aggiornamenti vs Scientifica), giorno, data e testo.
                </p>
              </div>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              {/* Category Selector */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-1">
                  Sezione di Appartenenza
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setEditCategory('workout_update')}
                    className={`p-2.5 rounded-xl text-xs font-bold border text-left flex items-center gap-2 ${
                      editCategory === 'workout_update'
                        ? 'bg-emerald-950/40 border-emerald-500 text-emerald-300'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                    }`}
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>Aggiornamento Allenamento</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setEditCategory('scientific')}
                    className={`p-2.5 rounded-xl text-xs font-bold border text-left flex items-center gap-2 ${
                      editCategory === 'scientific'
                        ? 'bg-purple-950/40 border-purple-500 text-purple-300'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Nota Scientifica & Guida</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-1">
                  Titolo
                </label>
                <input
                  type="text"
                  required
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-500 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {editCategory === 'workout_update' && (
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-1">
                      Giorno di Riferimento
                    </label>
                    <select
                      value={editDayId || ''}
                      onChange={(e) => {
                        const val = e.target.value ? Number(e.target.value) as DayOfWeekId : undefined;
                        setEditDayId(val);
                        const dayNames: Record<number, string> = { 1: 'Lunedì', 2: 'Mercoledì', 3: 'Venerdì' };
                        setEditDayName(val ? dayNames[val] : 'Tutte le Giornate');
                      }}
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-500 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none cursor-pointer"
                    >
                      <option value="1">Lunedì</option>
                      <option value="2">Mercoledì</option>
                      <option value="3">Venerdì</option>
                      <option value="">Tutte le Giornate</option>
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-1">
                    Data Registrata (GG/MM/AAAA)
                  </label>
                  <input
                    type="text"
                    value={editDate}
                    onChange={(e) => setEditDate(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-500 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-1">
                    Etichetta / Badge
                  </label>
                  <input
                    type="text"
                    value={editBadge}
                    onChange={(e) => setEditBadge(e.target.value)}
                    placeholder="Es. Inizio Mese, Cedimento"
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-500 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-1">
                  Testo e Contenuto
                </label>
                <textarea
                  rows={8}
                  required
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-500 rounded-2xl p-4 text-xs sm:text-sm text-white focus:outline-none resize-none leading-relaxed select-text font-sans"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingNote(null)}
                  className="px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 text-xs font-semibold cursor-pointer"
                >
                  Annulla
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold transition shadow-lg flex items-center gap-2 cursor-pointer active:scale-95"
                >
                  <Save className="w-4 h-4 stroke-[2.5]" />
                  <span>Salva Modifiche</span>
                </button>
              </div>
            </form>
          </main>
        </div>
      )}
    </div>
  );
};
