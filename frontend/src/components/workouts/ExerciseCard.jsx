export default function ExerciseCard({ exercise, index }) {
  return (
    <article className="flex gap-4 rounded-2xl border border-charcoal-700 bg-charcoal-900/80 p-5">
      <span
        aria-hidden="true"
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-charcoal-800 font-display text-sm font-bold text-lime-accent"
      >
        {index + 1}
      </span>
      <div>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="font-display text-base font-semibold text-white">{exercise.name}</h3>
          <span className="text-xs font-semibold uppercase tracking-wider text-lime-dim">
            {exercise.targetSets} sets × {exercise.targetReps} reps
          </span>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{exercise.instructions}</p>
      </div>
    </article>
  );
}
