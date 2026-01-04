"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useProgress } from "@/hooks/useProgress";
import ProgressCharts from "@/components/ProgressCharts";

const FR_CHAPTERS = [
  { id: "fr-ind-as-framework", name: "Ind AS Framework" },
  { id: "fr-assets-liabilities", name: "Assets & Liabilities" },
  { id: "fr-revenue", name: "Revenue" },
  { id: "fr-financial-instruments", name: "Financial Instruments" },
  { id: "fr-consolidation", name: "Consolidation" },
];

const FR_PYQ_IDS = ["fr-pyq-may-2024-framework"];

export default function DashboardPage() {
  const { user } = useAuth();
  const { isChapterCompleted } = useProgress();

  const [frCompleted, setFrCompleted] = useState(0);
  const [pyqAttempted, setPyqAttempted] = useState(0);
  const [streak, setStreak] = useState(0);

  /* ---------- FR progress ---------- */
  useEffect(() => {
    const count = FR_CHAPTERS.filter((c) =>
      isChapterCompleted(c.id)
    ).length;

    setFrCompleted(count);
    updateStreak();
  }, [isChapterCompleted]);

  /* ---------- PYQ progress ---------- */
  useEffect(() => {
    const stored = localStorage.getItem("pyq-attempted");
    if (!stored) return;

    const attempted = JSON.parse(stored);
    const count = FR_PYQ_IDS.filter((id) => attempted[id]).length;

    setPyqAttempted(count);
  }, []);

  /* ---------- Streak logic ---------- */
  const updateStreak = () => {
    const today = new Date().toDateString();
    const last = localStorage.getItem("lastStudyDate");
    let current = Number(localStorage.getItem("studyStreak") || 0);

    if (last === today) {
      setStreak(current);
      return;
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    current =
      last === yesterday.toDateString() ? current + 1 : 1;

    localStorage.setItem("lastStudyDate", today);
    localStorage.setItem("studyStreak", current.toString());
    setStreak(current);
  };

  const frProgress = Math.round(
    (frCompleted / FR_CHAPTERS.length) * 100
  );

  const pyqProgress = Math.round(
    (pyqAttempted / FR_PYQ_IDS.length) * 100
  );

  return (
    <section className="max-w-6xl mx-auto px-6 py-12 space-y-10 fade-in">

      {/* Header */}
      <div>
        <h1 className="section-title text-3xl">
          📊 Preparation Dashboard
        </h1>
        <p className="subtle-text mt-1">
          Clear visibility. Calm execution.
        </p>
      </div>

      {/* Countdown */}
      <div className="section-card hover-lift pressable">
        <p className="font-medium">⏱ CA Final – May 2026</p>
        <p className="text-3xl font-bold mt-2">
          {Math.max(
            Math.ceil(
              (new Date("2026-05-01").getTime() - Date.now()) /
                (1000 * 60 * 60 * 24)
            ),
            0
          )}{" "}
          days left
        </p>
      </div>

      {/* Progress Charts */}
      <ProgressCharts
        chapterProgress={frProgress}
        pyqProgress={pyqProgress}
      />

      {/* FR Progress */}
      <div className="section-card hover-lift pressable">
        <h2 className="section-title mb-3">
          📘 Financial Reporting
        </h2>

        <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-3">
          <div
            className="bg-green-600 h-3 rounded-full transition-all duration-700"
            style={{ width: `${frProgress}%` }}
          />
        </div>

        <p className="subtle-text mt-2">
          {frCompleted} / {FR_CHAPTERS.length} chapters completed
        </p>
      </div>

      {/* PYQ Progress */}
      <div className="section-card hover-lift pressable">
        <div className="flex justify-between items-center">
          <h2 className="section-title">✍️ PYQ Practice</h2>
          <Link
            href="/pyq/fr"
            className="text-sm text-blue-600 hover:underline"
          >
            Practice →
          </Link>
        </div>

        <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-3 mt-3">
          <div
            className="bg-blue-600 h-3 rounded-full transition-all duration-700"
            style={{ width: `${pyqProgress}%` }}
          />
        </div>

        <p className="subtle-text mt-2">
          {pyqAttempted} / {FR_PYQ_IDS.length} PYQs attempted
        </p>
      </div>

      {/* Streak */}
      <div className="section-card hover-lift pressable">
        <h2 className="section-title">🔥 Study Streak</h2>
        <p className="text-3xl font-bold mt-2">
          {streak} days
        </p>
        <p className="subtle-text">
          Show up daily. The exam rewards consistency.
        </p>
      </div>

    </section>
  );
}
