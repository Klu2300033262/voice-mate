import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import { loadJSON, saveJSON } from '../utils/storage.js';
import { elapsedMs, reducer } from './workoutSessionReducer.js';

const STORAGE_KEY = 'voicemate.workout.v1';

const WorkoutSessionContext = createContext(null);

function init() {
  const persisted = loadJSON(STORAGE_KEY, null);
  let session = persisted?.session ?? null;
  const history = Array.isArray(persisted?.history) ? persisted.history : [];
  // A session restored after a refresh resumes as paused: we cannot know how
  // long the tab was closed, so the clock must not keep running silently.
  if (session && session.status === 'active') {
    session = { ...session, status: 'paused', lastResumedAt: null };
  }
  return { session, history };
}

export function WorkoutSessionProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, init);

  const persist = useCallback(() => {
    const { session, history } = state;
    // Fold the running stretch into accumulatedMs so a refresh keeps an
    // accurate duration; the restored session comes back as paused.
    const snapshot =
      session && session.status === 'active'
        ? { ...session, status: 'paused', accumulatedMs: elapsedMs(session), lastResumedAt: null }
        : session;
    saveJSON(STORAGE_KEY, { session: snapshot, history });
  }, [state]);

  useEffect(() => {
    persist();
  }, [persist]);

  useEffect(() => {
    window.addEventListener('beforeunload', persist);
    return () => window.removeEventListener('beforeunload', persist);
  }, [persist]);

  const value = useMemo(
    () => ({
      session: state.session,
      history: state.history,
      startWorkout: (workout) => dispatch({ type: 'START_WORKOUT', workout, now: Date.now() }),
      recordSet: (reps) => dispatch({ type: 'RECORD_SET', reps, now: Date.now() }),
      nextExercise: () => dispatch({ type: 'NEXT_EXERCISE' }),
      pauseSession: () => dispatch({ type: 'PAUSE', now: Date.now() }),
      resumeSession: () => dispatch({ type: 'RESUME', now: Date.now() }),
      finishSession: () => dispatch({ type: 'FINISH', now: Date.now() }),
      discardSession: () => dispatch({ type: 'DISCARD_SESSION' }),
      clearHistory: () => dispatch({ type: 'CLEAR_HISTORY' }),
    }),
    [state],
  );

  return <WorkoutSessionContext.Provider value={value}>{children}</WorkoutSessionContext.Provider>;
}

export function useWorkoutSession() {
  const context = useContext(WorkoutSessionContext);
  if (!context) {
    throw new Error('useWorkoutSession must be used inside WorkoutSessionProvider');
  }
  return context;
}
