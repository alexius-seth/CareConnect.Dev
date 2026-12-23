import { useSyncExternalStore } from 'react';

// One clock shared by every timer on screen
let now: number | null = null;
let interval: ReturnType<typeof setInterval> | undefined;
const listeners = new Set<() => void>();

function tick() {
  now = Date.now();
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) {
    interval = setInterval(tick, 1000);
    tick();
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      clearInterval(interval);
      now = null;
    }
  };
}

const getSnapshot = () => now;
const getServerSnapshot = () => null;

// Current time in ms, updated every second. Null until the page is live in
// the browser, because these pages are prerendered at build time.
export function useNow(): number | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
