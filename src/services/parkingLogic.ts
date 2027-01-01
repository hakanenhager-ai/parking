import * as XLSX from 'xlsx';
import type { AppState, Booking, ParkingSpot, User } from '../types/parking';
import { getMonthKey } from '../utils/dateUtils';

export interface SpotAvailability {
  available: boolean;
  reason: 'free' | 'booked' | 'permanent_held' | 'released_permanent' | 'closed';
  bookedBy?: string;
  booking?: Booking;
  permanentOwner?: User;
  closedFromDate?: string;
}

export function isSpotClosedOnDate(spot: ParkingSpot, date: string): boolean {
  return Boolean(spot.closedFromDate && date >= spot.closedFromDate);
}

export function isPermanentSpotReleasedOnDate(spot: ParkingSpot, date: string): boolean {
  if (spot.type !== 'permanent') return false;
  if (!spot.permanentOwnerId) return true;
  const override = spot.dailyOverrides?.[date];
  if (override === 'released') return true;
  if (override === 'retained') return false;
  return spot.currentWeekReleased;
}

export function getSpotAvailability(
  spot: ParkingSpot,
  date: string,
  bookings: Booking[],
  users: User[]
): SpotAvailability {
  const existingBooking = bookings.find(
    (b) => b.siteId === spot.siteId && b.spotId === spot.id && b.date === date
  );
  const permanentOwner = spot.permanentOwnerId
    ? users.find((u) => u.id === spot.permanentOwnerId)
    : undefined;

  if (existingBooking) {
    return {
      available: false,
      reason: 'booked',
      bookedBy: existingBooking.userName,
      booking: existingBooking,
      permanentOwner,
    };
  }

  if (isSpotClosedOnDate(spot, date)) {
    return {
      available: false,
      reason: 'closed',
      permanentOwner,
      closedFromDate: spot.closedFromDate ?? undefined,
    };
  }

  if (spot.type === 'permanent' && spot.permanentOwnerId) {
    const released = isPermanentSpotReleasedOnDate(spot, date);
    if (!released) {
      return {
        available: false,
        reason: 'permanent_held',
        bookedBy: permanentOwner?.name ?? 'Permanent innehavare',
        permanentOwner,
      };
    }

    return {
      available: true,
      reason: 'released_permanent',
      permanentOwner,
    };
  }

  return {
    available: true,
    reason: 'free',
    permanentOwner,
  };
}

export function getAvailableSpotsForDate(
  state: AppState,
  date: string,
  siteId?: string
): ParkingSpot[] {
  const targetSiteId = siteId ?? state.activeSiteId;
  return state.spots
    .filter((spot) => spot.siteId === targetSiteId)
    .filter((spot) => getSpotAvailability(spot, date, state.bookings, state.users).available);
}

export interface BillingRow {
  userId: string;
  userName: string;
  standardDays: number;
  evChargingDays: number;
  totalDays: number;
}

export function computeBillingSummary(bookings: Booking[], monthFilter: string): BillingRow[] {
  const filtered =
    monthFilter === 'all'
      ? bookings
      : bookings.filter((b) => getMonthKey(b.date) === monthFilter);

  const map = new Map<string, BillingRow>();

  for (const b of filtered) {
    const existing = map.get(b.userId) ?? {
      userId: b.userId,
      userName: b.userName,
      standardDays: 0,
      evChargingDays: 0,
      totalDays: 0,
    };

    if (b.needsEvCharging) {
      existing.evChargingDays += 1;
    } else {
      existing.standardDays += 1;
    }
    existing.totalDays += 1;
    map.set(b.userId, existing);
  }

  return Array.from(map.values()).sort((a, b) => a.userName.localeCompare(b.userName, 'sv'));
}

export interface BillingExportHeaders {
  username: string;
  standardDays: string;
  evDays: string;
  totalDays: string;
  sheetName: string;
}

export function exportBillingToExcel(
  rows: BillingRow[],
  periodLabel: string,
  headers: BillingExportHeaders = {
    username: 'Användarnamn',
    standardDays: 'Antal bokade standarddagar',
    evDays: 'Antal dagar med elladdning',
    totalDays: 'Totalt antal dagar',
    sheetName: 'Debiteringsunderlag',
  }
): void {
  const sheetData = [
    [headers.username, headers.standardDays, headers.evDays, headers.totalDays],
    ...rows.map((r) => [r.userName, r.standardDays, r.evChargingDays, r.totalDays]),
  ];

  const worksheet = XLSX.utils.aoa_to_sheet(sheetData);
  worksheet['!cols'] = [
    { wch: 24 },
    { wch: 26 },
    { wch: 26 },
    { wch: 20 },
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, headers.sheetName.slice(0, 31));

  const safePeriod = periodLabel.toLowerCase().replace(/\s+/g, '-');
  XLSX.writeFile(workbook, `debiteringsunderlag-${safePeriod}.xlsx`);
}
