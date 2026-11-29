/** Progress statistics derived from actual completed session records. */

export function computeStats(history) {
  const stats = {
    totalWorkouts: history.length,
    totalSets: 0,
    totalReps: 0,
    totalDurationMs: 0,
    byCategory: {},
  };
  for (const entry of history) {
    stats.totalSets += entry.totalSets;
    stats.totalReps += entry.totalReps;
    stats.totalDurationMs += entry.durationMs;
    stats.byCategory[entry.category] = (stats.byCategory[entry.category] ?? 0) + 1;
  }
  return stats;
}
