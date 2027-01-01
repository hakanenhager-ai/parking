import { CalendarCheck2, CheckCircle2, Clock, Lock, Unlock } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { Booking, ParkingSpot } from '../types/parking';
import { isPermanentSpotReleasedOnDate } from '../services/parkingLogic';
import { getWeekDays, type WeekDayInfo } from '../utils/dateUtils';

interface WeeklyConfirmationBannerProps {
  spot: ParkingSpot;
  bookings: Booking[];
  simulatedWeekOffset: number;
  onConfirmWeek: (spotId: string, dates: string[]) => void;
  onReleaseWeek: (spotId: string, dates: string[], isNextWeek: boolean) => void;
  onRetainCurrentWeek: (spotId: string, dates: string[]) => void;
  onToggleDay: (spotId: string, date: string, currentlyReleased: boolean) => void;
}

export function WeeklyConfirmationBanner({
  spot,
  bookings,
  simulatedWeekOffset,
  onConfirmWeek,
  onReleaseWeek,
  onRetainCurrentWeek,
  onToggleDay,
}: WeeklyConfirmationBannerProps) {
  const { locale, t } = useLanguage();
  const currentWeek = getWeekDays(simulatedWeekOffset, locale);
  const nextWeek = getWeekDays(simulatedWeekOffset + 1, locale);

  const isNextConfirmed = spot.weeklyStatus === 'confirmed';
  const isNextReleased = spot.weeklyStatus === 'released';

  const renderDayButton = (day: WeekDayInfo, isNextWeek: boolean) => {
    const existingBooking = bookings.find(
      (b) => b.spotId === spot.id && b.date === day.dateStr
    );

    const override = spot.dailyOverrides?.[day.dateStr];
    const isReleased =
      override === 'released'
        ? true
        : override === 'retained'
        ? false
        : isNextWeek
        ? isNextReleased
        : isPermanentSpotReleasedOnDate(spot, day.dateStr);

    const isBookedByOther = Boolean(existingBooking);

    return (
      <button
        key={day.dateStr}
        type="button"
        disabled={day.isPast || isBookedByOther}
        onClick={() => onToggleDay(spot.id, day.dateStr, isReleased)}
        title={
          isBookedByOther
            ? t.dayBookedByTitle(existingBooking?.userName ?? '')
            : day.isPast
            ? t.dayPastTitle
            : isReleased
            ? t.dayReleasedTitle
            : t.dayRetainedTitle
        }
        className={`flex flex-col items-center rounded-xl border px-2 py-1.5 text-center transition-all ${
          day.isPast
            ? 'cursor-not-allowed border-slate-200 bg-slate-100/70 opacity-55'
            : isBookedByOther
            ? 'cursor-not-allowed border-slate-300 bg-slate-100 text-slate-600'
            : isReleased
            ? 'cursor-pointer border-emerald-400 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
            : 'cursor-pointer border-indigo-300 bg-indigo-50/80 text-indigo-950 hover:bg-indigo-100'
        }`}
      >
        <span className="text-[11px] font-bold">
          {day.dayShort} {day.dateLabel}
          {day.isToday ? ` · ${t.dayTodayTag}` : ''}
        </span>
        <span className="mt-0.5 flex items-center gap-1 text-[10px] font-semibold">
          {isBookedByOther ? (
            <span className="truncate max-w-[78px]">{existingBooking?.userName}</span>
          ) : isReleased ? (
            <>
              <Unlock className="h-2.5 w-2.5 text-emerald-600" />
              {t.dayReleased}
            </>
          ) : (
            <>
              <Lock className="h-2.5 w-2.5 text-indigo-600" />
              {t.dayMySpot}
            </>
          )}
        </span>
      </button>
    );
  };

  const currentDates = currentWeek.days.filter((d) => !d.isPast).map((d) => d.dateStr);
  const nextDates = nextWeek.days.map((d) => d.dateStr);

  return (
    <section className="rounded-2xl border border-indigo-200 bg-white p-4 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <CalendarCheck2 className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              {t.managePermanentSpot(spot.id)}
            </h2>
            <p className="text-xs text-slate-500">{t.managePermanentHint}</p>
          </div>
        </div>
      </div>

      <div className="mt-3.5 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Innevarande vecka */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold tracking-wide text-slate-700 uppercase">
              {t.currentWeek(currentWeek.weekNumber)}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onRetainCurrentWeek(spot.id, currentDates)}
                className="cursor-pointer rounded-lg bg-indigo-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-indigo-700"
              >
                {t.bookFullWeek}
              </button>
              <button
                type="button"
                onClick={() => onReleaseWeek(spot.id, currentDates, false)}
                className="cursor-pointer rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100"
              >
                {t.releaseFullWeek}
              </button>
            </div>
          </div>

          <div className="mt-2.5 grid grid-cols-5 gap-1.5">
            {currentWeek.days.map((d) => renderDayButton(d, false))}
          </div>
        </div>

        {/* Nästkommande vecka */}
        <div
          className={`rounded-xl border p-3.5 ${
            isNextConfirmed
              ? 'border-emerald-200 bg-emerald-50/40'
              : isNextReleased
              ? 'border-slate-200 bg-slate-50/70'
              : 'border-amber-300 bg-amber-50/60'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold tracking-wide text-slate-800 uppercase">
                {t.nextWeek(nextWeek.weekNumber)}
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                  isNextConfirmed
                    ? 'bg-emerald-100 text-emerald-800'
                    : isNextReleased
                    ? 'bg-slate-200 text-slate-700'
                    : 'bg-amber-200/80 text-amber-900'
                }`}
              >
                {isNextConfirmed ? (
                  <>
                    <CheckCircle2 className="h-3 w-3" />
                    {t.statusConfirmed}
                  </>
                ) : isNextReleased ? (
                  t.statusReleased
                ) : (
                  <>
                    <Clock className="h-3 w-3" />
                    {t.statusPending}
                  </>
                )}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onConfirmWeek(spot.id, nextDates)}
                className="cursor-pointer rounded-lg bg-indigo-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-indigo-700"
              >
                {t.confirmFullWeek}
              </button>
              <button
                type="button"
                onClick={() => onReleaseWeek(spot.id, nextDates, true)}
                className="cursor-pointer rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100"
              >
                {t.releaseFullWeek}
              </button>
            </div>
          </div>

          <div className="mt-2.5 grid grid-cols-5 gap-1.5">
            {nextWeek.days.map((d) => renderDayButton(d, true))}
          </div>
        </div>
      </div>
    </section>
  );
}
