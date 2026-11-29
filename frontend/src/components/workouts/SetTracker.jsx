import { useEffect, useState } from 'react';
import { Check, Minus, Plus } from 'lucide-react';

/**
 * Records sets for the current exercise. The rep stepper defaults to the
 * exercise target; "Complete set" appends one real set record. The button
 * disables itself once all target sets are logged (no double completion).
 */
export default function SetTracker({ exercise, disabled, onCompleteSet }) {
  const [reps, setReps] = useState(exercise.targetReps);

  // Reset the stepper whenever the exercise changes.
  useEffect(() => {
    setReps(exercise.targetReps);
  }, [exercise.exerciseId, exercise.targetReps]);

  const completedSets = exercise.sets.length;
  const allSetsDone = completedSets >= exercise.targetSets;
  const adjust = (delta) => setReps((value) => Math.min(99, Math.max(1, value + delta)));

  return (
    <div>
      <div className="flex items-center gap-2" aria-label="Set progress">
        {Array.from({ length: exercise.targetSets }, (_, i) => {
          const set = exercise.sets[i];
          return (
            <span
              key={i}
              title={set ? `Set ${i + 1}: ${set.reps} reps` : `Set ${i + 1}: pending`}
              className={`flex h-9 flex-1 items-center justify-center rounded-lg text-xs font-bold transition-colors duration-300 ${
                set
                  ? 'bg-lime-accent/20 text-lime-bright ring-1 ring-lime-accent/40'
                  : i === completedSets && !allSetsDone
                    ? 'bg-charcoal-700 text-zinc-200 ring-1 ring-lime-accent/60'
                    : 'bg-charcoal-800 text-zinc-500'
              }`}
            >
              {set ? `${set.reps} reps` : `Set ${i + 1}`}
            </span>
          );
        })}
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center justify-center gap-1 rounded-xl border border-charcoal-700 bg-charcoal-800 p-1">
          <button
            type="button"
            onClick={() => adjust(-1)}
            disabled={disabled || allSetsDone || reps <= 1}
            aria-label="Decrease repetitions"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-zinc-300 transition-colors duration-200 hover:bg-charcoal-700 disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-lime-accent"
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <span
            aria-label="Repetitions for this set"
            className="w-20 text-center font-display text-xl font-bold tabular-nums text-white"
          >
            {reps} <span className="text-xs font-medium text-zinc-500">reps</span>
          </span>
          <button
            type="button"
            onClick={() => adjust(1)}
            disabled={disabled || allSetsDone || reps >= 99}
            aria-label="Increase repetitions"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-zinc-300 transition-colors duration-200 hover:bg-charcoal-700 disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-lime-accent"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onCompleteSet(reps)}
          disabled={disabled || allSetsDone}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-lime-accent px-5 py-3 text-sm font-bold text-charcoal-950 transition-colors duration-200 hover:bg-lime-bright disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-accent"
        >
          <Check className="h-4 w-4" aria-hidden="true" />
          {allSetsDone ? 'All sets completed' : `Complete set ${completedSets + 1}`}
        </button>
      </div>
    </div>
  );
}
