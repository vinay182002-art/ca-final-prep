"use client";

import { useEffect, useState } from "react";

export default function WrittenPractice({
  questions,
  timeLimitMinutes,
  answers,
}: {
  questions: string[];
  timeLimitMinutes: number;
  answers: string[];
}) {
  const totalTime = timeLimitMinutes * 60;
  const [timeLeft, setTimeLeft] = useState(totalTime);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!started || finished) return;

    if (timeLeft === 0) {
      setFinished(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [started, finished, timeLeft]);

  return (
    <div className="space-y-6">
      {/* Timer */}
      <div className="flex justify-between items-center">
        <p className="font-medium">
          Time Left: {Math.floor(timeLeft / 60)}:
          {(timeLeft % 60).toString().padStart(2, "0")}
        </p>

        {!started && (
          <button
            onClick={() => setStarted(true)}
            className="bg-gray-900 text-white px-4 py-2 rounded-md text-sm"
          >
            Start Writing
          </button>
        )}

        {started && !finished && (
          <button
            onClick={() => setFinished(true)}
            className="bg-gray-700 text-white px-4 py-2 rounded-md text-sm"
          >
            Finish
          </button>
        )}
      </div>

      {/* Questions */}
      <div className="space-y-4">
        {questions.map((q, idx) => (
          <div key={idx} className="border rounded-lg p-4">
            <p className="font-medium">
              Q{idx + 1}. {q}
            </p>
          </div>
        ))}
      </div>

      {/* Answers (Reveal After Finish) */}
      {finished && (
        <div className="border-t pt-6 space-y-4">
          <h3 className="font-semibold text-lg">
            Suggested Answers
          </h3>

          {answers.map((ans, idx) => (
            <div
              key={idx}
              className="bg-gray-100 rounded-lg p-4 text-gray-700"
            >
              <p className="font-medium mb-1">
                Answer {idx + 1}
              </p>
              <p>{ans}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
