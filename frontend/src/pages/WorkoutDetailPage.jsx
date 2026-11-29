import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Play, TriangleAlert } from 'lucide-react';
import { getWorkoutById } from '../data/workouts.js';
import { useWorkoutSession } from '../context/WorkoutSessionContext.jsx';
import ExerciseCard from '../components/workouts/ExerciseCard.jsx';

export default function WorkoutDetailPage() {
  const { workoutId } = useParams();
  const navigate = useNavigate();
  const { session, startWorkout } = useWorkoutSession();
  const workout = getWorkoutById(workoutId);

  if (!workout) {
    return (
      <div className="rounded-2xl border border-charcoal-700 bg-charcoal-900/80 p-8 text-center">
        <p className="text-zinc-300">That workout does not exist.</p>
        <Link
          to="/workouts"
          className="mt-4 inline-block text-sm font-semibold text-lime-dim hover:text-lime-bright"
        >
          Back to workouts
        </Link>
      </div>
    );
  }

  const hasLiveSession = session && session.status !== 'completed';

  const handleStart = () => {
    if (hasLiveSession) return;
    startWorkout(workout);
    navigate('/workout');
  };

  return (
    <div>
      <Link
        to="/workouts"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-400 transition-colors hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-lime-accent"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All workouts
      </Link>

      <header className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-lime-dim">
            {workout.category}
          </p>
          <h1 className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl">
            {workout.name}
          </h1>
          <p className="mt-1 text-sm text-zinc-400">{workout.tagline}</p>
        </div>
        <button
          type="button"
          onClick={handleStart}
          disabled={hasLiveSession}
          className="flex items-center gap-2 rounded-xl bg-lime-accent px-5 py-3 text-sm font-bold text-charcoal-950 transition-colors duration-200 hover:bg-lime-bright disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-accent"
        >
          <Play className="h-4 w-4" aria-hidden="true" /> Start workout
        </button>
      </header>

      {hasLiveSession && (
        <p className="mt-4 flex items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-300">
          <TriangleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
          A session is already in progress.{' '}
          <Link to="/workout" className="font-semibold underline hover:text-amber-200">
            Continue it
          </Link>{' '}
          or finish it before starting a new workout.
        </p>
      )}

      <div className="mt-6 space-y-3">
        {workout.exercises.map((exercise, index) => (
          <ExerciseCard key={exercise.id} exercise={exercise} index={index} />
        ))}
      </div>
    </div>
  );
}
