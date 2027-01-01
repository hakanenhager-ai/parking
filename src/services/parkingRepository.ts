import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import type { AppState } from '../types/parking';
import { db } from './firebaseConfig';
import { createSeedState } from './seedData';

const STORAGE_KEY = 'jobbpakering_app_state_v3';
const FIRESTORE_COLLECTION = 'appState';
const FIRESTORE_DOC_ID = 'main';

export interface IParkingRepository {
  loadState(): AppState;
  saveState(state: AppState): void;
  resetState(): AppState;
  subscribe?(onRemoteUpdate: (state: AppState) => void): () => void;
}

function stripUndefined<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj)) as T;
}

class FirestoreParkingRepository implements IParkingRepository {
  private docRef = doc(db, FIRESTORE_COLLECTION, FIRESTORE_DOC_ID);

  loadState(): AppState {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AppState;
        if (
          parsed &&
          Array.isArray(parsed.spots) &&
          parsed.spots.length > 0 &&
          Array.isArray(parsed.sites) &&
          parsed.sites.length > 0
        ) {
          return parsed;
        }
      }
    } catch {
      // ignore localStorage read errors
    }
    const seed = createSeedState();
    this.saveLocal(seed);
    return seed;
  }

  private saveLocal(state: AppState): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.error('Kunde inte spara till localStorage:', err);
    }
  }

  saveState(state: AppState): void {
    this.saveLocal(state);
    setDoc(this.docRef, stripUndefined(state)).catch((err) => {
      console.error('Kunde inte synka till Firestore:', err);
    });
  }

  resetState(): AppState {
    const seed = createSeedState();
    this.saveState(seed);
    return seed;
  }

  subscribe(onRemoteUpdate: (state: AppState) => void): () => void {
    return onSnapshot(
      this.docRef,
      (snapshot) => {
        if (!snapshot.exists()) {
          // First time connecting to empty Firestore: seed it automatically
          const seed = createSeedState();
          this.saveState(seed);
          return;
        }
        const remote = snapshot.data() as AppState;
        if (
          remote &&
          Array.isArray(remote.spots) &&
          remote.spots.length > 0 &&
          Array.isArray(remote.sites) &&
          remote.sites.length > 0
        ) {
          this.saveLocal(remote);
          onRemoteUpdate(remote);
        }
      },
      (err) => {
        console.error('Firestore-prenumeration misslyckades:', err);
      }
    );
  }
}

export const parkingRepository: IParkingRepository = new FirestoreParkingRepository();
