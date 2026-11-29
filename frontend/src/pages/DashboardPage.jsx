import { Link } from 'react-router-dom';
import { ChevronRight, Dumbbell } from 'lucide-react';
import { WORKOUTS } from '../data/workouts.js';
import { getGreeting } from '../utils/format.js';
import { useWorkoutSession } from '../context/WorkoutSessionContext.jsx';
import BackendStatus from '../components/BackendStatus.jsx';
import CurrentSessionCard from '../components/dashboard/CurrentSessionCard.jsx';
import RecentActivity from '../components/dashboard/RecentActivity.jsx';
import MicrophoneButton from '../components/voice/MicrophoneButton.jsx';

export default function DashboardPage() {
  const { history } = useWorkoutSession();

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            {getGreeting()}, ready to train?
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            {history.length > 0
              ? `You have completed ${history.length} ${history.length === 1 ? 'workout' : 'workouts'} so far. Keep it up!`
              : 'Start your first workout to begin tracking progress.'}
          </p>
        </div>
        <BackendStatus />
      </header>

      <CurrentSessionCard />

      <section aria-label="Workout shortcuts">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-semibold text-white">Quick start</h2>
          <Link
            to="/workouts"
            className="flex items-center gap-1 text-sm font-medium text-lime-dim transition-colors hover:text-lime-bright focus-visible:outline-2 focus-visible:outline-lime-accent"
          >
            All workouts <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {WORKOUTS.map((workout) => (
            <Link
              key={workout.id}
              to={`/workouts/${workout.id}`}
              className="group flex items-center gap-3 rounded-2xl border border-charcoal-700 bg-charcoal-900/80 p-4 transition-all duration-300 hover:border-lime-accent/40 hover:bg-charcoal-800 focus-visible:outline-2 focus-visible:outline-lime-accent"
            >
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime-accent/10 text-lime-accent ring-1 ring-lime-accent/25"
              >
                <Dumbbell className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-zinc-100">{workout.name}</p>
                <p className="text-xs text-zinc-500">{workout.exercises.length} exercises</p>
              </div>
              <ChevronRight
                className="ml-auto h-4 w-4 text-zinc-600 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-lime-accent"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>

      <RecentActivity />

      <MicrophoneButton />
    </div>
  );
}
