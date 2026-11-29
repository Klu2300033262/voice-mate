/**
 * Pure reducer implementing the workout session state machine.
 *
 * Session statuses: active -> paused -> active ... -> completed
 * Invalid transitions return the previous state unchanged, which guards
 * against double-completing sets, negative reps, advancing past the final
 * exercise, and finishing an already completed session.
 */

export function createSession(workout, now) {
  return {
    id: `session-${now}-${workout.id}`,
    workoutId: workout.id,
    workoutName: workout.name,
    category: workout.category,
    status: 'active',
    exercises: workout.exercises.map((exercise) => ({
      exerciseId: exercise.id,
      name: exercise.name,
      targetSets: exercise.targetSets,
      targetReps: exercise.targetReps,
      instructions: exercise.instructions,
      sets: [],
    })),
    currentExerciseIndex: 0,
    startedAt: now,
    completedAt: null,
    // Duration bookkeeping: accumulatedMs counts finished active stretches;
    // lastResumedAt marks the start of the current active stretch.
    accumulatedMs: 0,
    lastResumedAt: now,
  };
}

export function elapsedMs(session, now = Date.now()) {
  if (!session) return 0;
  const running =
    session.status === 'active' && session.lastResumedAt != null
      ? Math.max(0, now - session.lastResumedAt)
      : 0;
  return session.accumulatedMs + running;
}

export function sessionTotals(session) {
  let completedSets = 0;
  let totalTargetSets = 0;
  let totalReps = 0;
  for (const exercise of session.exercises) {
    completedSets += exercise.sets.length;
    totalTargetSets += exercise.targetSets;
    totalReps += exercise.sets.reduce((sum, set) => sum + set.reps, 0);
  }
  const completionPct =
    totalTargetSets === 0 ? 0 : Math.round((completedSets / totalTargetSets) * 100);
  return { completedSets, totalTargetSets, totalReps, completionPct };
}

export const initialState = { session: null, history: [] };

export function reducer(state, action) {
  const { session } = state;

  switch (action.type) {
    case 'START_WORKOUT': {
      // Refuse to clobber an in-progress session; UI must discard/finish first.
      if (session && session.status !== 'completed') return state;
      return { ...state, session: createSession(action.workout, action.now) };
    }

    case 'RECORD_SET': {
      if (!session || session.status !== 'active') return state;
      const reps = Math.floor(Number(action.reps));
      if (!Number.isFinite(reps) || reps <= 0) return state;
      const index = session.currentExerciseIndex;
      const exercise = session.exercises[index];
      if (exercise.sets.length >= exercise.targetSets) return state;
      const exercises = session.exercises.map((ex, i) =>
        i === index ? { ...ex, sets: [...ex.sets, { reps, completedAt: action.now }] } : ex,
      );
      return { ...state, session: { ...session, exercises } };
    }

    case 'NEXT_EXERCISE': {
      if (!session || session.status !== 'active') return state;
      if (session.currentExerciseIndex >= session.exercises.length - 1) return state;
      return {
        ...state,
        session: { ...session, currentExerciseIndex: session.currentExerciseIndex + 1 },
      };
    }

    case 'PAUSE': {
      if (!session || session.status !== 'active') return state;
      return {
        ...state,
        session: {
          ...session,
          status: 'paused',
          accumulatedMs: elapsedMs(session, action.now),
          lastResumedAt: null,
        },
      };
    }

    case 'RESUME': {
      if (!session || session.status !== 'paused') return state;
      return {
        ...state,
        session: { ...session, status: 'active', lastResumedAt: action.now },
      };
    }

    case 'FINISH': {
      if (!session || session.status === 'completed') return state;
      const durationMs = elapsedMs(session, action.now);
      const totals = sessionTotals(session);
      const completedSession = {
        ...session,
        status: 'completed',
        completedAt: action.now,
        accumulatedMs: durationMs,
        lastResumedAt: null,
      };
      // Only sessions with at least one recorded set enter history; an
      // abandoned empty session still shows its (empty) summary honestly.
      const history =
        totals.completedSets > 0
          ? [
              {
                id: session.id,
                workoutId: session.workoutId,
                workoutName: session.workoutName,
                category: session.category,
                startedAt: session.startedAt,
                completedAt: action.now,
                durationMs,
                totalSets: totals.completedSets,
                totalReps: totals.totalReps,
                completionPct: totals.completionPct,
                exercises: session.exercises.map((ex) => ({
                  exerciseId: ex.exerciseId,
                  name: ex.name,
                  sets: ex.sets,
                })),
              },
              ...state.history,
            ]
          : state.history;
      return { session: completedSession, history };
    }

    case 'DISCARD_SESSION': {
      if (!session) return state;
      return { ...state, session: null };
    }

    case 'CLEAR_HISTORY':
      return { ...state, history: [] };

    default:
      return state;
  }
}
