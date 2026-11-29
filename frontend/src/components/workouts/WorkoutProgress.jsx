import { sessionTotals } from '../../context/workoutSessionReducer.js';

/** Overall session progress bar with sets/percentage, derived from real records. */
export default function WorkoutProgress({ session }) {
  const { completedSets, totalTargetSets, completionPct } = sessionTotals(session);

  return (
    <div>
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-semibold text-zinc-300">
          {completedSets}/{totalTargetSets} sets
        </span>
        <span className="font-display font-bold text-lime-bright">{completionPct}%</span>
      </div>
      <div
        role="progressbar"
        aria-label="Workout completion"
        aria-valuenow={completionPct}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-2 h-2 overflow-hidden rounded-full bg-charcoal-700"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-lime-dim to-lime-accent transition-all duration-500"
          style={{ width: `${completionPct}%` }}
        />
      </div>
    </div>
  );
}
