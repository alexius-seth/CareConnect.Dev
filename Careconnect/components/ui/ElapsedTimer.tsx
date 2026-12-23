'use client';

import { useNow } from '@/hooks/useNow';
import { formatTimer } from '@/lib/formatTimer';

interface ElapsedTimerProps {
  startedAt: number;
  // Freezes the timer at this time
  stoppedAt?: number;
}

// Only this text re-renders each second, not the page around it
export function ElapsedTimer({ startedAt, stoppedAt }: ElapsedTimerProps) {
  const now = useNow();
  if (now === null) return '-:--';
  return formatTimer(((stoppedAt ?? now) - startedAt) / 1000);
}
