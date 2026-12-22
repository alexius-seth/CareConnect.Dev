'use client';

import { useEffect, useState } from 'react';
import { ActiveEmergencyCode } from '@/types/emergency';
import { EMERGENCY_CODE_MAP } from '@/data/emergencyCodes';

interface ActiveCodesListProps {
  activeCodes: ActiveEmergencyCode[];
  onAllClear: (id: string, elapsedFormatted: string) => void;
}

function formatElapsed(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

export function ActiveCodesList({
  activeCodes,
  onAllClear,
}: ActiveCodesListProps) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    const timeout = setTimeout(tick, 0);
    const interval = setInterval(tick, 1000);
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <section
      aria-labelledby="active-codes-heading"
      className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs sm:p-5"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2
          id="active-codes-heading"
          className="text-sm font-bold text-[#1E3A5F]"
        >
          Active codes
        </h2>

        <span
          className={`inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-bold text-white ${
            activeCodes.length > 0 ? 'bg-[#C42B2B]' : 'bg-emerald-600'
          }`}
        >
          {activeCodes.length} Active
        </span>
      </div>

      {activeCodes.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-200 py-6 text-center text-xs font-medium text-slate-500">
          No active emergency codes. All units operating normally.
        </div>
      ) : (
        <div className="card-scroll max-h-56 divide-y divide-slate-100 overflow-y-auto pr-1">
          {activeCodes.map((item) => {
            const def = EMERGENCY_CODE_MAP[item.codeKey];
            const elapsed = now !== null ? formatElapsed(now - item.calledAt) : '0:00';

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 py-3 first:pt-2 last:pb-1 sm:flex-row sm:items-center"
              >
                {/* Left: Color accent bar + details */}
                <div className="flex min-w-0 items-stretch gap-3">
                  <div
                    className={`w-1 shrink-0 rounded-full ${def.accentBar}`}
                    aria-hidden="true"
                  />
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className={`text-xs font-bold ${def.labelColor}`}>
                        {def.label}
                      </span>
                      <span className="text-[11px] font-bold text-[#1E3A5F]">
                        {item.location} · {item.department}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      {def.description} · called by {item.calledBy}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {item.responders.length} responding:{' '}
                      {item.responders.join(', ')}
                    </p>
                  </div>
                </div>

                {/* Right: Timer + Status pill + All clear button */}
                <div className="flex shrink-0 items-center justify-between gap-6 pl-4 sm:justify-end sm:pl-0">
                  <span
                    className="text-xs font-bold text-[#C42B2B] tabular-nums"
                    aria-label={`Elapsed time ${elapsed}`}
                  >
                    {elapsed}
                  </span>

                  <div className="flex flex-col items-end gap-1.5">
                    <span className="inline-flex items-center rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[10px] font-bold text-[#166534]">
                      {item.status}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAllClear(item.id, elapsed)}
                      className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-[#1E3A5F] shadow-2xs transition hover:bg-slate-50"
                    >
                      All clear
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}