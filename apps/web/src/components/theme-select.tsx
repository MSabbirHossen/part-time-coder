'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { THEME_MODES, type ThemeMode } from '@ptc/ui';
import { en } from '@/messages/en';

const KEY = 'ptc-theme';
const CHANGED = 'ptc-theme-change';
let fallback: ThemeMode = 'system';

function read(): ThemeMode {
  try {
    const saved = localStorage.getItem(KEY);
    return THEME_MODES.find((mode) => mode === saved) ?? 'system';
  } catch {
    return fallback;
  }
}

function apply() {
  const mode = read();
  const dark = mode === 'dark' || (mode === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', dark);
}

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener(CHANGED, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(CHANGED, onChange);
  };
}

export function ThemeSelect() {
  const mode = useSyncExternalStore(subscribe, read, () => 'system' as ThemeMode);

  useEffect(() => {
    apply();
    const media = matchMedia('(prefers-color-scheme: dark)');
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, [mode]);

  return (
    <label className="inline-flex items-center gap-3 text-sm">
      {en.theme.label}
      <select
        value={mode}
        onChange={(event) => {
          fallback = event.target.value as ThemeMode;
          try {
            localStorage.setItem(KEY, fallback);
          } catch {
            // Storage can be blocked; the choice then lasts for this visit.
          }
          window.dispatchEvent(new Event(CHANGED));
        }}
        className="min-h-11 rounded-md border border-white/40 bg-brand-ink px-3 text-base text-white"
      >
        {THEME_MODES.map((value) => (
          <option key={value} value={value}>
            {en.theme[value]}
          </option>
        ))}
      </select>
    </label>
  );
}
