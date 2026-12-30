import React from 'react';
import { Dumbbell, Timer, RotateCcw, Database, Pencil, Calendar, ChevronRight } from 'lucide-react';
import { PWAInstallButton } from './PWAInstallButton';
import { InlineEditable } from './InlineEditable';
import { formatItalianDateLong, formatItalianDateShort, getDaysRemaining } from '../utils/subscriptionDates';

interface HeaderProps {
  completedCount: number;
  totalCount: number;
  onToggleTimer: () => void;
  isTimerOpen: boolean;
  onResetSession: () => void;
  onOpenBackup?: () => void;
  onToggleInlineEdit?: () => void;
  isInlineEditing?: boolean;
  restSeconds?: number;
  appTitle?: string;
  appBadge?: string;
  appSubtitle?: string;
  onUpdateAppTitle?: (val: string) => void;
  onUpdateAppSubtitle?: (val: string) => void;
  subscriptionExpiryDate?: string;
  onOpenSubscription?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  completedCount,
  totalCount,
  onToggleTimer,
  isTimerOpen,
  onResetSession,
  onOpenBackup,
  onToggleInlineEdit,
  isInlineEditing = false,
  restSeconds = 90,
  appTitle = 'Iron Routine',
  appBadge = 'PRO',
  onUpdateAppTitle,
  subscriptionExpiryDate = '2026-12-28',
  onOpenSubscription,
}) => {
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const daysRemaining = getDaysRemaining(subscriptionExpiryDate);
  const isExpired = daysRemaining < 0;
  const isSoon = daysRemaining >= 0 && daysRemaining <= 7;

  return (
    <header className="sticky top-0 z-30 bg-zinc-950/95 border-b border-zinc-800/80 backdrop-blur-md safe-top-header-compact">
      <div className="max-w-4xl mx-auto px-4 pb-3">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          {/* Logo, Brand & Clickable Subscription Expiration Date */}
          <div className="flex items-center justify-between gap-2.5 min-w-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-red-600 via-rose-700 to-black border border-red-500/40 flex items-center justify-center shadow-lg shadow-red-950/40 shrink-0">
                <Dumbbell className="w-5 h-5 text-white" />
                <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-ping" />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <InlineEditable
                    isEditing={isInlineEditing}
                    value={appTitle}
                    onChange={(val) => onUpdateAppTitle && onUpdateAppTitle(val)}
                    as="h1"
                    className="text-sm sm:text-base font-black tracking-wider text-white uppercase whitespace-nowrap"
                  />
                  <span className="text-[10px] font-black text-red-500 bg-red-500/10 px-1.5 py-0.2 rounded border border-red-500/30 shrink-0">
                    {appBadge}
                  </span>
                </div>

                {/* Clickable Gym Membership Expiration Date */}
                <button
                  type="button"
                  onClick={onOpenSubscription}
                  className={`mt-1 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg text-[11px] font-bold transition active:scale-95 cursor-pointer border whitespace-nowrap ${
                    isExpired
                      ? 'bg-red-950/60 border-red-500/50 text-red-300 hover:bg-red-950'
                      : isSoon
                      ? 'bg-amber-950/50 border-amber-500/40 text-amber-300 hover:bg-amber-950/80'
                      : 'bg-zinc-900/90 border-zinc-800 hover:border-emerald-500/40 text-zinc-200 hover:text-emerald-300'
                  }`}
                  title="Tocca per rinnovare o modificare la scadenza dell'abbonamento"
                >
                  <Calendar
                    className={`w-3 h-3 shrink-0 ${
                      isExpired
                        ? 'text-red-400'
                        : isSoon
                        ? 'text-amber-400'
                        : 'text-emerald-400'
                    }`}
                  />
                  <span className="sm:hidden">
                    {isExpired
                      ? `Scaduto ${formatItalianDateLong(subscriptionExpiryDate)}`
                      : daysRemaining === 0
                      ? `Scade Oggi (${formatItalianDateShort(subscriptionExpiryDate)})`
                      : `Scad. ${formatItalianDateLong(subscriptionExpiryDate)}`}
                  </span>
                  <span className="hidden sm:inline">
                    {isExpired
                      ? `Scaduto ${formatItalianDateShort(subscriptionExpiryDate)}`
                      : daysRemaining === 0
                      ? `Scade Oggi (${formatItalianDateShort(subscriptionExpiryDate)})`
                      : `Scad. ${formatItalianDateShort(subscriptionExpiryDate)}`}
                  </span>
                  <ChevronRight className="w-3 h-3 opacity-60 shrink-0" />
                </button>
              </div>
            </div>
          </div>

          {/* Action Tools (cleanly separated row on mobile, inline on sm+) */}
          <div className="flex items-center justify-between sm:justify-end gap-1.5 sm:gap-2 pt-2 border-t border-zinc-900/80 sm:border-t-0 sm:pt-0 shrink-0">
            {/* Backup & Sync Button */}
            {onOpenBackup && (
              <button
                onClick={onOpenBackup}
                className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white text-[11px] sm:text-xs font-semibold transition active:scale-95 cursor-pointer shadow-sm whitespace-nowrap"
                title="Backup e Sincronizzazione Dati (Scarica o Carica)"
              >
                <Database className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span className="sm:hidden">Backup</span>
                <span className="hidden sm:inline">Backup Dati</span>
              </button>
            )}

            {/* Rest Timer Button with time display */}
            <button
              onClick={onToggleTimer}
              className={`inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border text-[11px] sm:text-xs font-semibold transition active:scale-95 cursor-pointer whitespace-nowrap ${
                isTimerOpen
                  ? 'bg-red-600/20 border-red-500/50 text-red-400 shadow-sm'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800'
              }`}
              title="Apri Cronometro di Recupero (tempo personalizzabile)"
            >
              <Timer className="w-3.5 h-3.5 text-red-500 shrink-0" />
              <span className="hidden sm:inline">Recupero</span>
              <span className="font-mono text-[11px] text-zinc-300 sm:text-[10px] sm:text-zinc-400">{restSeconds}s</span>
            </button>

            {/* Pencil Button to Toggle Inline Edit Mode */}
            {onToggleInlineEdit && (
              <button
                onClick={onToggleInlineEdit}
                className={`inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border text-[11px] sm:text-xs font-semibold transition active:scale-95 cursor-pointer shadow-sm whitespace-nowrap ${
                  isInlineEditing
                    ? 'bg-amber-500 text-black border-amber-400 shadow-amber-500/30 font-bold'
                    : 'bg-zinc-900 border-zinc-800 text-amber-400 hover:text-amber-300 hover:bg-zinc-800'
                }`}
                title={isInlineEditing ? 'Modalità Modifica Attiva' : 'Tocca per modificare qualsiasi parola della scheda'}
              >
                <Pencil className="w-3.5 h-3.5 shrink-0" />
                <span className="sm:hidden">
                  {isInlineEditing ? 'OK' : 'Testi'}
                </span>
                <span className="hidden sm:inline">
                  {isInlineEditing ? 'Modifica ON' : 'Modifica Testi'}
                </span>
              </button>
            )}

            {/* PWA Install Button */}
            <PWAInstallButton />
          </div>
        </div>

        {/* Workout Progress Bar */}
        <div className="mt-2.5 pt-2 border-t border-zinc-900 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-1">
            <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden border border-zinc-800/80">
              <div
                className="h-full bg-gradient-to-r from-red-600 to-emerald-500 transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="font-mono text-xs font-bold text-zinc-300 whitespace-nowrap">
              {progressPercent}%
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0 text-xs text-zinc-400">
            <span className="hidden sm:inline">
              Completati: <strong className="text-white">{completedCount}/{totalCount}</strong>
            </span>
            {completedCount > 0 && (
              <button
                onClick={onResetSession}
                className="inline-flex items-center gap-1 text-[11px] text-zinc-400 hover:text-red-400 transition cursor-pointer"
                title="Azzera spunte di questa giornata"
              >
                <RotateCcw className="w-3 h-3" />
                <span className="hidden sm:inline">Azzera</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
