import { History } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useWorkoutSession } from '../../context/WorkoutSessionContext.jsx';
import { formatDateTime, formatDuration } from '../../utils/format.js';

/** Last few completed sessions from real local history; honest empty state. */
export default function RecentActivity() {
  const { history } = useWorkoutSession();
  const recent = history.slice(0, 3);

  return (
    <section aria-label="Recent activity">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-base font-semibold text-white">Recent activity</h2>
        {history.length > 0 && (
          <Link
            to="/progress"
            className="text-sm font-medium text-lime-dim transition-colors hover:text-lime-bright focus-visible:outline-2 focus-visible:outline-lime-accent"
          >
            View all
          </Link>
        )}
      </div>

      {recent.length === 0 ? (
        <div className="mt-3 flex flex-col items-center gap-2 rounded-2xl border border-dashed border-charcoal-700 bg-charcoal-900/50 px-6 py-8 text-center">
          <History className="h-6 w-6 text-zinc-600" aria-hidden="true" />
          <p className="text-sm text-zinc-500">
            No workouts completed yet. Your finished sessions will appear here.
          </p>
        </div>
      ) : (
        <ul className="mt-3 space-y-2">
          {recent.map((entry) => (
            <li
              key={entry.id}
              className="flex items-center justify-between rounded-xl border border-charcoal-700 bg-charcoal-900/80 px-4 py-3"
            >
              <div>
                <p className="text-sm font-semibold text-zinc-100">{entry.workoutName}</p>
                <p className="text-xs text-zinc-500">{formatDateTime(entry.completedAt)}</p>
              </div>
              <p className="text-right text-xs text-zinc-400">
                {entry.totalSets} sets · {entry.totalReps} reps
                <span className="block text-zinc-500">{formatDuration(entry.durationMs)}</span>
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
