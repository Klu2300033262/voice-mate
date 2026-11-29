import { formatDateTime, formatDuration } from '../../utils/format.js';

export default function SessionHistoryList({ history }) {
  return (
    <section aria-label="Workout history" className="rounded-2xl border border-charcoal-700 bg-charcoal-900/80 p-6">
      <h2 className="font-display text-base font-semibold text-white">Recent sessions</h2>
      <ul className="mt-4 divide-y divide-charcoal-800">
        {history.map((entry) => (
          <li key={entry.id} className="flex items-center justify-between gap-4 py-3">
            <div>
              <p className="text-sm font-semibold text-zinc-100">{entry.workoutName}</p>
              <p className="text-xs text-zinc-500">
                {formatDateTime(entry.completedAt)} · {entry.category}
              </p>
            </div>
            <div className="text-right text-xs text-zinc-400">
              <p>
                {entry.totalSets} sets · {entry.totalReps} reps
              </p>
              <p className="text-zinc-500">
                {formatDuration(entry.durationMs)} · {entry.completionPct}% complete
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
