import { Link } from 'react-router-dom';
import { Activity, Play } from 'lucide-react';
import { useWorkoutSession } from '../../context/WorkoutSessionContext.jsx';
import { sessionTotals } from '../../context/workoutSessionReducer.js';
import WorkoutProgress from '../workouts/WorkoutProgress.jsx';

/** Shows the live session (if any) with a resume shortcut. */
export default function CurrentSessionCard() {
  const { session } = useWorkoutSession();

  if (!session || session.status === 'completed') {
    return (
      <section
        aria-label="Current workout status"
        className="rounded-2xl border border-charcoal-700 bg-charcoal-900/80 p-6"
      >
        <div className="flex items-center gap-3">
          <Activity className="h-5 w-5 text-zinc-500" aria-hidden="true" />
          <h2 className="font-display text-base font-semibold text-white">No active workout</h2>
        </div>
        <p className="mt-2 text-sm text-zinc-400">
          Pick a workout below or browse the full library to get moving.
        </p>
      </section>
    );
  }

  const exercise = session.exercises[session.currentExerciseIndex];
  const totals = sessionTotals(session);

  return (
    <section
      aria-label="Current workout status"
      className="rounded-2xl border border-lime-accent/30 bg-charcoal-900 p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-lime-dim">
            {session.status === 'paused' ? 'Paused session' : 'Workout in progress'}
          </p>
          <h2 className="font-display mt-1 text-lg font-bold text-white">{session.workoutName}</h2>
          <p className="mt-0.5 text-sm text-zinc-400">
            Current exercise: <span className="text-zinc-200">{exercise.name}</span> ·{' '}
            {totals.completedSets}/{totals.totalTargetSets} sets done
          </p>
        </div>
        <Link
          to="/workout"
          className="flex items-center gap-2 rounded-xl bg-lime-accent px-4 py-2.5 text-sm font-bold text-charcoal-950 transition-colors duration-200 hover:bg-lime-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-accent"
        >
          <Play className="h-4 w-4" aria-hidden="true" />
          {session.status === 'paused' ? 'Resume' : 'Continue'}
        </Link>
      </div>
      <div className="mt-4">
        <WorkoutProgress session={session} />
      </div>
    </section>
  );
}
