"use client";

import { useEffect, useState } from "react";

type Question = {
  question: string;
  options: string[];
  correctIndex: number;
};

export default function Quiz({
  questions,
  timeLimitMinutes = 5,
}: {
  questions: Question[];
  timeLimitMinutes?: number;
}) {
  const totalTime = timeLimitMinutes * 60;
  const [timeLeft, setTimeLeft] = useState(totalTime);
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (submitted) return;
    if (timeLeft === 0) {
      setSubmitted(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, submitted]);

  const score = answers.reduce((acc, ans, idx) => {
    return ans === questions[idx].correctIndex ? acc + 1 : acc;
  }, 0);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="font-medium">
          Time Left: {Math.floor(timeLeft / 60)}:
          {(timeLeft % 60).toString().padStart(2, "0")}
        </p>

        {!submitted && (
          <button
            onClick={() => setSubmitted(true)}
            className="bg-gray-900 text-white px-4 py-2 rounded-md text-sm"
          >
            Submit Quiz
          </button>
        )}
      </div>

      {questions.map((q, qIndex) => (
        <div key={qIndex} className="border rounded-lg p-4">
          <p className="font-medium mb-3">
            {qIndex + 1}. {q.question}
          </p>

          <div className="space-y-2">
            {q.options.map((opt, optIndex) => {
              const isSelected = answers[qIndex] === optIndex;
              const isCorrect = optIndex === q.correctIndex;

              let className =
                "block w-full text-left px-3 py-2 rounded-md border";

              if (submitted) {
                if (isCorrect) className += " bg-green-100 border-green-500";
                else if (isSelected)
                  className += " bg-red-100 border-red-500";
              } else if (isSelected) {
                className += " bg-gray-100";
              }

              return (
                <button
                  key={optIndex}
                  disabled={submitted}
                  onClick={() => {
                    const copy = [...answers];
                    copy[qIndex] = optIndex;
                    setAnswers(copy);
                  }}
                  className={className}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {submitted && (
        <div className="p-4 bg-gray-100 rounded-lg text-center">
          <p className="font-semibold">
            Score: {score} / {questions.length}
          </p>
        </div>
      )}
    </div>
  );
}
