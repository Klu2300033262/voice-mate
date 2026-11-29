import { Link } from 'react-router-dom';
import { Trophy, Clock, Repeat, Layers } from 'lucide-react';
import { sessionTotals } from '../../context/workoutSessionReducer.js';
import { formatDuration } from '../../utils/format.js';

/** Summary of a just-finished session, computed entirely from recorded sets. */
export default function WorkoutSummary({ session, onDismiss }) {
  const totals = sessionTotals(session);

  const stats = [
    { label: 'Duration', value: formatDuration(session.accumulatedMs), icon: Clock },
    { label: 'Sets completed', value: `${totals.completedSets}/${totals.totalTargetSets}`, icon: Layers },
    { label: 'Total reps', value: totals.totalReps, icon: Repeat },
    { label: 'Completion', value: `${totals.completionPct}%`, icon: Trophy },
  ];

  return (
    <section aria-label="Workout summary" className="mx-auto max-w-2xl">
      <div className="rounded-2xl border border-lime-accent/30 bg-charcoal-900 p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-lime-accent/15 text-lime-accent ring-1 ring-lime-accent/40"
          >
            <Trophy className="h-6 w-6" />
          </span>
          <div>
            <h1 className="font-display text-2xl font-bold text-white">Workout complete</h1>
            <p className="text-sm text-zinc-400">{session.workoutName}</p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map(({ label, value, icon: Icon }) => (
            <div key={label} className="rounded-xl bg-charcoal-800 p-4 text-center">
              <Icon className="mx-auto h-5 w-5 text-lime-accent" aria-hidden="true" />
              <dd className="font-display mt-2 text-xl font-bold text-white">{value}</dd>
              <dt className="mt-0.5 text-[11px] uppercase tracking-wider text-zinc-500">{label}</dt>
            </div>
          ))}
        </dl>

        <h2 className="font-display mt-7 text-sm font-semibold uppercase tracking-wider text-zinc-400">
          Exercise breakdown
        </h2>
        <ul className="mt-3 space-y-2">
          {session.exercises.map((exercise) => (
            <li
              key={exercise.exerciseId}
              className="flex items-center justify-between rounded-xl bg-charcoal-800/70 px-4 py-3 text-sm"
            >
              <span className="font-medium text-zinc-200">{exercise.name}</span>
              <span className="text-zinc-400">
                {exercise.sets.length}/{exercise.targetSets} sets ·{' '}
                {exercise.sets.reduce((sum, set) => sum + set.reps, 0)} reps
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-col gap-2 sm:flex-row">
          <Link
            to="/"
            onClick={onDismiss}
            className="flex-1 rounded-xl bg-lime-accent px-5 py-3 text-center text-sm font-bold text-charcoal-950 transition-colors duration-200 hover:bg-lime-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-accent"
          >
            Back to dashboard
          </Link>
          <Link
            to="/progress"
            onClick={onDismiss}
            className="flex-1 rounded-xl bg-charcoal-800 px-5 py-3 text-center text-sm font-semibold text-zinc-200 transition-colors duration-200 hover:bg-charcoal-700 focus-visible:outline-2 focus-visible:outline-lime-accent"
          >
            View progress
          </Link>
        </div>
      </div>
    </section>
  );
}
