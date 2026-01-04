"use client";

import Link from "next/link";

const subjects = [
  { slug: "fr", name: "Financial Reporting" },
  { slug: "afm", name: "Advanced Financial Management" },
  { slug: "audit", name: "Audit" },
  { slug: "dt", name: "Direct Tax" },
  { slug: "idt", name: "Indirect Tax" },
];

export default function PYQHome() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12 space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">
          PYQ / RTP / MTP
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Practice ICAI questions with structured answers and exam relevance.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {subjects.map((s) => (
          <Link
            key={s.slug}
            href={`/pyq/${s.slug}`}
            className="p-6 border rounded-xl hover:bg-gray-50
                       dark:border-gray-800 dark:hover:bg-gray-900 transition"
          >
            <h2 className="font-semibold text-lg">
              {s.name}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              PYQs, RTPs & MTPs chapter-wise
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
