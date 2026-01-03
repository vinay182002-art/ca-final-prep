export default function SubjectsPage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">
        CA Final Subjects
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <SubjectCard title="Financial Reporting (FR)" link="/subjects/fr" />
        <SubjectCard title="Advanced Financial Management (AFM)" link="/subjects/afm" />
        <SubjectCard title="Audit" link="/subjects/audit" />
        <SubjectCard title="Direct Tax (DT)" link="/subjects/dt" />
        <SubjectCard title="Indirect Tax (IDT)" link="/subjects/idt" />
      </div>
    </section>
  );
}

function SubjectCard({
  title,
  link,
}: {
  title: string;
  link: string;
}) {
  return (
    <a
      href={link}
      className="block border border-gray-200 rounded-xl p-6 hover:shadow-md transition"
    >
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-sm text-gray-600 mt-2">
        View chapters and start preparation
      </p>
    </a>
  );
}