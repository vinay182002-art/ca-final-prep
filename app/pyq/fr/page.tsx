"use client";

import { useState, useEffect } from "react";

const FR_PAPERS = [
  {
    id: "fr-pyq-may-2024-framework",
    type: "PYQ",
    year: "May 2024",
    chapter: "Ind AS Framework",
    marks: 10,
    tags: ["Important", "Repeated", "High Weightage"],
    question:
      "Explain the objective of financial reporting under Ind AS. Discuss the qualitative characteristics of useful financial information.",
    answer:
      "The objective of financial reporting under Ind AS is to provide useful financial information to existing and potential investors, lenders and other creditors. Qualitative characteristics include relevance and faithful representation, supported by comparability, verifiability, timeliness and understandability.",
  },
];

export default function FRPYQPage() {
  const [open, setOpen] = useState<any>(null);
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);

  const [attempted, setAttempted] = useState<Record<string, boolean>>({});
  const [uploads, setUploads] = useState<Record<string, string>>({});

  /* ---------- Load saved data ---------- */
  useEffect(() => {
    const a = localStorage.getItem("pyq-attempted");
    const u = localStorage.getItem("pyq-uploads");

    if (a) setAttempted(JSON.parse(a));
    if (u) setUploads(JSON.parse(u));
  }, []);

  /* ---------- Timer ---------- */
  useEffect(() => {
    if (!secondsLeft || secondsLeft <= 0) return;
    const t = setInterval(() => setSecondsLeft((s) => (s ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [secondsLeft]);

  const startTimer = (marks: number) => {
    setSecondsLeft(Math.round(marks * 1.8 * 60));
    setShowAnswer(false);
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const markAttempted = (id: string) => {
    const updated = { ...attempted, [id]: true };
    setAttempted(updated);
    localStorage.setItem("pyq-attempted", JSON.stringify(updated));
  };

  /* ---------- Upload handler ---------- */
  const handleUpload = (id: string, file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const updated = { ...uploads, [id]: reader.result as string };
      setUploads(updated);
      localStorage.setItem("pyq-uploads", JSON.stringify(updated));
    };
    reader.readAsDataURL(file);
  };

  return (
    <section className="max-w-6xl mx-auto px-6 py-12 space-y-8">
      <h1 className="text-2xl font-bold">
        Financial Reporting – PYQs
      </h1>

      {FR_PAPERS.map((q) => (
        <div
          key={q.id}
          className="border rounded-xl p-5 dark:border-gray-800"
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="font-medium">
                {q.type} – {q.year}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Chapter: {q.chapter}
              </p>

              {/* ⭐ IMPORTANT TAGS */}
              {q.tags && (
                <div className="flex gap-2 mt-2 flex-wrap">
                  {q.tags.map((tag: string) => (
                    <span
                      key={tag}
                      className={`text-xs px-2 py-1 rounded-full font-medium
                        ${
                          tag === "Important"
                            ? "bg-red-100 text-red-700"
                            : tag === "Repeated"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="text-right">
              <span className="font-semibold">{q.marks} Marks</span>
              {attempted[q.id] && (
                <p className="text-green-600 text-sm mt-1">
                  ✓ Attempted
                </p>
              )}
            </div>
          </div>

          <div className="mt-4 flex gap-3 flex-wrap">
            <button
              onClick={() => setOpen(q)}
              className="px-4 py-2 border rounded-md text-sm
                         hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
            >
              Attempt with Timer
            </button>

            <label className="px-4 py-2 border rounded-md text-sm cursor-pointer
                              hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800">
              Upload Answer
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={(e) =>
                  e.target.files && handleUpload(q.id, e.target.files[0])
                }
              />
            </label>
          </div>

          {uploads[q.id] && (
            <img
              src={uploads[q.id]}
              alt="Uploaded answer"
              className="mt-4 max-h-64 border rounded-md"
            />
          )}
        </div>
      ))}

      {/* ---------- MODAL ---------- */}
      {open && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4">
          <div className="bg-white dark:bg-gray-900 max-w-2xl w-full rounded-xl p-6 relative">
            <button
              onClick={() => {
                setOpen(null);
                setSecondsLeft(null);
                setShowAnswer(false);
              }}
              className="absolute top-3 right-4 text-gray-500 hover:text-black dark:hover:text-white"
            >
              ✕
            </button>

            <p className="mb-4">{open.question}</p>

            <p className="text-sm text-gray-500 mb-4">
              Suggested time: {Math.round(open.marks * 1.8)} minutes
            </p>

            {secondsLeft === null ? (
              <button
                onClick={() => startTimer(open.marks)}
                className="px-4 py-2 bg-gray-900 text-white rounded-md
                           dark:bg-gray-100 dark:text-gray-900"
              >
                Start Timer
              </button>
            ) : (
              <div className="space-y-4">
                <p className="text-lg font-semibold">
                  Time left: {formatTime(secondsLeft)}
                </p>

                <button
                  onClick={() => {
                    setShowAnswer(true);
                    markAttempted(open.id);
                  }}
                  className="px-4 py-2 border rounded-md"
                >
                  Finish & Show Answer
                </button>
              </div>
            )}

            {showAnswer && (
              <div className="mt-6 border-t pt-4">
                <h3 className="font-semibold mb-2">
                  Suggested Answer
                </h3>
                <p>{open.answer}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
