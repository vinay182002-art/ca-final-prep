"use client";

type ChartProps = {
  label: string;
  value: number;
  color: string;
};

function Bar({ label, value, color }: ChartProps) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span>{label}</span>
        <span>{value}%</span>
      </div>

      <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-3">
        <div
          className={`${color} h-3 rounded-full transition-all duration-700`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export default function ProgressCharts({
  chapterProgress,
  pyqProgress,
}: {
  chapterProgress: number;
  pyqProgress: number;
}) {
  return (
    <div className="section-card hover-lift">
      <h2 className="section-title mb-4">📈 Visual Progress</h2>

      <div className="space-y-4">
        <Bar
          label="Chapters Completed"
          value={chapterProgress}
          color="bg-green-600"
        />

        <Bar
          label="PYQs Attempted"
          value={pyqProgress}
          color="bg-blue-600"
        />
      </div>
    </div>
  );
}
