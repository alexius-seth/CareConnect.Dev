'use client';

import Link from 'next/link';
import { NurseCallItem } from '@/types/commandCenter';
import { ElapsedTimer } from '@/components/ui/ElapsedTimer';

interface NurseCallsCardProps {
  calls: NurseCallItem[];
  onAccept: (id: string) => void;
  onDone: (id: string) => void;
}

export function NurseCallsCard({
  calls,
  onAccept,
  onDone,
}: NurseCallsCardProps) {
  return (
    <section className="flex h-60 flex-col rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
      <div className="mb-3 flex shrink-0 items-center justify-between gap-2">
        <h2 className="text-base font-bold text-brand-navy">Nurse calls</h2>
        <Link
          href="/dashboard/nurse-call"
          className="rounded-lg bg-brand-mint px-3 py-1.5 text-xs font-semibold text-brand-navy transition hover:bg-brand-mint-hover"
        >
          Open board
        </Link>
      </div>

      <div className="card-scroll flex-1 overflow-y-auto pr-1">
        {calls.length === 0 ? (
          <div className="flex h-full items-center justify-center text-xs font-medium text-slate-500">
            No pending nurse calls.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {calls.map((call) => {
              const isL2 = call.escalation === 'Escalated L2';
              const isL1 = call.escalation === 'Escalated L1';

              return (
                <div
                  key={call.id}
                  className="flex flex-col justify-between gap-2 py-2.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-1.5">
                      <span className="text-xs font-bold text-brand-navy">
                        {call.room}
                      </span>
                      <span className="text-[11px] font-medium text-slate-500">
                        {call.ward}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-600">
                      {call.reason} · assigned {call.assignedTo}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    {call.escalation && (
                      <span
                        className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                          isL2
                            ? 'bg-red-100 text-red-600'
                            : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        {call.escalation}
                      </span>
                    )}

                    <span
                      className={`min-w-9 text-right text-xs font-bold tabular-nums ${
                        isL2
                          ? 'text-red-600'
                          : isL1
                          ? 'text-amber-600'
                          : 'text-slate-700'
                      }`}
                    >
                      <ElapsedTimer
                        startedAt={call.startedAt}
                        stoppedAt={call.acceptedAt}
                      />
                    </span>

                    <button
                      type="button"
                      onClick={() => onAccept(call.id)}
                      className="rounded-md bg-brand-mint px-2.5 py-1 text-[11px] font-semibold text-brand-navy transition hover:bg-brand-mint-hover"
                    >
                      {call.status === 'Accepted' ? 'Accepted' : 'Accept'}
                    </button>

                    <button
                      type="button"
                      onClick={() => onDone(call.id)}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-100"
                    >
                      Done
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}