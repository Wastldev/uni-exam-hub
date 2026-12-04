import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBtUx7jHuaw7sFIEqkTi_DWRiz-2YdIV0E",
  authDomain: "exam-hub-187.firebaseapp.com",
  projectId: "exam-hub-187",
  storageBucket: "exam-hub-187.firebasestorage.app",
  messagingSenderId: "680389248895",
  appId: "1:680389248895:web:80f698add2e3cc86dffc4a",
  measurementId: "G-SZMH9Z536G",
};

// Initialize Firebase safely
export const firebaseApp =
  getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);
export const db = getFirestore(firebaseApp);

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account',
});

/**
 * Trigger Google Sign-In with Popup
 */
export async function loginWithGoogle(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

/**
 * Logout from Firebase
 */
export async function logoutFirebase(): Promise<void> {
  await firebaseSignOut(auth);
}

/**
 * Remove undefined values recursively so Firestore setDoc never rejects a payload.
 */
function sanitizeForFirestore(data: Record<string, unknown>): Record<string, unknown> {
  return JSON.parse(JSON.stringify(data)) as Record<string, unknown>;
}

/**
 * Save user profile data to Firestore
 */
export async function saveUserDataToCloud(uid: string, data: Record<string, unknown>): Promise<void> {
  const userDocRef = doc(db, 'users', uid);
  const cleanData = sanitizeForFirestore({
    ...data,
    updatedAt: new Date().toISOString(),
  });
  await setDoc(userDocRef, cleanData, { merge: true });
}

/**
 * Load user profile data from Firestore
 */
export async function loadUserDataFromCloud(uid: string): Promise<Record<string, unknown> | null> {
  const userDocRef = doc(db, 'users', uid);
  const snap = await getDoc(userDocRef);
  if (snap.exists()) {
    return snap.data() as Record<string, unknown>;
  }
  return null;
}
