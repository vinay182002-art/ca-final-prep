"use client";

import { useAuth } from "@/context/AuthContext";

function getStorageKey(userId?: string | null) {
  if (!userId) return "completedChapters_guest";
  return `completedChapters_${userId}`;
}

export function useProgress() {
  const { user } = useAuth();
  const storageKey = getStorageKey(user?.uid);

  const getCompletedChapters = (): string[] => {
    if (typeof window === "undefined") return [];
    return JSON.parse(localStorage.getItem(storageKey) || "[]");
  };

  const isChapterCompleted = (chapterId: string): boolean => {
    return getCompletedChapters().includes(chapterId);
  };

  const markChapterCompleted = (chapterId: string) => {
    const completed = getCompletedChapters();
    if (!completed.includes(chapterId)) {
      localStorage.setItem(
        storageKey,
        JSON.stringify([...completed, chapterId])
      );
    }
  };

  return {
    getCompletedChapters,
    isChapterCompleted,
    markChapterCompleted,
  };
}
