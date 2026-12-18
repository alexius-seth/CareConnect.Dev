// components/contact-center/WaitingCallersPanel.tsx
'use client';

import { WaitingCallerItem } from '@/types/careconnect';

interface WaitingCallersPanelProps {
  callers: WaitingCallerItem[];
  onAccept: (id: string) => void;
}

function formatTimer(totalSeconds: number) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function WaitingCallersPanel({
  callers,
  onAccept,
}: WaitingCallersPanelProps) {
  return (
    <section className="flex h-72 flex-col rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
      <div className="mb-3 flex shrink-0 items-baseline justify-between gap-2">
        <h2 className="text-sm font-bold text-[#1E3A5F]">Waiting callers</h2>
        <span className="text-[11px] font-medium text-slate-400">
          Highest priority first
        </span>
      </div>

      <div className="card-scroll flex-1 overflow-y-auto pr-1">
        {callers.length === 0 ? (
          <div className="flex h-full items-center justify-center text-xs font-medium text-slate-400">
            No callers waiting
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {callers.map((caller) => (
              <div
                key={caller.id}
                className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
              >
                <div className="flex min-w-0 items-start gap-2.5">
                  <span
                    className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${caller.dotColorClass}`}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-[#1E3A5F]">
                      {caller.name}
                    </p>
                    <p className="truncate text-[10px] text-slate-400">
                      {caller.phone} · {caller.queueAndIvr}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  <span className="text-xs font-bold text-[#1E3A5F] tabular-nums">
                    {formatTimer(caller.waitSeconds)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAccept(caller.id)}
                    className="rounded-md bg-[#9EE0B8] px-3 py-1 text-[11px] font-semibold text-[#1E3A5F] transition hover:bg-[#8AD6A8]"
                  >
                    Accept
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}