// components/contact-center/WaitingCallersPanel.tsx
'use client';

import { WaitingCallerItem } from '@/types/contactCenter';
import { ElapsedTimer } from '@/components/ui/ElapsedTimer';

interface WaitingCallersPanelProps {
  callers: WaitingCallerItem[];
  onAccept: (id: string) => void;
}

export function WaitingCallersPanel({
  callers,
  onAccept,
}: WaitingCallersPanelProps) {
  return (
    <section className="flex h-72 flex-col rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
      <div className="mb-3 flex shrink-0 items-baseline justify-between gap-2">
        <h2 className="text-sm font-bold text-brand-navy">Waiting callers</h2>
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
                    <p className="truncate text-xs font-bold text-brand-navy">
                      {caller.name}
                    </p>
                    <p className="truncate text-[10px] text-slate-400">
                      {caller.phone} · {caller.queueAndIvr}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  <span className="text-xs font-bold text-brand-navy tabular-nums">
                    <ElapsedTimer startedAt={caller.startedAt} />
                  </span>
                  <button
                    type="button"
                    onClick={() => onAccept(caller.id)}
                    className="rounded-md bg-brand-mint px-3 py-1 text-[11px] font-semibold text-brand-navy transition hover:bg-brand-mint-hover"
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