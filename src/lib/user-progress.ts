"use client";

export interface UserProgress {
  xp: number;
  streakDays: number;
  awardedAssessments: string[];
}

const STORAGE_KEY = "equix-user-progress-v1";

const DEFAULT_PROGRESS: UserProgress = {
  xp: 1240,
  streakDays: 18,
  awardedAssessments: [],
};

function isBrowser() {
  return typeof window !== "undefined";
}

function normalizeProgress(value: unknown): UserProgress {
  const raw = (value ?? {}) as Partial<UserProgress>;

  return {
    xp: typeof raw.xp === "number" ? raw.xp : DEFAULT_PROGRESS.xp,
    streakDays: typeof raw.streakDays === "number" ? raw.streakDays : DEFAULT_PROGRESS.streakDays,
    awardedAssessments: Array.isArray(raw.awardedAssessments)
      ? raw.awardedAssessments.filter((item): item is string => typeof item === "string")
      : [],
  };
}

export function readUserProgress(): UserProgress {
  if (!isBrowser()) {
    return DEFAULT_PROGRESS;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_PROGRESS;
    }

    return normalizeProgress(JSON.parse(raw));
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function writeUserProgress(progress: UserProgress) {
  if (!isBrowser()) {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  window.dispatchEvent(new Event("equix-progress-updated"));
}

export function awardAssessmentXp(assessmentId: string, xp = 60) {
  const progress = readUserProgress();
  if (progress.awardedAssessments.includes(assessmentId)) {
    return progress;
  }

  const nextProgress: UserProgress = {
    ...progress,
    xp: progress.xp + xp,
    awardedAssessments: [...progress.awardedAssessments, assessmentId],
  };

  writeUserProgress(nextProgress);
  return nextProgress;
}

export function subscribeUserProgress(listener: () => void) {
  if (!isBrowser()) {
    return () => {};
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      listener();
    }
  };

  const handleCustomEvent = () => listener();

  window.addEventListener("storage", handleStorage);
  window.addEventListener("equix-progress-updated", handleCustomEvent as EventListener);

  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener("equix-progress-updated", handleCustomEvent as EventListener);
  };
}

export function seedUserProgress() {
  if (!isBrowser()) {
    return DEFAULT_PROGRESS;
  }

  const existing = window.localStorage.getItem(STORAGE_KEY);
  if (!existing) {
    writeUserProgress(DEFAULT_PROGRESS);
    return DEFAULT_PROGRESS;
  }

  return readUserProgress();
}
