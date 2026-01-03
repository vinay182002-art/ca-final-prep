export default function Home() {
  return (
    <main className="min-h-screen bg-white px-6 py-12">
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          CA Final Smart Prep Platform
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          A structured, distraction-free preparation system designed to help
          CA Final students complete the syllabus, practice effectively, and
          build exam confidence — without overwhelm.
        </p>
      </section>

      {/* Purpose Section */}
      <section className="max-w-5xl mx-auto mt-16">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          Why this platform exists
        </h2>
        <p className="text-gray-700 leading-relaxed">
          CA Final preparation is not about intelligence — it is about
          structure, repetition, and discipline. This platform is built to
          break every subject into chapters, chapters into clear concepts, and
          concepts into exam-oriented practice. Everything here is designed
          to save time, reduce anxiety, and improve output in the exam hall.
        </p>
      </section>

      {/* Subjects Section */}
      <section className="max-w-5xl mx-auto mt-20">
        <h2 className="text-2xl font-semibold text-gray-900 mb-8">
          CA Final Subjects
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <SubjectCard
            title="Financial Reporting (FR)"
            description="Ind AS, consolidation, and core accounting logic."
          />
          <SubjectCard
            title="Advanced Financial Management (AFM)"
            description="Valuation, risk management, and strategic finance."
          />
          <SubjectCard
            title="Audit"
            description="Standards on Auditing, reporting, and professional judgement."
          />
          <SubjectCard
            title="Direct Tax (DT)"
            description="Income tax law with practical exam application."
          />
          <SubjectCard
            title="Indirect Tax (IDT)"
            description="GST concepts, compliance, and case-based learning."
          />
        </div>
      </section>
    </main>
  );
}

function SubjectCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition">
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        {title}
      </h3>
      <p className="text-sm text-gray-600">
        {description}
      </p>
    </div>
  );
}