"use client";

import Link from "next/link";
import { useProgress } from "@/hooks/useProgress";

/* ========= FR CHAPTER LIST ========= */
const FR_CHAPTERS = [
  {
    id: "ind-as-framework",
    title: "Framework for Preparation & Presentation of Financial Statements",
  },
  {
    id: "ind-as-1",
    title: "Ind AS 1 – Presentation of Financial Statements",
  },
  {
    id: "ind-as-2",
    title: "Ind AS 2 – Inventories",
  },
  {
    id: "ind-as-7",
    title: "Ind AS 7 – Statement of Cash Flows",
  },
  {
    id: "ind-as-8",
    title: "Ind AS 8 – Accounting Policies, Changes & Errors",
  },
  {
    id: "ind-as-10",
    title: "Ind AS 10 – Events after Reporting Period",
  },
  {
    id: "ind-as-12",
    title: "Ind AS 12 – Income Taxes",
  },
  {
    id: "ind-as-16",
    title: "Ind AS 16 – Property, Plant & Equipment",
  },
  {
    id: "ind-as-19",
    title: "Ind AS 19 – Employee Benefits",
  },
  {
    id: "ind-as-20",
    title: "Ind AS 20 – Government Grants",
  },
  {
    id: "ind-as-21",
    title: "Ind AS 21 – Foreign Exchange",
  },
  {
    id: "ind-as-23",
    title: "Ind AS 23 – Borrowing Costs",
  },
  {
    id: "ind-as-24",
    title: "Ind AS 24 – Related Party Disclosures",
  },
  {
    id: "financial-instruments",
    title: "Financial Instruments (Ind AS 32, 107, 109)",
  },
  {
    id: "ind-as-33",
    title: "Ind AS 33 – Earnings Per Share",
  },
  {
    id: "ind-as-36",
    title: "Ind AS 36 – Impairment of Assets",
  },
  {
    id: "ind-as-37",
    title: "Ind AS 37 – Provisions & Contingencies",
  },
  {
    id: "ind-as-38",
    title: "Ind AS 38 – Intangible Assets",
  },
  {
    id: "ind-as-40",
    title: "Ind AS 40 – Investment Property",
  },
  {
    id: "business-combinations",
    title: "Ind AS 103 – Business Combinations",
  },
  {
    id: "consolidation",
    title: "Consolidated Financial Statements",
  },
  {
    id: "carve-outs",
    title: "Ind AS Carve-outs & IFRS Differences",
  },
];

/* ========= CHAPTER ITEM ========= */
function ChapterItem({
  id,
  title,
}: {
  id: string;
  title: string;
}) {
  const { isChapterCompleted } = useProgress();
  const completed = isChapterCompleted(id);

  return (
    <Link
      href={`/subjects/fr/${id}`}
      className="flex justify-between items-center
                 section-card hover-lift pressable"
    >
      <span className="font-medium">{title}</span>
      {completed && (
        <span className="text-green-500 font-semibold">✓</span>
      )}
    </Link>
  );
}

/* ========= PAGE ========= */
export default function FRPage() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-12 space-y-6">
      <h1 className="text-2xl font-bold">
        Financial Reporting (FR)
      </h1>

      <div className="space-y-3">
        {FR_CHAPTERS.map((chapter) => (
          <ChapterItem
            key={chapter.id}
            id={chapter.id}
            title={chapter.title}
          />
        ))}
      </div>
    </section>
  );
}
