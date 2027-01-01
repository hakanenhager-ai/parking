import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY ?? 'AIzaSyCStBrMYmfh8W97_tu9mZQAdVX_Q4y_Mik',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ?? 'parkingtest-d022f.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID ?? 'parkingtest-d022f',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ?? 'parkingtest-d022f.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? '276232834170',
  appId: import.meta.env.VITE_FIREBASE_APP_ID ?? '1:276232834170:web:42ed0021c52c246523bfc3',
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
