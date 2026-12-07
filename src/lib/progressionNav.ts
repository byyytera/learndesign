export interface OrderedItemRef {
  id: string;
}

export function getNextLessonId<T extends OrderedItemRef>(
  lessons: readonly T[],
  currentLessonId: string
): string | null {
  const idx = lessons.findIndex((item) => item.id === currentLessonId);
  if (idx === -1 || idx + 1 >= lessons.length) return null;
  return lessons[idx + 1].id;
}

export function getPrevLessonId<T extends OrderedItemRef>(
  lessons: readonly T[],
  currentLessonId: string
): string | null {
  const idx = lessons.findIndex((item) => item.id === currentLessonId);
  if (idx <= 0) return null;
  return lessons[idx - 1].id;
}

export function getNextChallengeIndex(total: number, currentIdx: number): number | null {
  if (total <= 0 || currentIdx < 0 || currentIdx + 1 >= total) return null;
  return currentIdx + 1;
}

export function getPrevChallengeIndex(total: number, currentIdx: number): number | null {
  if (total <= 0 || currentIdx <= 0) return null;
  return currentIdx - 1;
}
