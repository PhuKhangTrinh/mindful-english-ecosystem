import { StudyStreakData } from "@/types";

export function toLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function addDays(date: Date, delta: number): Date {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + delta);
  return copy;
}

export interface ComputedStreakSummary {
  currentStreak: number;
  longestStreak: number;
  todayCompleted: boolean;
  weekDays: {
    date: string;
    label: string;
    completed: boolean;
    isToday: boolean;
  }[];
}

export function computeStreakSummary(
  streak?: StudyStreakData,
  now: Date = new Date()
): ComputedStreakSummary {
  const completedSet = new Set(streak?.completedDates ?? []);
  const todayKey = toLocalDateKey(now);
  const yesterdayKey = toLocalDateKey(addDays(now, -1));
  const todayCompleted = completedSet.has(todayKey);

  // Calculate current consecutive streak ending today or yesterday
  let currentStreak = 0;
  let cursor = todayCompleted
    ? now
    : completedSet.has(yesterdayKey)
      ? addDays(now, -1)
      : null;

  if (cursor) {
    while (completedSet.has(toLocalDateKey(cursor))) {
      currentStreak += 1;
      cursor = addDays(cursor, -1);
    }
  }

  // Compute Monday -> Sunday of current week
  const dayOfWeek = now.getDay(); // 0=Sun, 1=Mon, ...
  const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  const monday = addDays(now, diffToMonday);
  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const weekDays = labels.map((label, idx) => {
    const d = addDays(monday, idx);
    const key = toLocalDateKey(d);
    return {
      date: key,
      label,
      completed: completedSet.has(key),
      isToday: key === todayKey,
    };
  });

  const longestStreak = Math.max(streak?.longestStreak ?? 0, currentStreak);

  return {
    currentStreak,
    longestStreak,
    todayCompleted,
    weekDays,
  };
}

export function markTodayStudied(
  prev?: StudyStreakData,
  now: Date = new Date()
): StudyStreakData {
  const todayKey = toLocalDateKey(now);
  const existing = prev?.completedDates ?? [];
  const nextDates = existing.includes(todayKey)
    ? existing
    : [...existing, todayKey];

  const summary = computeStreakSummary(
    { completedDates: nextDates, longestStreak: prev?.longestStreak ?? 0 },
    now
  );

  return {
    completedDates: nextDates,
    longestStreak: Math.max(prev?.longestStreak ?? 0, summary.currentStreak),
  };
}
