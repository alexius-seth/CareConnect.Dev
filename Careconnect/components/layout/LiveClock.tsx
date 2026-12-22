'use client';

import { useNow } from '@/hooks/useNow';

export function LiveClock() {
  const timestamp = useNow();

  if (timestamp === null) {
    return (
      <div className="h-4 w-52 animate-pulse rounded bg-slate-300/70" aria-hidden="true" />
    );
  }

  const now = new Date(timestamp);

  const formattedDate = now.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const formattedDay = now.toLocaleDateString('en-US', {
    weekday: 'long',
  });

  const formattedTime = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  return (
    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-700 tabular-nums">
      <span>{formattedDate}</span>
      <span>
        {formattedDay}, {formattedTime}
      </span>
    </div>
  );
}