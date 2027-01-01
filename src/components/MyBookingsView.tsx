import { Calendar, CalendarPlus, CheckCircle2, Clock, Trash2, XCircle, Zap } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { AppState, Site, User } from '../types/parking';
import { formatSwedishDateLong, getTodayDateStr, isPastCancelCutoff } from '../utils/dateUtils';

interface MyBookingsViewProps {
  state: AppState;
  activeSite: Site;
  currentUser: User;
  onCancelBooking: (bookingId: string) => void;
  onOpenSpecialRequest: () => void;
}

export function MyBookingsView({
  state,
  activeSite,
  currentUser,
  onCancelBooking,
  onOpenSpecialRequest,
}: MyBookingsViewProps) {
  const { locale, t } = useLanguage();
  const today = getTodayDateStr();

  const myBookings = state.bookings
    .filter((b) => b.userId === currentUser.id)
    .sort((a, b) => b.date.localeCompare(a.date));

  const upcomingBookings = myBookings.filter((b) => b.date >= today);
  const pastBookings = myBookings.filter((b) => b.date < today);

  const myRequests = state.specialRequests
    .filter((r) => r.userId === currentUser.id)
    .sort((a, b) => b.date.localeCompare(a.date));

  const myPermanentSpot = state.spots.find(
    (s) =>
      s.siteId === activeSite.id &&
      s.type === 'permanent' &&
      s.permanentOwnerId === currentUser.id
  );

  return (
    <div className="space-y-8">
      {myPermanentSpot && (
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-indigo-950">
                {t.yourPermanentSpot(myPermanentSpot.id)} ({activeSite.name})
              </h2>
              <p className="mt-0.5 text-sm text-indigo-800">
                {t.nextWeekStatusLabel}{' '}
                <strong>
                  {myPermanentSpot.weeklyStatus === 'confirmed'
                    ? t.statusConfirmed
                    : myPermanentSpot.weeklyStatus === 'released'
                    ? t.statusReleased
                    : t.statusPending}
                </strong>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Upcoming bookings */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">{t.upcomingBookingsTitle}</h2>
            <p className="text-sm text-slate-500">
              {t.loggedInAs} <strong>{currentUser.name}</strong>
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenSpecialRequest}
            className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-indigo-700"
          >
            <CalendarPlus className="h-4 w-4" />
            {t.makeSpecialRequest}
          </button>
        </div>

        {upcomingBookings.length === 0 ? (
          <div className="py-8 text-center text-sm text-slate-500">
            {t.noUpcomingBookings}
          </div>
        ) : (
          <div className="mt-4 divide-y divide-slate-100">
            {upcomingBookings.map((booking) => {
              const bookingSite =
                state.sites.find((s) => s.id === booking.siteId) ?? activeSite;
              const cancelDisabled = isPastCancelCutoff(
                booking.date,
                bookingSite.timezone
              );

              return (
                <div
                  key={booking.id}
                  className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-xs font-bold text-indigo-700">
                      {booking.spotId}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-slate-900">
                          {formatSwedishDateLong(booking.date, locale)}
                        </span>
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                          {bookingSite.name}
                        </span>
                        {booking.date === today && (
                          <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">
                            {t.todayBadge}
                          </span>
                        )}
                        {booking.needsEvCharging && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                            <Zap className="h-3 w-3" />
                            {t.evChargingBadge}
                          </span>
                        )}
                        {booking.source === 'special_request' && (
                          <span className="rounded-full bg-purple-100 px-2 py-0.5 text-[11px] font-semibold text-purple-800">
                            {t.specialRequestBadge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500">{booking.spotId}</p>
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-1 sm:items-end">
                    <button
                      type="button"
                      disabled={cancelDisabled}
                      title={cancelDisabled ? t.cancelCutoffDisabled : undefined}
                      onClick={() => onCancelBooking(booking.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                        cancelDisabled
                          ? 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400'
                          : 'cursor-pointer border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100'
                      }`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      {t.cancelBtn}
                    </button>
                    {cancelDisabled && (
                      <span className="text-[11px] text-slate-400">
                        {t.cancelCutoffDisabled}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* My Special Requests */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="border-b border-slate-100 pb-4">
          <h2 className="text-lg font-bold text-slate-900">{t.mySpecialRequestsTitle}</h2>
          <p className="text-sm text-slate-500">{t.mySpecialRequestsSubtitle}</p>
        </div>

        {myRequests.length === 0 ? (
          <div className="py-8 text-center text-sm text-slate-500">
            {t.noSpecialRequests}
          </div>
        ) : (
          <div className="mt-4 divide-y divide-slate-100">
            {myRequests.map((req) => {
              const reqSite = state.sites.find((s) => s.id === req.siteId);
              return (
                <div
                  key={req.id}
                  className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Calendar className="h-4 w-4 text-slate-400" />
                      <span className="font-semibold text-slate-900">
                        {formatSwedishDateLong(req.date, locale)}
                      </span>
                      {reqSite && (
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                          {reqSite.name}
                        </span>
                      )}
                      {req.needsEvCharging && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                          <Zap className="h-3 w-3" />
                          {t.wantsEvCharging}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-slate-600">{req.reason}</p>
                  </div>

                  <div className="shrink-0">
                    {req.status === 'pending' && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                        <Clock className="h-3.5 w-3.5" />
                        {t.waitingApproval}
                      </span>
                    )}
                    {req.status === 'approved' && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {t.approvedWithSpot(req.assignedSpotId)}
                      </span>
                    )}
                    {req.status === 'rejected' && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-800">
                        <XCircle className="h-3.5 w-3.5" />
                        {t.srRejected}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Historical bookings */}
      {pastBookings.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <h2 className="text-base font-bold text-slate-900">{t.pastBookingsTitle}</h2>
          <div className="mt-3 divide-y divide-slate-100">
            {pastBookings.map((b) => (
              <div key={b.id} className="flex items-center justify-between py-2.5 text-sm">
                <div className="flex items-center gap-3">
                  <span className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700">
                    {b.spotId}
                  </span>
                  <span className="text-slate-700">{formatSwedishDateLong(b.date, locale)}</span>
                </div>
                {b.needsEvCharging ? (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                    <Zap className="h-3.5 w-3.5" />
                    {t.withEvLabel}
                  </span>
                ) : (
                  <span className="text-xs text-slate-400">{t.standardParkingLabel}</span>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
