"use client";

import { useState } from "react";

const tabs = [
  "Short Summary",
  "Long Summary",
  "Charts",
  "Quiz",
  "Written Practice",
  "Audio Notes",
];

export default function ChapterTemplate({
  title,
  description,
  shortSummary,
  longSummary,
  charts,
  quiz,
  written,
  audio,
}: {
  title: string;
  description: string;
  shortSummary: React.ReactNode;
  longSummary: React.ReactNode;
  charts: React.ReactNode;
  quiz: React.ReactNode;
  written: React.ReactNode;
  audio: React.ReactNode;
}) {
  const [activeTab, setActiveTab] = useState("Short Summary");

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-2">{title}</h1>
      <p className="text-gray-600 mb-8">{description}</p>

      <div className="flex flex-wrap gap-2 mb-8 border-b pb-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm rounded-md ${
              activeTab === tab
                ? "bg-gray-900 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="border border-gray-200 rounded-lg p-6">
        {activeTab === "Short Summary" && shortSummary}
        {activeTab === "Long Summary" && longSummary}
        {activeTab === "Charts" && charts}
        {activeTab === "Quiz" && quiz}
        {activeTab === "Written Practice" && written}
        {activeTab === "Audio Notes" && audio}
      </div>
    </section>
  );
}
