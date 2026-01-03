"use client";

import Link from "next/link";
import { useProgress } from "@/hooks/useProgress";

type ChapterItemProps = {
  id: string;
  title: string;
  link: string;
};

function ChapterItem({ id, title, link }: ChapterItemProps) {
  const { isChapterCompleted } = useProgress();

  const completed = isChapterCompleted(id);

  return (
    <Link
      href={link}
      className="flex justify-between items-center p-4 border rounded-md hover:bg-gray-50"
    >
      <span>{title}</span>
      {completed && <span className="text-green-600">✓</span>}
    </Link>
  );
}

export default function FRPage() {
  const { isChapterCompleted } = useProgress();

  return (
    <section className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold mb-6">
        Financial Reporting (FR)
      </h1>

      <div className="space-y-4">
        <ChapterItem
          id="ind-as-framework"
          title="Ind AS Framework"
          link="/subjects/fr/ind-as-framework"
        />
      </div>
    </section>
  );
}
