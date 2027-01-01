import { useState } from 'react';
import { Ban, CalendarPlus, CheckCircle2, Lock, UserCheck, Zap } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { AppState, ParkingSpot, Site, User } from '../types/parking';
import { getSpotAvailability } from '../services/parkingLogic';
import {
  formatSwedishDate,
  getTodayDateStr,
  getTomorrowDateStr,
  isPastCancelCutoff,
} from '../utils/dateUtils';
import { BookingConfirmModal } from './BookingConfirmModal';

interface SpotGridProps {
  state: AppState;
  activeSite: Site;
  currentUser: User;
  canBookForOthers: boolean;
  onBookSpot: (spotId: string, date: string, needsEvCharging: boolean, targetUserId?: string) => void;
  onCancelBooking: (bookingId: string) => void;
  onOpenSpecialRequest: () => void;
}

export function SpotGrid({
  state,
  activeSite,
  currentUser,
  canBookForOthers,
  onBookSpot,
  onCancelBooking,
  onOpenSpecialRequest,
}: SpotGridProps) {
  const { locale, t } = useLanguage();
  const today = getTodayDateStr();
  const tomorrow = getTomorrowDateStr();
  const [selectedDay, setSelectedDay] = useState<'tomorrow' | 'today'>('tomorrow');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [bookingSpot, setBookingSpot] = useState<ParkingSpot | null>(null);

  const activeDate = selectedDay === 'tomorrow' ? tomorrow : today;
  const isBookingDay = selectedDay === 'tomorrow';

  const siteSpots = state.spots.filter((s) => s.siteId === activeSite.id);
  const siteBookings = state.bookings.filter((b) => b.siteId === activeSite.id);

  const userBookingForDate = siteBookings.find(
    (b) => b.userId === currentUser.id && b.date === activeDate
  );

  const spotsWithStatus = siteSpots.map((spot) => ({
    spot,
    avail: getSpotAvailability(spot, activeDate, siteBookings, state.users),
  }));

  const availableCount = spotsWithStatus.filter((x) => x.avail.available).length;
  const visibleSpots = onlyAvailable
    ? spotsWithStatus.filter((x) => x.avail.available)
    : spotsWithStatus;

  const isBannerCancelDisabled = userBookingForDate
    ? isPastCancelCutoff(userBookingForDate.date, activeSite.timezone)
    : false;

  return (
    <div className="space-y-4">
      {/* Compact Controls & Legend Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-base font-bold text-slate-900">
              {activeSite.name} · {t.parkingOverview(siteSpots.length)}
            </h2>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {t.greenAvailableCount(availableCount, isBookingDay)}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
            <span>
              {t.bookingRulePrefix} <strong>{t.bookingRuleStrong}</strong> (
              {formatSwedishDate(tomorrow, locale)}).
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="inline-block h-2.5 w-2.5 rounded-xs border border-emerald-400 bg-emerald-100" />
              {t.legendGreen}
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="inline-block h-2.5 w-2.5 rounded-xs border border-slate-300 bg-slate-100" />
              {t.legendGray}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-0.5">
            <button
              type="button"
              onClick={() => setOnlyAvailable(false)}
              className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all ${
                !onlyAvailable
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.filterAll(siteSpots.length)}
            </button>
            <button
              type="button"
              onClick={() => setOnlyAvailable(true)}
              className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all ${
                onlyAvailable
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.filterOnlyAvailable(availableCount)}
            </button>
          </div>

          <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-0.5">
            <button
              type="button"
              onClick={() => setSelectedDay('today')}
              className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all ${
                selectedDay === 'today'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.todayLabel(formatSwedishDate(today, locale))}
            </button>
            <button
              type="button"
              onClick={() => setSelectedDay('tomorrow')}
              className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all ${
                selectedDay === 'tomorrow'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.tomorrowLabel(formatSwedishDate(tomorrow, locale))}
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenSpecialRequest}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-100"
          >
            <CalendarPlus className="h-3.5 w-3.5" />
            {t.makeSpecialRequest}
          </button>
        </div>
      </div>

      {/* Info if user already has a booking on activeDate (Today or Tomorrow) */}
      {userBookingForDate && (
        <div className="flex flex-col gap-2 rounded-xl border border-indigo-200 bg-indigo-50/70 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-indigo-600" />
            <p className="text-xs sm:text-sm text-indigo-950">
              {t.alreadyBookedBanner(
                userBookingForDate.spotId,
                formatSwedishDate(activeDate, locale),
                userBookingForDate.needsEvCharging
              )}
            </p>
          </div>
          <button
            type="button"
            disabled={isBannerCancelDisabled}
            title={isBannerCancelDisabled ? t.cancelCutoffDisabled : undefined}
            onClick={() => onCancelBooking(userBookingForDate.id)}
            className={`self-start rounded-lg border px-2.5 py-1 text-xs font-semibold sm:self-auto ${
              isBannerCancelDisabled
                ? 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400'
                : 'cursor-pointer border-indigo-200 bg-white text-indigo-700 hover:bg-indigo-50'
            }`}
          >
            {isBannerCancelDisabled ? t.cancelCutoffDisabled : t.cancelBtn}
          </button>
        </div>
      )}

      {/* Compact Spot Grid */}
      {visibleSpots.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          {t.noAvailableSpots(isBookingDay)}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7">
          {visibleSpots.map(({ spot, avail }) => {
            const isEv = spot.type === 'ev';
            const isPermanent = spot.type === 'permanent';
            const isMyBooking = avail.booking?.userId === currentUser.id;
            const isMyPermanent = isPermanent && spot.permanentOwnerId === currentUser.id;
            const isClosed = avail.reason === 'closed';
            const cancelDisabled =
              isMyBooking && avail.booking
                ? isPastCancelCutoff(avail.booking.date, activeSite.timezone)
                : false;

            return (
              <div
                key={spot.id}
                className={`flex flex-col justify-between rounded-xl border p-3 transition-all ${
                  isClosed
                    ? 'border-rose-200 bg-rose-50/40 opacity-75'
                    : avail.available
                    ? 'border-emerald-400 bg-emerald-50/85 shadow-xs hover:border-emerald-500 hover:bg-emerald-50'
                    : isMyBooking || isMyPermanent
                    ? 'border-indigo-300 bg-indigo-50/60'
                    : 'border-slate-200 bg-slate-100/75'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="flex items-center gap-1 text-sm font-bold text-slate-900">
                      {spot.id}
                      {isEv && (
                        <span
                          title={t.evSpotTitle}
                          className="inline-flex items-center rounded bg-amber-100 px-1 py-0.5 text-[10px] font-bold text-amber-800"
                        >
                          <Zap className="h-2.5 w-2.5" />
                          {t.evShort}
                        </span>
                      )}
                    </span>

                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        isClosed
                          ? 'bg-rose-100 text-rose-800'
                          : avail.available
                          ? 'bg-emerald-600 text-white'
                          : isMyBooking
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {isClosed
                        ? t.badgeClosed
                        : avail.available
                        ? t.badgeFree
                        : avail.reason === 'permanent_held'
                        ? t.badgeFixed
                        : isMyBooking
                        ? t.badgeYours
                        : t.badgeBooked}
                    </span>
                  </div>

                  <p className="mt-1 truncate text-[11px] text-slate-600">
                    {isEv
                      ? t.evSpotSubtitle
                      : isPermanent
                      ? avail.permanentOwner?.name ?? t.permanentFallback
                      : activeSite.name}
                  </p>

                  <div className="mt-2 min-h-[28px] text-[11px] leading-tight">
                    {isClosed ? (
                      <span className="flex items-center gap-1 text-rose-700">
                        <Ban className="h-3 w-3 shrink-0" />
                        <span>{t.closedFromLabel(avail.closedFromDate ?? '')}</span>
                      </span>
                    ) : avail.available ? (
                      <span className="font-medium text-emerald-800">
                        {avail.reason === 'released_permanent'
                          ? t.releasedByOwner(avail.permanentOwner?.name ?? '')
                          : t.greenBookable}
                      </span>
                    ) : avail.reason === 'permanent_held' ? (
                      <span className="flex items-center gap-1 text-slate-500">
                        <Lock className="h-3 w-3 shrink-0" />
                        <span className="truncate">{avail.bookedBy}</span>
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 font-medium text-slate-800">
                        <UserCheck className="h-3 w-3 shrink-0 text-indigo-600" />
                        <span className="truncate">{avail.bookedBy}</span>
                        {avail.booking?.needsEvCharging && (
                          <Zap className="h-3 w-3 shrink-0 text-emerald-600" />
                        )}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-2.5 border-t border-black/5 pt-2">
                  {isMyBooking && avail.booking ? (
                    <button
                      type="button"
                      disabled={cancelDisabled}
                      title={cancelDisabled ? t.cancelCutoffDisabled : undefined}
                      onClick={() => onCancelBooking(avail.booking!.id)}
                      className={`w-full rounded-lg border px-2 py-1.5 text-xs font-semibold ${
                        cancelDisabled
                          ? 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400'
                          : 'cursor-pointer border-rose-200 bg-white text-rose-700 hover:bg-rose-50'
                      }`}
                    >
                      {t.cancelBtn}
                    </button>
                  ) : isBookingDay ? (
                    avail.available ? (
                      <button
                        type="button"
                        disabled={!canBookForOthers && Boolean(userBookingForDate)}
                        onClick={() => setBookingSpot(spot)}
                        className={`w-full rounded-lg px-2 py-1.5 text-xs font-semibold transition-all ${
                          !canBookForOthers && userBookingForDate
                            ? 'cursor-not-allowed bg-emerald-200/60 text-emerald-800/60'
                            : 'cursor-pointer bg-emerald-600 text-white shadow-xs hover:bg-emerald-700'
                        }`}
                      >
                        {!canBookForOthers && userBookingForDate ? t.alreadyBookedBtn : t.bookBtn}
                      </button>
                    ) : (
                      <div className="py-1 text-center text-[11px] font-medium text-slate-400">
                        {t.notAvailable}
                      </div>
                    )
                  ) : (
                    <div className="py-1 text-center text-[11px] font-medium text-slate-400">
                      {t.viewOnlyToday}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <BookingConfirmModal
        spot={bookingSpot}
        date={tomorrow}
        currentUser={currentUser}
        allUsers={state.users}
        onClose={() => setBookingSpot(null)}
        onConfirm={(spotId, needsEvCharging, targetUserId) =>
          onBookSpot(spotId, tomorrow, needsEvCharging, targetUserId)
        }
      />
    </div>
  );
}
