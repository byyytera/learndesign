export interface LearnerProgress {
  xp: number;
  completedLessons: string[];
  completedChallenges: Record<string, boolean>;
  bookmarkedWorks: string[];
  soundEnabled: boolean;
}

export const DEFAULT_PROGRESS: LearnerProgress = {
  xp: 0,
  completedLessons: [],
  completedChallenges: {},
  bookmarkedWorks: [],
  soundEnabled: true,
};

export const LEVEL_THRESHOLDS = [0, 100, 250, 450, 700, 1000, 1400, 1850, 2400, 3000];

export function calculateLevel(xp: number): {
  level: number;
  currentMinXp: number;
  nextLevelXp: number;
  progressPercent: number;
} {
  const safeXp = Math.max(0, Math.floor(xp));
  let levelIndex = 0;

  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    if (safeXp >= LEVEL_THRESHOLDS[i]) {
      levelIndex = i;
    }
  }

  const level = levelIndex + 1;
  const currentMinXp = LEVEL_THRESHOLDS[levelIndex];
  const nextLevelXp =
    levelIndex + 1 < LEVEL_THRESHOLDS.length
      ? LEVEL_THRESHOLDS[levelIndex + 1]
      : currentMinXp + 600;

  const span = Math.max(1, nextLevelXp - currentMinXp);
  const progressPercent = Math.min(
    100,
    Math.round(((safeXp - currentMinXp) / span) * 100)
  );

  return {
    level,
    currentMinXp,
    nextLevelXp,
    progressPercent,
  };
}

export function awardLessonCompletion(
  state: LearnerProgress,
  lessonId: string,
  xpReward = 40
): LearnerProgress {
  if (state.completedLessons.includes(lessonId)) {
    return state;
  }
  return {
    ...state,
    xp: state.xp + xpReward,
    completedLessons: [...state.completedLessons, lessonId],
  };
}

export function awardChallengeCompletion(
  state: LearnerProgress,
  challengeId: string,
  isCorrect: boolean,
  xpReward = 60
): LearnerProgress {
  if (!isCorrect) {
    return state;
  }
  if (state.completedChallenges[challengeId]) {
    return state;
  }
  return {
    ...state,
    xp: state.xp + xpReward,
    completedChallenges: {
      ...state.completedChallenges,
      [challengeId]: true,
    },
  };
}
