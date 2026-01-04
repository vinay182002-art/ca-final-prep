"use client";

import { useEffect, useState } from "react";
import { useTheme } from "@/context/ThemeContext";

export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme();

  const [hapticsEnabled, setHapticsEnabled] = useState(true);

  /* ---------- Load haptics preference ---------- */
  useEffect(() => {
    const saved = localStorage.getItem("haptics-enabled");

    if (saved === null) {
      localStorage.setItem("haptics-enabled", "true");
      setHapticsEnabled(true);
    } else {
      setHapticsEnabled(saved === "true");
    }
  }, []);

  /* ---------- Toggle haptics ---------- */
  const toggleHaptics = () => {
    const next = !hapticsEnabled;
    setHapticsEnabled(next);
    localStorage.setItem("haptics-enabled", String(next));
  };

  return (
    <section className="max-w-3xl mx-auto px-6 py-12 space-y-10">

      {/* ================= HEADER ================= */}
      <div>
        <h1 className="section-title text-3xl">
          Settings
        </h1>
        <p className="subtle-text mt-1">
          Customize your experience
        </p>
      </div>

      {/* ================= APPEARANCE ================= */}
      <div className="section-card hover-lift space-y-4">
        <h2 className="section-title">
          Appearance
        </h2>

        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">
              Theme
            </p>
            <p className="subtle-text">
              Choose between dark and light mode
            </p>
          </div>

          <button
            onClick={toggleTheme}
            className="px-4 py-2 rounded-full text-sm font-medium
                       bg-gray-900 text-white
                       hover:bg-gray-800 transition
                       dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-200
                       pressable"
          >
            {theme === "dark" ? "🌙 Dark" : "🌞 Light"}
          </button>
        </div>
      </div>

      {/* ================= HAPTICS ================= */}
      <div className="section-card hover-lift space-y-4">
        <h2 className="section-title">
          Haptics
        </h2>

        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">
              Touch Feedback
            </p>
            <p className="subtle-text">
              Subtle vibrations for taps and gestures
            </p>
          </div>

          <button
            onClick={toggleHaptics}
            className={`px-4 py-2 rounded-full text-sm font-medium transition
              pressable
              ${
                hapticsEnabled
                  ? "bg-green-600 text-white hover:bg-green-500"
                  : "bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-white"
              }`}
          >
            {hapticsEnabled ? "On" : "Off"}
          </button>
        </div>
      </div>

      {/* ================= FUTURE ================= */}
      <div className="section-card space-y-3 opacity-60">
        <h2 className="section-title">
          More Settings (Coming Soon)
        </h2>

        <p className="subtle-text">
          Notifications, focus mode, reminders, and more.
        </p>
      </div>

    </section>
  );
}
