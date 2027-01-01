export type UserRole = 'superadmin' | 'admin' | 'permanent' | 'user';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  title?: string;
}

export interface Site {
  id: string;
  name: string;
  timezone: string; // IANA timezone, e.g. 'Europe/Stockholm'
  adminUserIds: string[];
}

export type SpotType = 'permanent' | 'standard' | 'ev';

export type WeeklyConfirmationStatus = 'pending' | 'confirmed' | 'released';

export type DailySpotOverride = 'retained' | 'released';

export interface ParkingSpot {
  id: string; // e.g. 'Plats 1'
  siteId: string;
  number: number;
  type: SpotType;
  permanentOwnerId: string | null;
  /** Status for the upcoming week's confirmation */
  weeklyStatus: WeeklyConfirmationStatus;
  /** Whether the permanent spot is currently released/open for booking in the active week */
  currentWeekReleased: boolean;
  /** Per-date overrides (YYYY-MM-DD -> 'retained' | 'released') for permanent spots */
  dailyOverrides?: Record<string, DailySpotOverride>;
  /** If set, the spot is closed/inactive from this YYYY-MM-DD date onwards (history preserved) */
  closedFromDate?: string | null;
}

export type BookingSource = 'standard' | 'special_request' | 'history';

export interface Booking {
  id: string;
  siteId: string;
  spotId: string;
  userId: string;
  userName: string;
  date: string; // YYYY-MM-DD
  needsEvCharging: boolean;
  source: BookingSource;
  createdAt: string;
}

export type SpecialRequestStatus = 'pending' | 'approved' | 'rejected';

export interface SpecialRequest {
  id: string;
  siteId: string;
  userId: string;
  userName: string;
  date: string; // YYYY-MM-DD
  needsEvCharging: boolean;
  reason: string;
  status: SpecialRequestStatus;
  assignedSpotId?: string;
  createdAt: string;
}

export interface AppState {
  version: number;
  simulatedWeekOffset: number;
  activeSiteId: string;
  sites: Site[];
  users: User[];
  spots: ParkingSpot[];
  bookings: Booking[];
  specialRequests: SpecialRequest[];
}
