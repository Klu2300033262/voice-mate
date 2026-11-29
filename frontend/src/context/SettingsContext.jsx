import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { loadJSON, saveJSON } from '../utils/storage.js';

const STORAGE_KEY = 'voicemate.settings.v1';

export const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'te', label: 'తెలుగు (Telugu)' },
  { code: 'hi', label: 'हिन्दी (Hindi)' },
];

export const REST_PRESETS = [30, 60, 90];

const DEFAULT_SETTINGS = {
  language: 'en',
  defaultRestSeconds: 60,
  soundEnabled: true,
};

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(() => ({
    ...DEFAULT_SETTINGS,
    ...loadJSON(STORAGE_KEY, {}),
  }));

  useEffect(() => {
    saveJSON(STORAGE_KEY, settings);
  }, [settings]);

  const value = useMemo(
    () => ({
      settings,
      updateSetting: (key, newValue) =>
        setSettings((previous) => ({ ...previous, [key]: newValue })),
    }),
    [settings],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used inside SettingsProvider');
  }
  return context;
}
