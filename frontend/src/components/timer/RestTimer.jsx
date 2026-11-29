import { Pause, Play, RotateCcw, TimerReset, BellRing } from 'lucide-react';
import useRestTimer from '../../hooks/useRestTimer.js';
import { REST_PRESETS, useSettings } from '../../context/SettingsContext.jsx';
import { formatClock } from '../../utils/format.js';
import { playBeep } from '../../utils/sound.js';

export default function RestTimer() {
  const { settings } = useSettings();
  const timer = useRestTimer({
    defaultSeconds: settings.defaultRestSeconds,
    onFinish: () => {
      if (settings.soundEnabled) playBeep();
    },
  });

  const { status, remainingMs, selectedSeconds, start, pause, resume, reset, selectPreset } = timer;
  const totalMs = selectedSeconds * 1000;
  const progressPct =
    status === 'idle' ? 0 : Math.min(100, Math.round(((totalMs - remainingMs) / totalMs) * 100));

  return (
    <section
      aria-label="Rest timer"
      className="rounded-2xl border border-charcoal-700 bg-charcoal-900/80 p-5"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-zinc-400">
          Rest timer
        </h3>
        <div className="flex gap-1.5" role="group" aria-label="Rest duration presets">
          {REST_PRESETS.map((seconds) => (
            <button
              key={seconds}
              type="button"
              onClick={() => selectPreset(seconds)}
              aria-pressed={selectedSeconds === seconds}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-lime-accent ${
                selectedSeconds === seconds
                  ? 'bg-lime-accent text-charcoal-950'
                  : 'bg-charcoal-800 text-zinc-400 hover:text-zinc-100'
              }`}
            >
              {seconds}s
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center">
        <p
          aria-live={status === 'finished' ? 'assertive' : 'off'}
          className={`font-display text-5xl font-bold tabular-nums tracking-tight ${
            status === 'finished' ? 'text-lime-bright' : 'text-white'
          }`}
        >
          {formatClock(remainingMs)}
        </p>
      </div>

      <div
        role="progressbar"
        aria-label="Rest progress"
        aria-valuenow={progressPct}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-4 h-1.5 overflow-hidden rounded-full bg-charcoal-700"
      >
        <div
          className="h-full rounded-full bg-lime-accent transition-all duration-200"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {status === 'finished' && (
        <p className="mt-3 flex items-center justify-center gap-2 text-sm font-semibold text-lime-bright">
          <BellRing className="h-4 w-4" aria-hidden="true" /> Rest complete — back to work!
        </p>
      )}

      <div className="mt-4 grid grid-cols-2 gap-2">
        {status === 'idle' || status === 'finished' ? (
          <button
            type="button"
            onClick={() => start()}
            className="col-span-2 flex items-center justify-center gap-2 rounded-xl bg-lime-accent px-4 py-2.5 text-sm font-bold text-charcoal-950 transition-colors duration-200 hover:bg-lime-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-accent"
          >
            <TimerReset className="h-4 w-4" aria-hidden="true" /> Start rest ({selectedSeconds}s)
          </button>
        ) : (
          <>
            {status === 'running' ? (
              <button
                type="button"
                onClick={pause}
                className="flex items-center justify-center gap-2 rounded-xl bg-charcoal-700 px-4 py-2.5 text-sm font-semibold text-zinc-100 transition-colors duration-200 hover:bg-charcoal-600 focus-visible:outline-2 focus-visible:outline-lime-accent"
              >
                <Pause className="h-4 w-4" aria-hidden="true" /> Pause
              </button>
            ) : (
              <button
                type="button"
                onClick={resume}
                className="flex items-center justify-center gap-2 rounded-xl bg-lime-accent px-4 py-2.5 text-sm font-bold text-charcoal-950 transition-colors duration-200 hover:bg-lime-bright focus-visible:outline-2 focus-visible:outline-lime-accent"
              >
                <Play className="h-4 w-4" aria-hidden="true" /> Resume
              </button>
            )}
            <button
              type="button"
              onClick={reset}
              className="flex items-center justify-center gap-2 rounded-xl bg-charcoal-800 px-4 py-2.5 text-sm font-semibold text-zinc-300 transition-colors duration-200 hover:bg-charcoal-700 focus-visible:outline-2 focus-visible:outline-lime-accent"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset
            </button>
          </>
        )}
      </div>
    </section>
  );
}
