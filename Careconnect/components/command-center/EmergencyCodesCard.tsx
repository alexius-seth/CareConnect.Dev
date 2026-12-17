'use client';

import { BellRing } from 'lucide-react';
import { EmergencyCode } from '@/types/careconnect';

interface EmergencyCodesCardProps {
  codes: EmergencyCode[];
  onAllClear: (id: string) => void;
  onCallCodeClick: () => void;
}

function formatTimer(totalSeconds: number) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function EmergencyCodesCard({
  codes,
  onAllClear,
  onCallCodeClick,
}: EmergencyCodesCardProps) {
  return (
    <section className="flex h-56 flex-col rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
      <div className="mb-3 flex shrink-0 items-center justify-between gap-2">
        <h2 className="text-base font-bold text-[#1E3A5F]">Emergency Codes</h2>
        <button
          type="button"
          onClick={onCallCodeClick}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#9EE0B8] px-3 py-1.5 text-xs font-semibold text-[#1E3A5F] transition hover:bg-[#8AD6A8]"
        >
          <BellRing className="h-3.5 w-3.5" />
          <span>Call a code</span>
        </button>
      </div>

      <div className="card-scroll flex-1 overflow-y-auto pr-1">
        {codes.length === 0 ? (
          <div className="flex h-full items-center justify-center text-xs font-medium text-slate-500">
            No active emergency codes.
          </div>
        ) : (
          <div className="space-y-2.5">
            {codes.map((item) => {
              const isRed = item.accentColor === 'red';
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-2.5 rounded-lg border border-slate-100 bg-slate-50/40 p-2.5 sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 w-1 self-stretch rounded-full ${
                        isRed ? 'bg-red-600' : 'bg-blue-600'
                      }`}
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-1.5">
                        <span
                          className={`text-xs font-bold ${
                            isRed ? 'text-red-600' : 'text-blue-600'
                          }`}
                        >
                          {item.codeName}
                        </span>
                        <span className="text-xs font-bold text-[#1E3A5F]">
                          {item.location}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-slate-600">
                        {item.description} · called by {item.calledBy}
                      </p>
                      <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                        {item.respondingCount} responding: {item.respondingNames}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center justify-between gap-2 sm:justify-end">
                    <span
                      className={`text-xs font-bold tabular-nums ${
                        isRed ? 'text-red-600' : 'text-blue-600'
                      }`}
                    >
                      {formatTimer(item.elapsedSeconds)}
                    </span>

                    <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                      {item.status}
                    </span>

                    <button
                      type="button"
                      onClick={() => onAllClear(item.id)}
                      className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-100"
                    >
                      All clear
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