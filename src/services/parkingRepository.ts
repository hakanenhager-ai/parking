import type { AppState } from '../types/parking';
import { createSeedState } from './seedData';

const STORAGE_KEY = 'jobbpakering_app_state_v3';

/**
 * Repository interface designed so localStorage can easily be swapped
 * for a real backend (e.g., Supabase or Firebase) in the future.
 */
export interface IParkingRepository {
  loadState(): AppState;
  saveState(state: AppState): void;
  resetState(): AppState;
}

class LocalStorageParkingRepository implements IParkingRepository {
  loadState(): AppState {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const seed = createSeedState();
        this.saveState(seed);
        return seed;
      }
      const parsed = JSON.parse(raw) as AppState;
      if (
        !parsed ||
        !Array.isArray(parsed.spots) ||
        parsed.spots.length === 0 ||
        !Array.isArray(parsed.sites) ||
        parsed.sites.length === 0
      ) {
        const seed = createSeedState();
        this.saveState(seed);
        return seed;
      }
      return parsed;
    } catch {
      const seed = createSeedState();
      this.saveState(seed);
      return seed;
    }
  }

  saveState(state: AppState): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.error('Kunde inte spara till localStorage:', err);
    }
  }

  resetState(): AppState {
    const seed = createSeedState();
    this.saveState(seed);
    return seed;
  }
}

export const parkingRepository: IParkingRepository = new LocalStorageParkingRepository();
