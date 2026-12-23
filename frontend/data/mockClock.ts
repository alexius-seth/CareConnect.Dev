// When the app was opened. Fixed on the server, where pages are prerendered
// and start times are never shown.
const OPENED_AT = typeof window === 'undefined' ? 0 : Date.now();

// Start time for a mock item that began this long before the app was opened
export function secondsAgo(seconds: number): number {
  return OPENED_AT - seconds * 1000;
}
