"use client";

import { useAuth } from "@/context/AuthContext";

export default function ProfilePage() {
  const { user } = useAuth();

  if (!user) {
    return (
      <section className="max-w-xl mx-auto px-6 py-20 text-center">
        <p className="text-gray-600 dark:text-gray-400">
          Please login to view your profile.
        </p>
      </section>
    );
  }

  return (
    <section className="max-w-3xl mx-auto px-6 py-12 space-y-10">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold">Profile</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Manage your personal information
        </p>
      </div>

      {/* Profile Card */}
      <div className="section-card hover-lift space-y-6">

        {/* Avatar */}
        <div className="flex items-center gap-6">
          <div className="relative">
            <img
              src={user.photoURL || "/avatar.png"}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover border
                         dark:border-gray-800"
            />

            {/* Upload placeholder */}
            <button
              className="absolute -bottom-1 -right-1
                         w-8 h-8 rounded-full bg-blue-600 text-white
                         flex items-center justify-center text-sm
                         hover:bg-blue-500 transition"
              title="Change photo (coming soon)"
            >
              ✎
            </button>
          </div>

          <div>
            <h2 className="text-xl font-medium">
              {user.displayName || "CA Final Student"}
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              {user.email}
            </p>
          </div>
        </div>

        {/* Info rows */}
        <div className="grid gap-4 pt-4">

          <InfoRow label="Name" value={user.displayName || "—"} />
          <InfoRow label="Email" value={user.email || "—"} />
          <InfoRow label="Login Provider" value="Google" />
          <InfoRow label="Target Attempt" value="CA Final – May 2026" />

        </div>
      </div>

      {/* Future Enhancements */}
      <div className="section-card opacity-60">
        <h3 className="font-medium mb-1">
          Coming Soon
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Profile photo upload, study preferences, reminders, and performance insights.
        </p>
      </div>

    </section>
  );
}

/* ===== Helper ===== */

function InfoRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex justify-between items-center border-b pb-2
                    dark:border-gray-800">
      <span className="text-gray-500 text-sm">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
