"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function HomePage() {
  const { user } = useAuth();

  return (
    <>
      <main className="max-w-7xl mx-auto px-6 py-20 space-y-32">

        {/* ================= HERO ================= */}
        <section className="text-center space-y-6 fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            CA Final Smart Prep
          </h1>

          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            A focused preparation platform built for CA Final students —
            chapter-wise summaries, practice, PYQs, and progress tracking.
          </p>

          <p className="font-medium text-gray-700 dark:text-gray-300">
            Designed strictly as per ICAI syllabus · May 2026 & onwards
          </p>

          <div className="pt-4">
            {!user ? (
              <Link
                href="/login"
                className="inline-block px-8 py-4 rounded-full
                           bg-blue-600 text-white font-medium
                           hover:bg-blue-500 transition
                           shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Login & Start Preparing
              </Link>
            ) : (
              <Link
                href="/dashboard"
                className="inline-block px-8 py-4 rounded-full
                           bg-blue-600 text-white font-medium
                           hover:bg-blue-500 transition
                           shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Go to Dashboard
              </Link>
            )}
          </div>
        </section>

        {/* ================= FEATURES ================= */}
        <section className="grid md:grid-cols-4 gap-6">
          <Feature
            title="Chapter-wise Summaries"
            text="Short revision notes and detailed explanations focused on exam relevance."
          />
          <Feature
            title="Written Practice"
            text="Answer writing practice with ideal exam-time guidance."
          />
          <Feature
            title="Timed Quizzes"
            text="MCQs and objective checks to improve speed and accuracy."
          />
          <Feature
            title="Progress Tracking"
            text="Know exactly where you stand across subjects and chapters."
          />
        </section>

        {/* ================= HOW IT WORKS (PREMIUM) ================= */}
        <section className="text-center space-y-10">
          <h2 className="text-2xl font-semibold">
            How It Works
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            <FlowCard
              title="Login"
              text="Quick Google sign-in. No friction."
            />
            <FlowCard
              title="Choose"
              text="Pick subject & chapter with clarity."
            />
            <FlowCard
              title="Practice"
              text="Study, write, revise — exam-focused."
            />
            <FlowCard
              title="Track"
              text="Always know where you stand."
            />
          </div>
        </section>

        {/* ================= SUBJECTS ================= */}
        <section className="space-y-12">
          <div className="text-center">
            <h2 className="text-2xl font-semibold">
              Subjects Covered
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Complete CA Final syllabus, structured for clarity
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-6">
            <SubjectCard title="Financial Reporting" />
            <SubjectCard title="Advanced Financial Management" />
            <SubjectCard title="Audit" />
            <SubjectCard title="Direct Tax" />
            <SubjectCard title="Indirect Tax" />
          </div>
        </section>

        {/* ================= FINAL CTA ================= */}
        {!user && (
          <section className="text-center space-y-4">
            <h2 className="text-xl font-semibold">
              Start your CA Final preparation the right way.
            </h2>

            <Link
              href="/login"
              className="inline-block px-8 py-3 rounded-full
                         border border-gray-300
                         hover:bg-gray-100 dark:border-gray-700
                         dark:hover:bg-gray-800 transition"
            >
              Login with Google
            </Link>
          </section>
        )}

      </main>


    </>
  );
}

/* ================= COMPONENTS ================= */

function Feature({ title, text }: { title: string; text: string }) {
  return (
    <div className="section-card hover-lift space-y-2">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        {text}
      </p>
    </div>
  );
}

function FlowCard({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <div className="section-card hover-lift pressable fade-in-up text-center space-y-2">
      <p className="text-lg font-semibold">{title}</p>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        {text}
      </p>
    </div>
  );
}


function SubjectCard({ title }: { title: string }) {
  return (
    <div className="section-card hover-lift text-center">
      <p className="font-medium">{title}</p>
    </div>
  );
}
