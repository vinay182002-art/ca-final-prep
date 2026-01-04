"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-12">

        {/* BRAND */}
        <div className="space-y-3">
          <h3 className="font-semibold text-lg">CA Final Smart Prep</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 max-w-xs">
            Built for serious CA Final aspirants. Calm. Focused. Exam-first.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="space-y-3">
          <h4 className="font-medium">Quick Links</h4>
          <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <li><Link href="/subjects" className="hover:text-blue-500">Subjects</Link></li>
            <li><Link href="/dashboard" className="hover:text-blue-500">Dashboard</Link></li>
            <li><Link href="/settings" className="hover:text-blue-500">Settings</Link></li>
          </ul>
        </div>

        {/* VISION */}
        <div className="space-y-3">
          <h4 className="font-medium">Vision</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            One platform. One plan. No noise.  
            Just preparation that works.
          </p>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-gray-200 dark:border-gray-800 py-6 text-center text-sm text-gray-500">
        © 2026 CA Final Smart Prep. All rights reserved.
      </div>
    </footer>
  );
}
