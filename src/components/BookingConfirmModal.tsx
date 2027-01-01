import { useEffect, useMemo, useState } from 'react';
import { Calendar, Car, UserCheck, X, Zap } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { ParkingSpot, User } from '../types/parking';
import { formatSwedishDateLong } from '../utils/dateUtils';

interface BookingConfirmModalProps {
  spot: ParkingSpot | null;
  date: string;
  currentUser: User;
  allUsers: User[];
  onClose: () => void;
  onConfirm: (spotId: string, needsEvCharging: boolean, targetUserId: string) => void;
}

export function BookingConfirmModal({
  spot,
  date,
  currentUser,
  allUsers,
  onClose,
  onConfirm,
}: BookingConfirmModalProps) {
  const { locale, t } = useLanguage();
  const [needsEvCharging, setNeedsEvCharging] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(currentUser.id);

  useEffect(() => {
    if (spot) {
      setSelectedUserId(currentUser.id);
      setNeedsEvCharging(false);
    }
  }, [spot, currentUser.id]);

  const sortedOtherUsers = useMemo(
    () =>
      allUsers
        .filter((u) => u.id !== currentUser.id)
        .sort((a, b) => a.name.localeCompare(b.name, locale)),
    [allUsers, currentUser.id, locale]
  );

  if (!spot) return null;

  const isEvSpot = spot.type === 'ev';
  const isAdmin = currentUser.role === 'admin';

  const handleConfirm = () => {
    onConfirm(spot.id, isEvSpot ? needsEvCharging : false, isAdmin ? selectedUserId : currentUser.id);
    setNeedsEvCharging(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                isEvSpot ? 'bg-emerald-100 text-emerald-700' : 'bg-indigo-50 text-indigo-600'
              }`}
            >
              {isEvSpot ? <Zap className="h-5 w-5" /> : <Car className="h-5 w-5" />}
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                {t.bookSpotTitle(spot.id)}
              </h3>
              <p className="text-xs text-slate-500">
                {isEvSpot
                  ? t.evSpotDesc
                  : spot.type === 'permanent'
                  ? t.releasedPermanentDesc
                  : t.standardSpotDesc}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            aria-label={t.abortBtn}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
          <div className="flex items-center gap-2 text-sm text-slate-700">
            <Calendar className="h-4 w-4 text-slate-500" />
            <span>
              {t.dateLabel}{' '}
              <strong className="font-semibold text-slate-900">
                {formatSwedishDateLong(date, locale)}
              </strong>
            </span>
          </div>
        </div>

        {isAdmin && (
          <div className="mt-4">
            <label
              htmlFor="book-for-user"
              className="flex items-center gap-1.5 text-sm font-medium text-slate-700"
            >
              <UserCheck className="h-4 w-4 text-indigo-600" />
              {t.bookForLabel}
            </label>
            <select
              id="book-for-user"
              value={selectedUserId}
              onChange={(e) => setSelectedUserId(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
            >
              <option value={currentUser.id}>{currentUser.name}</option>
              {sortedOtherUsers.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {isEvSpot && (
          <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 transition-colors hover:bg-emerald-50">
            <input
              type="checkbox"
              checked={needsEvCharging}
              onChange={(e) => setNeedsEvCharging(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-emerald-400 text-emerald-600 focus:ring-emerald-500"
            />
            <div>
              <span className="flex items-center gap-1.5 text-sm font-semibold text-emerald-950">
                <Zap className="h-4 w-4 text-emerald-600" />
                {t.needChargerLabel}
              </span>
              <span className="mt-0.5 block text-xs text-emerald-800">{t.needChargerHint}</span>
            </div>
          </label>
        )}

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            {t.abortBtn}
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className={`cursor-pointer rounded-xl px-4 py-2 text-sm font-semibold text-white shadow-sm ${
              isEvSpot
                ? 'bg-emerald-600 hover:bg-emerald-700'
                : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            {t.confirmBookingBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
