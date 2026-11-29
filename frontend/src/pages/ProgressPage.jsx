import { BarChart3, Clock, Dumbbell, Layers, Repeat } from 'lucide-react';
import { useWorkoutSession } from '../context/WorkoutSessionContext.jsx';
import { computeStats } from '../utils/stats.js';
import { formatDuration } from '../utils/format.js';
import StatCard from '../components/progress/StatCard.jsx';
import CategoryDistribution from '../components/progress/CategoryDistribution.jsx';
import SessionHistoryList from '../components/progress/SessionHistoryList.jsx';

export default function ProgressPage() {
  const { history } = useWorkoutSession();
  const stats = computeStats(history);

  return (
    <div>
      <header>
        <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">Progress</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Statistics calculated from your completed workout sessions on this device.
        </p>
      </header>

      {history.length === 0 ? (
        <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-charcoal-700 bg-charcoal-900/50 px-6 py-14 text-center">
          <BarChart3 className="h-8 w-8 text-zinc-600" aria-hidden="true" />
          <h2 className="font-display text-lg font-semibold text-white">No progress yet</h2>
          <p className="max-w-sm text-sm text-zinc-500">
            Complete your first workout and your statistics — total sets, reps, and training time —
            will show up here.
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatCard icon={Dumbbell} label="Workouts" value={stats.totalWorkouts} />
            <StatCard icon={Layers} label="Sets completed" value={stats.totalSets} />
            <StatCard icon={Repeat} label="Total reps" value={stats.totalReps} />
            <StatCard icon={Clock} label="Training time" value={formatDuration(stats.totalDurationMs)} />
          </div>

          <CategoryDistribution byCategory={stats.byCategory} total={stats.totalWorkouts} />

          <SessionHistoryList history={history} />
        </div>
      )}
    </div>
  );
}
