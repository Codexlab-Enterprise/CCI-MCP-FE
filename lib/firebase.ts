import { getApp, getApps, initializeApp } from "firebase/app";
import { getDatabase, type Database } from "firebase/database";

// Firebase web config is public by design (it ships in every client bundle);
// access is protected by Realtime Database security rules (database.rules.json
// in cci-lms-frontend-v2). NEXT_PUBLIC_FIREBASE_* env vars can override it.
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyDmeSMPu63ZiW5XKFqCsGik-QY1T0NZSlc",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "cciblocker.firebaseapp.com",
  databaseURL:
    process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL ||
    "https://cciblocker-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "cciblocker",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "cciblocker.firebasestorage.app",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "754983348961",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:754983348961:web:6fe93c046021bf1a5b25a0",
};

// Lazily initialised in the browser only, and reused across hot reloads.
export function getFirebaseDb(): Database {
  const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  return getDatabase(app);
}
