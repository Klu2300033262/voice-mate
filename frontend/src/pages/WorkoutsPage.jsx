import { WORKOUTS } from '../data/workouts.js';
import WorkoutCard from '../components/workouts/WorkoutCard.jsx';

export default function WorkoutsPage() {
  return (
    <div>
      <header>
        <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">Workouts</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Choose a category to view its exercises and start a session.
        </p>
      </header>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {WORKOUTS.map((workout) => (
          <WorkoutCard key={workout.id} workout={workout} />
        ))}
      </div>
    </div>
  );
}
