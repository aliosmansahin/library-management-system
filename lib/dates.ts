const DAY_MS = 24 * 60 * 60 * 1000;

function startOfDay(date: Date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

/** İade tarihine kalan gün sayısı. Negatifse gecikme gün sayısını ifade eder. */
export function remainingDays(dueDate: Date): number {
  const diff = startOfDay(dueDate).getTime() - startOfDay(new Date()).getTime();
  return Math.round(diff / DAY_MS);
}

/** Bir tarihten bugüne kadar geçen gün sayısı (kitabın kütüphanede kaldığı süre). */
export function daysSince(date: Date): number {
  const diff = startOfDay(new Date()).getTime() - startOfDay(date).getTime();
  return Math.max(0, Math.round(diff / DAY_MS));
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}
