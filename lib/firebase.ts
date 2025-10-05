import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyCGbPUFNbCGmIllZ9yLmP4tT6Zm8-EsoZA",
  authDomain: "nasa-space-hackathon-b01fd.firebaseapp.com",
  projectId: "nasa-space-hackathon-b01fd",
  storageBucket: "nasa-space-hackathon-b01fd.firebasestorage.app",
  messagingSenderId: "453087364979",
  appId: "1:453087364979:web:43105971dd3177e355a706",
  measurementId: "G-PV937WHZS2"
};

// Initialize Firebase (only once)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
