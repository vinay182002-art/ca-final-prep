"use client";

import { useEffect, useState } from "react";
import { useProgress } from "@/hooks/useProgress";


const FR_CHAPTERS = [
  { id: "fr-ind-as-framework", name: "Ind AS Framework & Concepts" },
  { id: "fr-assets-liabilities", name: "Ind AS on Assets & Liabilities" },
  { id: "fr-revenue", name: "Revenue Recognition" },
  { id: "fr-financial-instruments", name: "Financial Instruments" },
  { id: "fr-consolidation", name: "Consolidated Financial Statements" },
];

export default function DashboardPage() {
  const { isChapterCompleted } = useProgress();
  const [frCompleted, setFrCompleted] = useState(0);

  useEffect(() => {
    const completedCount = FR_CHAPTERS.filter((c) =>
      isChapterCompleted(c.id)
    ).length;
    setFrCompleted(completedCount);
  }, []);

  const frProgress = Math.round(
    (frCompleted / FR_CHAPTERS.length) * 100
  );

  const examDate = new Date("2026-05-01");
  const today = new Date();
  const daysLeft = Math.max(
    Math.ceil(
      (examDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    ),
    0
  );

  return (
    <section className="max-w-6xl mx-auto px-6 py-12 space-y-12">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">
          Your Preparation Dashboard
        </h1>
        <p className="text-gray-600">
          Track progress, stay disciplined, and move forward calmly.
        </p>
      </div>

      {/* Countdown */}
      <div className="border rounded-xl p-6 bg-gray-50">
        <p className="text-lg font-medium">
          CA Final Exam Countdown
        </p>
        <p className="text-3xl font-bold mt-2">
          {daysLeft} days remaining
        </p>
        <p className="text-sm text-gray-600 mt-1">
          (May 2026 attempt)
        </p>
      </div>

      {/* FR Progress */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">
          Subject Progress
        </h2>

        <div className="border rounded-xl p-6">
          <p className="font-medium mb-2">
            Financial Reporting (FR)
          </p>

          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-green-600 h-3 rounded-full"
              style={{ width: `${frProgress}%` }}
            />
          </div>

          <p className="text-sm text-gray-600 mt-2">
            {frCompleted} / {FR_CHAPTERS.length} chapters completed
          </p>
        </div>
      </div>

      {/* Motivation */}
      <div className="border rounded-xl p-6 bg-white">
        <p className="italic text-gray-700">
          “Consistency beats intensity. One chapter at a time.”
        </p>
      </div>
    </section>
  );
}
