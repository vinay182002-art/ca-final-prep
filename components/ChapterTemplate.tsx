"use client";

import { useState } from "react";

const TABS = [
  { key: "revision", label: "1-Day Revision" },
  { key: "details", label: "Detailed Notes" },
  { key: "charts", label: "Charts & Tables" },
  { key: "quiz", label: "MCQ Quiz" },
  { key: "writing", label: "Answer Writing" },
  { key: "audio", label: "Audio Notes" },
];

type Props = {
  title: string;
  description: string;
  shortSummary: React.ReactNode;
  longSummary: React.ReactNode;
  charts: React.ReactNode;
  quiz: React.ReactNode;
  written: React.ReactNode;
  audio: React.ReactNode;
};

export default function ChapterTemplate({
  title,
  description,
  shortSummary,
  longSummary,
  charts,
  quiz,
  written,
  audio,
}: Props) {
  const [activeTab, setActiveTab] = useState("revision");

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      {/* HEADER */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold">{title}</h1>
        <p className="text-gray-400 mt-2 max-w-3xl">{description}</p>
      </div>

      {/* TAB NAVIGATION */}
      <div className="sticky top-[72px] z-30 bg-gray-900/80 backdrop-blur
                      border border-gray-800 rounded-xl p-2 mb-8">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
          {TABS.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition
                ${
                  activeTab === tab.key
                    ? "bg-blue-600 text-white"
                    : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* CONTENT */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8
                      transition-all duration-300">
        {activeTab === "revision" && shortSummary}
        {activeTab === "details" && longSummary}
        {activeTab === "charts" && charts}
        {activeTab === "quiz" && quiz}
        {activeTab === "writing" && written}
        {activeTab === "audio" && audio}
      </div>
    </section>
  );
}
