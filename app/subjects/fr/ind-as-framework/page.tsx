"use client";

import { useEffect } from "react";
import ChapterTemplate from "@/components/ChapterTemplate";
import Quiz from "@/components/Quiz";
import WrittenPractice from "@/components/WrittenPractice";
import AudioPlayer from "@/components/AudioPlayer";
import { useProgress } from "@/hooks/useProgress";

export default function IndASFrameworkPage() {
  const { markChapterCompleted } = useProgress();

  useEffect(() => {
    markChapterCompleted("fr-ind-as-framework");
  }, []);

  return (
    <ChapterTemplate
      title="Ind AS Framework"
      description="Conceptual foundation of Financial Reporting under Ind AS. High-weightage, theory-heavy chapter."

      /* ================= 1-DAY REVISION ================= */
      shortSummary={
        <div className="space-y-4 text-gray-300">
          <ul className="list-disc pl-6 space-y-2">
            <li>Framework lays foundation for preparation & presentation of financial statements.</li>
            <li>Main objective: provide useful information to investors, lenders & creditors.</li>
            <li>Applied when no specific Ind AS exists.</li>
            <li>Does NOT override any Ind AS.</li>
            <li>Underlying assumptions: Accrual basis & Going Concern.</li>
          </ul>

          <div className="mt-6 p-4 rounded-xl bg-gray-800 border border-gray-700">
            <p className="font-medium text-white mb-1">💡 Exam Tip</p>
            <p className="text-sm">
              ICAI loves testing **difference between Framework & Ind AS**.  
              Always write: *Framework cannot override a standard.*
            </p>
          </div>
        </div>
      }

      /* ================= DETAILED NOTES ================= */
      longSummary={
        <div className="space-y-5 text-gray-300 leading-relaxed">
          <p>
            The Ind AS Framework provides the conceptual base for standard-setting,
            accounting judgments, and preparation of financial statements.
          </p>

          <p>
            The primary objective is to provide information about:
          </p>

          <ul className="list-disc pl-6 space-y-1">
            <li>Financial position</li>
            <li>Financial performance</li>
            <li>Cash flows</li>
          </ul>

          <p>
            This information helps users make decisions about providing resources
            to the entity.
          </p>

          <p>
            Enhancing qualitative characteristics include:
            comparability, verifiability, timeliness, and understandability.
          </p>
        </div>
      }

      /* ================= CHARTS ================= */
      charts={
        <div className="grid md:grid-cols-2 gap-6 text-gray-300">
          <div className="p-4 rounded-xl bg-gray-800 border border-gray-700">
            <h4 className="font-semibold text-white mb-2">Objective</h4>
            <p>Useful information for economic decisions</p>
          </div>

          <div className="p-4 rounded-xl bg-gray-800 border border-gray-700">
            <h4 className="font-semibold text-white mb-2">Assumptions</h4>
            <p>Accrual Basis · Going Concern</p>
          </div>

          <div className="p-4 rounded-xl bg-gray-800 border border-gray-700">
            <h4 className="font-semibold text-white mb-2">Qualitative Characteristics</h4>
            <p>Relevance · Faithful Representation</p>
          </div>

          <div className="p-4 rounded-xl bg-gray-800 border border-gray-700">
            <h4 className="font-semibold text-white mb-2">Elements</h4>
            <p>Assets · Liabilities · Equity · Income · Expenses</p>
          </div>
        </div>
      }

      /* ================= QUIZ ================= */
      quiz={
        <Quiz
          timeLimitMinutes={5}
          questions={[
            {
              question: "Primary objective of financial reporting under Ind AS?",
              options: [
                "Tax computation",
                "Fraud detection",
                "Useful information to users",
                "Profit maximization",
              ],
              correctIndex: 2,
            },
            {
              question: "Which assumption is part of Ind AS Framework?",
              options: ["Prudence", "Consistency", "Accrual basis", "Materiality"],
              correctIndex: 2,
            },
          ]}
        />
      }

      /* ================= WRITTEN PRACTICE ================= */
      written={
        <WrittenPractice
          timeLimitMinutes={25}
          questions={[
            "Explain the objective of financial reporting under Ind AS.",
            "Discuss qualitative characteristics of useful financial information.",
          ]}
          answers={[
            "Objective is to provide information useful to investors, lenders and creditors for economic decision-making.",
            "Qualitative characteristics include relevance and faithful representation, supported by comparability, verifiability, timeliness and understandability.",
          ]}
        />
      }

      /* ================= AUDIO ================= */
      audio={
        <AudioPlayer
          title="Ind AS Framework – Exam Oriented Audio"
          src="/audio/ind-as-framework.mp3"
        />
      }
    />
  );
}
