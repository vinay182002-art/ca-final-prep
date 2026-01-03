"use client";

import ChapterTemplate from "@/components/ChapterTemplate";
import Quiz from "@/components/Quiz";
import WrittenPractice from "@/components/WrittenPractice";
import AudioPlayer from "@/components/AudioPlayer";
import { useEffect } from "react";
import { useProgress } from "@/hooks/useProgress";






export default function IndASFrameworkPage() {
  const { markChapterCompleted } = useProgress();

    useEffect(() => {
  markChapterCompleted("fr-ind-as-framework");
}, []);

  return (
    <ChapterTemplate
      title="Ind AS Framework & Concepts"
      description="Conceptual foundation of Ind AS — objectives, assumptions, qualitative characteristics, and elements of financial statements."
      shortSummary={
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li>Framework provides base for preparation of financial statements.</li>
          <li>Objective is to provide useful information to users.</li>
          <li>Assumptions: Accrual basis and Going Concern.</li>
          <li>Qualitative characteristics include relevance and faithful representation.</li>
          <li>Elements: Assets, Liabilities, Equity, Income, Expenses.</li>
        </ul>
      }
      longSummary={
        <div className="space-y-4 text-gray-700 leading-relaxed">
          <p>
            The Conceptual Framework under Ind AS guides standard setters,
            preparers, and users by defining objectives and principles of
            financial reporting.
          </p>
          <p>
            Financial statements aim to provide information about financial
            position, performance, and cash flows useful for economic decisions.
          </p>
          <p>
            Enhancing qualitative characteristics include comparability,
            verifiability, timeliness, and understandability.
          </p>
        </div>
      }
      charts={
        <ul className="list-disc pl-6 text-gray-700">
          <li>Objective of Financial Reporting</li>
          <li>Qualitative Characteristics</li>
          <li>Elements of Financial Statements</li>
          <li>Recognition and Measurement</li>
          <li>Presentation and Disclosure</li>
        </ul>
      }
      quiz={
  <Quiz
    timeLimitMinutes={5}
    questions={[
      {
        question: "What is the primary objective of financial reporting under Ind AS?",
        options: [
          "To calculate tax liability",
          "To provide useful information to users",
          "To detect fraud",
          "To maximize shareholder wealth",
        ],
        correctIndex: 1,
      },
      {
        question: "Which of the following is an underlying assumption of Ind AS?",
        options: [
          "Materiality",
          "Consistency",
          "Accrual basis",
          "Prudence",
        ],
        correctIndex: 2,
      },
    ]}
  />
}


      written={
  <WrittenPractice
    timeLimitMinutes={25}
    questions={[
      "Explain the objective of financial reporting under Ind AS.",
      "Discuss qualitative characteristics of useful financial information.",
    ]}
    answers={[
      "The objective of financial reporting is to provide information about the financial position, performance, and cash flows of an entity that is useful to investors, lenders, and other creditors in making economic decisions.",
      "Qualitative characteristics include relevance and faithful representation, supported by comparability, verifiability, timeliness, and understandability.",
    ]}
  />
}

audio={
  <AudioPlayer
    title="Ind AS Framework – Conceptual Overview"
    src="/audio/ind-as-framework.mp3"
  />
}


    />
  );
}
