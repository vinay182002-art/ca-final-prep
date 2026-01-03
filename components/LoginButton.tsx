"use client";

import {
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  signOut,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";

export default function LoginButton() {
  const { user } = useAuth();
  const [loggingIn, setLoggingIn] = useState(false);

  const login = async () => {
    if (loggingIn) return; // 🔒 prevent double popup
    setLoggingIn(true);

    const provider = new GoogleAuthProvider();

    try {
      await signInWithPopup(auth, provider);
    } catch (err: any) {
      if (
        err.code === "auth/popup-blocked" ||
        err.code === "auth/cancelled-popup-request"
      ) {
        await signInWithRedirect(auth, provider);
      } else {
        console.error(err);
      }
    } finally {
      setLoggingIn(false);
    }
  };

  const logout = async () => {
    await signOut(auth);
  };

  if (user) {
    return (
      <div className="flex items-center gap-3">
        <span className="text-sm">{user.displayName}</span>
        <button
          onClick={logout}
          className="text-sm text-red-600"
        >
          Logout
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={login}
      disabled={loggingIn}
      className={`px-4 py-2 rounded-md text-sm ${
        loggingIn
          ? "bg-gray-400 cursor-not-allowed"
          : "bg-gray-900 text-white"
      }`}
    >
      {loggingIn ? "Opening Google…" : "Login with Google"}
    </button>
  );
}
