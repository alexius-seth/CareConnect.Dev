'use client';

import { useEffect, useState } from 'react';

export function LiveClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    const timeout = setTimeout(tick, 0);
    const interval = setInterval(tick, 1000);
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, []);

  if (!now) {
    return (
      <div className="h-4 w-52 animate-pulse rounded bg-slate-300/70" aria-hidden="true" />
    );
  }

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