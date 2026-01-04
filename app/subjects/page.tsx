import Link from "next/link";

export default function SubjectsPage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12 space-y-8 fade-in">

      <div>
        <h1 className="section-title text-3xl">
          Subjects
        </h1>
        <p className="subtle-text mt-1">
          Choose a subject to start your preparation
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <Link
          href="/subjects/fr"
          className="section-card hover-lift pressable"
        >
          <h2 className="section-title">📘 Financial Reporting</h2>
          <p className="subtle-text mt-1">
            Ind AS, consolidation, financial instruments & more
          </p>
        </Link>

        <div className="section-card opacity-50">
          <h2 className="section-title">📊 Strategic Financial Management</h2>
          <p className="subtle-text mt-1">Coming soon</p>
        </div>

        <div className="section-card opacity-50">
          <h2 className="section-title">🧾 Advanced Auditing</h2>
          <p className="subtle-text mt-1">Coming soon</p>
        </div>

        <div className="section-card opacity-50">
          <h2 className="section-title">💰 Direct Tax</h2>
          <p className="subtle-text mt-1">Coming soon</p>
        </div>

        <div className="section-card opacity-50">
          <h2 className="section-title">🌍 Indirect Tax</h2>
          <p className="subtle-text mt-1">Coming soon</p>
        </div>

      </div>
    </section>
  );
}
