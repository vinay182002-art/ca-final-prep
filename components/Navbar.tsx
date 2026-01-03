"use client";

import Link from "next/link";
import LoginButton from "@/components/LoginButton";
import { useTheme } from "@/context/ThemeContext";

export default function Navbar() {
    const { theme, toggleTheme } = useTheme();

  return (
    <header className="border-b border-gray-200">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <span className="font-bold text-lg">
          CA Final Smart Prep
        </span>

        <div className="flex items-center gap-6">
          <Link href="/">Home</Link>
          <Link href="/subjects">Subjects</Link>
          <Link href="/dashboard">Dashboard</Link>

          <div className="min-w-[220px] flex justify-end">
            <LoginButton />
           
           
            <button
  onClick={toggleTheme}
  className="text-sm px-3 py-1 rounded-md border
             dark:border-gray-700 dark:text-gray-200"
>
  {theme === "light" ? "🌙 Dark" : "☀️ Light"}
</button>
          </div>
        </div>
      </nav>
    </header>
  );
}
