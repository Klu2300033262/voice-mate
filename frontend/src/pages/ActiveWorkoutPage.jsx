import { Link } from 'react-router-dom';
import { ArrowRight, CheckCheck, ChevronRight, Clock, Dumbbell, Pause, Play, Square } from 'lucide-react';
import { useWorkoutSession } from '../context/WorkoutSessionContext.jsx';
import { elapsedMs } from '../context/workoutSessionReducer.js';
import useNow from '../hooks/useNow.js';
import { formatDuration } from '../utils/format.js';
import WorkoutProgress from '../components/workouts/WorkoutProgress.jsx';
import SetTracker from '../components/workouts/SetTracker.jsx';
import WorkoutSummary from '../components/workouts/WorkoutSummary.jsx';
import RestTimer from '../components/timer/RestTimer.jsx';
import MicrophoneButton from '../components/voice/MicrophoneButton.jsx';

export default function ActiveWorkoutPage() {
  const {
    session,
    recordSet,
    nextExercise,
    pauseSession,
    resumeSession,
    finishSession,
    discardSession,
  } = useWorkoutSession();
  const isActive = session?.status === 'active';
  const now = useNow(1000, isActive);

  if (!session) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-dashed border-charcoal-700 bg-charcoal-900/50 p-10 text-center">
        <Dumbbell className="mx-auto h-8 w-8 text-zinc-600" aria-hidden="true" />
        <h1 className="font-display mt-4 text-xl font-bold text-white">No active workout</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Choose a workout from the library to start a session.
        </p>
        <Link
          to="/workouts"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-lime-accent px-5 py-3 text-sm font-bold text-charcoal-950 transition-colors duration-200 hover:bg-lime-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-accent"
        >
          Browse workouts <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    );
  }

  if (session.status === 'completed') {
    return <WorkoutSummary session={session} onDismiss={discardSession} />;
  }

  const paused = session.status === 'paused';
  const exercise = session.exercises[session.currentExerciseIndex];
  const isLastExercise = session.currentExerciseIndex === session.exercises.length - 1;
  const next = isLastExercise ? null : session.exercises[session.currentExerciseIndex + 1];
  const duration = elapsedMs(session, now);

  return (
    <div className="space-y-5">
      <header className="rounded-2xl border border-charcoal-700 bg-charcoal-900/80 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-lime-dim">
              {paused ? 'Paused' : 'In progress'}
            </p>
            <h1 className="font-display mt-0.5 text-xl font-bold text-white sm:text-2xl">
              {session.workoutName}
            </h1>
          </div>
          <p className="flex items-center gap-2 rounded-xl bg-charcoal-800 px-3.5 py-2 font-display text-lg font-bold tabular-nums text-white">
            <Clock className="h-4 w-4 text-lime-accent" aria-hidden="true" />
            {formatDuration(duration)}
          </p>
        </div>
        <div className="mt-4">
          <WorkoutProgress session={session} />
        </div>
      </header>

      <section
        aria-label="Current exercise"
        className={`rounded-2xl border p-5 transition-opacity duration-300 sm:p-6 ${
          paused ? 'border-charcoal-700 bg-charcoal-900/60 opacity-70' : 'border-lime-accent/25 bg-charcoal-900'
        }`}
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
          Exercise {session.currentExerciseIndex + 1} of {session.exercises.length}
        </p>
        <h2 className="font-display mt-1 text-2xl font-bold text-white">{exercise.name}</h2>
        <p className="mt-1 text-sm text-zinc-400">
          Target: {exercise.targetSets} sets × {exercise.targetReps} reps
        </p>
        <p className="mt-3 rounded-xl bg-charcoal-800/70 px-4 py-3 text-sm leading-relaxed text-zinc-300">
          {exercise.instructions}
        </p>

        <div className="mt-5">
          <SetTracker exercise={exercise} disabled={paused} onCompleteSet={recordSet} />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-zinc-500">
            {next ? (
              <>
                Next exercise: <span className="font-medium text-zinc-300">{next.name}</span>
              </>
            ) : (
              'Final exercise of this workout'
            )}
          </p>
          <button
            type="button"
            onClick={nextExercise}
            disabled={paused || isLastExercise}
            className="flex items-center gap-1.5 rounded-xl bg-charcoal-800 px-4 py-2 text-sm font-semibold text-zinc-200 transition-colors duration-200 hover:bg-charcoal-700 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-lime-accent"
          >
            Next exercise <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      <RestTimer />

      <section aria-label="Workout controls" className="grid grid-cols-2 gap-3">
        {paused ? (
          <button
            type="button"
            onClick={resumeSession}
            className="flex items-center justify-center gap-2 rounded-xl bg-lime-accent px-5 py-3.5 text-sm font-bold text-charcoal-950 transition-colors duration-200 hover:bg-lime-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-accent"
          >
            <Play className="h-4 w-4" aria-hidden="true" /> Resume workout
          </button>
        ) : (
          <button
            type="button"
            onClick={pauseSession}
            className="flex items-center justify-center gap-2 rounded-xl bg-charcoal-800 px-5 py-3.5 text-sm font-semibold text-zinc-100 transition-colors duration-200 hover:bg-charcoal-700 focus-visible:outline-2 focus-visible:outline-lime-accent"
          >
            <Pause className="h-4 w-4" aria-hidden="true" /> Pause workout
          </button>
        )}
        <button
          type="button"
          onClick={finishSession}
          className="flex items-center justify-center gap-2 rounded-xl border border-lime-accent/40 bg-lime-accent/10 px-5 py-3.5 text-sm font-bold text-lime-bright transition-colors duration-200 hover:bg-lime-accent/20 focus-visible:outline-2 focus-visible:outline-lime-accent"
        >
          <CheckCheck className="h-4 w-4" aria-hidden="true" /> Finish workout
        </button>
      </section>

      <p className="flex items-center justify-center gap-2 text-xs text-zinc-600">
        <Square className="h-3 w-3" aria-hidden="true" />
        Finishing saves this session to your local progress history.
      </p>

      <MicrophoneButton />
    </div>
  );
}
