import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAGDhDnrYqC0ZrkEvJ5QT35ieqpo_K77vs",
  authDomain: "ca-final-smart-prep.firebaseapp.com",
  projectId: "ca-final-smart-prep",
  storageBucket: "ca-final-smart-prep.firebasestorage.app",
  messagingSenderId: "216804520936",
  appId: "1:216804520936:web:6ffd5b92631ebad325ea5d"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

/* ✅ ADD THIS */
export const googleProvider = new GoogleAuthProvider();
