import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Rest timer driven by wall-clock timestamps: the remaining time is always
 * recomputed from `endsAt - Date.now()`, so throttled background tabs cannot
 * drift the countdown. A single interval ref prevents duplicate tickers.
 *
 * status: 'idle' | 'running' | 'paused' | 'finished'
 */
export default function useRestTimer({ defaultSeconds = 60, onFinish } = {}) {
  const [selectedSeconds, setSelectedSeconds] = useState(defaultSeconds);
  const [remainingMs, setRemainingMs] = useState(defaultSeconds * 1000);
  const [status, setStatus] = useState('idle');
  const endsAtRef = useRef(null);
  const intervalRef = useRef(null);
  const onFinishRef = useRef(onFinish);
  onFinishRef.current = onFinish;

  const clearTicker = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startTicker = useCallback(() => {
    clearTicker();
    intervalRef.current = setInterval(() => {
      const left = endsAtRef.current - Date.now();
      if (left <= 0) {
        clearTicker();
        endsAtRef.current = null;
        setRemainingMs(0);
        setStatus('finished');
        onFinishRef.current?.();
      } else {
        setRemainingMs(left);
      }
    }, 200);
  }, [clearTicker]);

  const start = useCallback(
    (seconds) => {
      if (intervalRef.current !== null) return; // already running — no overlap
      const totalMs = (seconds ?? selectedSeconds) * 1000;
      endsAtRef.current = Date.now() + totalMs;
      setRemainingMs(totalMs);
      setStatus('running');
      startTicker();
    },
    [selectedSeconds, startTicker],
  );

  const pause = useCallback(() => {
    if (status !== 'running') return;
    clearTicker();
    setRemainingMs(Math.max(0, endsAtRef.current - Date.now()));
    endsAtRef.current = null;
    setStatus('paused');
  }, [status, clearTicker]);

  const resume = useCallback(() => {
    if (status !== 'paused') return;
    endsAtRef.current = Date.now() + remainingMs;
    setStatus('running');
    startTicker();
  }, [status, remainingMs, startTicker]);

  const reset = useCallback(() => {
    clearTicker();
    endsAtRef.current = null;
    setRemainingMs(selectedSeconds * 1000);
    setStatus('idle');
  }, [clearTicker, selectedSeconds]);

  const selectPreset = useCallback(
    (seconds) => {
      setSelectedSeconds(seconds);
      // Only reflect the preset immediately when no countdown is in flight.
      if (status === 'idle' || status === 'finished') {
        setRemainingMs(seconds * 1000);
        setStatus('idle');
      }
    },
    [status],
  );

  // Clean up the interval when the owning component unmounts.
  useEffect(() => clearTicker, [clearTicker]);

  return { status, remainingMs, selectedSeconds, start, pause, resume, reset, selectPreset };
}
