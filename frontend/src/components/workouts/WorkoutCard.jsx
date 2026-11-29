import { Link } from 'react-router-dom';
import { ChevronRight, Dumbbell } from 'lucide-react';

export default function WorkoutCard({ workout }) {
  const totalSets = workout.exercises.reduce((sum, exercise) => sum + exercise.targetSets, 0);

  return (
    <Link
      to={`/workouts/${workout.id}`}
      className="group block rounded-2xl border border-charcoal-700 bg-charcoal-900/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-lime-accent/40 hover:bg-charcoal-800 focus-visible:outline-2 focus-visible:outline-lime-accent"
    >
      <div className="flex items-start justify-between">
        <span
          aria-hidden="true"
          className="flex h-12 w-12 items-center justify-center rounded-xl bg-lime-accent/10 text-lime-accent ring-1 ring-lime-accent/25 transition-colors duration-300 group-hover:bg-lime-accent/20"
        >
          <Dumbbell className="h-6 w-6" />
        </span>
        <ChevronRight
          className="h-5 w-5 text-zinc-600 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-lime-accent"
          aria-hidden="true"
        />
      </div>
      <h3 className="font-display mt-4 text-lg font-semibold text-white">{workout.name}</h3>
      <p className="mt-1 text-sm text-zinc-400">{workout.tagline}</p>
      <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-lime-dim">
        {workout.exercises.length} exercises · {totalSets} sets
      </p>
    </Link>
  );
}
