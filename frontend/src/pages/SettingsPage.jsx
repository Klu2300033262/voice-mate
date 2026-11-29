import { useState } from 'react';
import { Globe, Mic, Timer, Trash2, Volume2, VolumeX } from 'lucide-react';
import { LANGUAGES, REST_PRESETS, useSettings } from '../context/SettingsContext.jsx';
import { useWorkoutSession } from '../context/WorkoutSessionContext.jsx';

function SettingRow({ icon: Icon, title, description, children }) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-charcoal-700 bg-charcoal-900/80 p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <Icon className="mt-0.5 h-5 w-5 shrink-0 text-lime-accent" aria-hidden="true" />
        <div>
          <h2 className="text-sm font-semibold text-white">{title}</h2>
          <p className="mt-0.5 text-sm text-zinc-500">{description}</p>
        </div>
      </div>
      <div className="sm:shrink-0">{children}</div>
    </div>
  );
}

export default function SettingsPage() {
  const { settings, updateSetting } = useSettings();
  const { history, clearHistory } = useWorkoutSession();
  const [confirmingClear, setConfirmingClear] = useState(false);

  const handleClear = () => {
    clearHistory();
    setConfirmingClear(false);
  };

  return (
    <div className="mx-auto max-w-2xl">
      <header>
        <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">Settings</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Preferences are stored locally in your browser.
        </p>
      </header>

      <div className="mt-6 space-y-3">
        <SettingRow
          icon={Globe}
          title="Preferred language"
          description="Stored as a preference now; multilingual voice support arrives in Stage 6."
        >
          <label className="sr-only" htmlFor="language-select">
            Preferred language
          </label>
          <select
            id="language-select"
            value={settings.language}
            onChange={(event) => updateSetting('language', event.target.value)}
            className="w-full rounded-xl border border-charcoal-600 bg-charcoal-800 px-3.5 py-2.5 text-sm font-medium text-zinc-100 focus-visible:outline-2 focus-visible:outline-lime-accent sm:w-48"
          >
            {LANGUAGES.map((language) => (
              <option key={language.code} value={language.code}>
                {language.label}
              </option>
            ))}
          </select>
        </SettingRow>

        <SettingRow
          icon={Timer}
          title="Default rest duration"
          description="Used as the starting value for the rest timer in workout sessions."
        >
          <div className="flex gap-1.5" role="group" aria-label="Default rest duration">
            {REST_PRESETS.map((seconds) => (
              <button
                key={seconds}
                type="button"
                onClick={() => updateSetting('defaultRestSeconds', seconds)}
                aria-pressed={settings.defaultRestSeconds === seconds}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-lime-accent ${
                  settings.defaultRestSeconds === seconds
                    ? 'bg-lime-accent text-charcoal-950'
                    : 'bg-charcoal-800 text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {seconds}s
              </button>
            ))}
          </div>
        </SettingRow>

        <SettingRow
          icon={settings.soundEnabled ? Volume2 : VolumeX}
          title="Timer sound"
          description="Play a short beep when the rest timer finishes."
        >
          <button
            type="button"
            role="switch"
            aria-checked={settings.soundEnabled}
            aria-label="Timer sound"
            onClick={() => updateSetting('soundEnabled', !settings.soundEnabled)}
            className={`relative h-7 w-13 rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-accent ${
              settings.soundEnabled ? 'bg-lime-accent' : 'bg-charcoal-600'
            }`}
          >
            <span
              aria-hidden="true"
              className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all duration-200 ${
                settings.soundEnabled ? 'left-7' : 'left-1'
              }`}
            />
          </button>
        </SettingRow>

        <SettingRow
          icon={Mic}
          title="Voice recognition"
          description="Speech-based workout control is under development."
        >
          <span className="inline-block rounded-full border border-lime-accent/30 bg-lime-accent/10 px-3.5 py-1.5 text-xs font-semibold text-lime-bright">
            Coming in Stage 3
          </span>
        </SettingRow>

        <SettingRow
          icon={Trash2}
          title="Clear workout history"
          description={`Removes ${history.length} completed ${history.length === 1 ? 'session' : 'sessions'} from this browser. This cannot be undone.`}
        >
          {confirmingClear ? (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleClear}
                className="rounded-xl bg-red-500/90 px-4 py-2.5 text-sm font-bold text-white transition-colors duration-200 hover:bg-red-500 focus-visible:outline-2 focus-visible:outline-red-400"
              >
                Yes, clear
              </button>
              <button
                type="button"
                onClick={() => setConfirmingClear(false)}
                className="rounded-xl bg-charcoal-800 px-4 py-2.5 text-sm font-semibold text-zinc-300 transition-colors duration-200 hover:bg-charcoal-700 focus-visible:outline-2 focus-visible:outline-lime-accent"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmingClear(true)}
              disabled={history.length === 0}
              className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-sm font-semibold text-red-400 transition-colors duration-200 hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-red-400"
            >
              Clear history
            </button>
          )}
        </SettingRow>
      </div>
    </div>
  );
}
