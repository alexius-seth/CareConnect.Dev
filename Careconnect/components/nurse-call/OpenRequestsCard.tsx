// components/nurse-call/OpenRequestsCard.tsx
'use client';

import { Bell } from 'lucide-react';
import { NurseCallRequest } from '@/types/careconnect';

interface OpenRequestsCardProps {
  requests: NurseCallRequest[];
  onRaiseRequest: () => void;
  onAccept: (id: string) => void;
  onDone: (id: string) => void;
}

function formatTimer(totalSeconds: number) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function OpenRequestsCard({
  requests,
  onRaiseRequest,
  onAccept,
  onDone,
}: OpenRequestsCardProps) {
  return (
    <section className="flex h-72 flex-col rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
      <div className="mb-3 flex shrink-0 items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-bold text-[#1E3A5F]">Open requests</h2>
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full border border-slate-300 px-1.5 text-[11px] font-semibold text-slate-600 tabular-nums">
            {requests.length}
          </span>
        </div>

        <button
          type="button"
          onClick={onRaiseRequest}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#9EE0B8] px-3 py-1.5 text-xs font-semibold text-[#1E3A5F] transition hover:bg-[#8AD6A8]"
        >
          <Bell className="h-3.5 w-3.5" />
          <span>Raise a request</span>
        </button>
      </div>

      <div className="card-scroll flex-1 overflow-y-auto pr-1">
        {requests.length === 0 ? (
          <div className="flex h-full items-center justify-center text-xs font-medium text-slate-400">
            No open nurse call requests in this ward.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {requests.map((req) => {
              const isEscalated = req.badgeVariant === 'escalated';
              const isEnRoute = req.badgeVariant === 'enroute';

              return (
                <div
                  key={req.id}
                  className="flex flex-col justify-between gap-2 py-2.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-1.5">
                      <span className="text-xs font-bold text-[#1E3A5F]">
                        Room {req.room}-{req.bed}
                      </span>
                      <span className="text-[11px] font-medium text-slate-400">
                        {req.ward}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {req.reason} · assigned {req.assignedNurse}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <div className="flex flex-col items-end">
                      {req.badgeText && (
                        <span
                          className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                            isEscalated
                              ? 'bg-red-100 text-red-600'
                              : isEnRoute
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {req.badgeText}
                        </span>
                      )}
                      <span
                        className={`mt-0.5 text-xs font-bold tabular-nums ${
                          isEscalated ? 'text-red-600' : 'text-[#1E3A5F]'
                        }`}
                      >
                        {formatTimer(req.elapsedSeconds)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onAccept(req.id)}
                      className="rounded-md bg-[#9EE0B8] px-2.5 py-1 text-[11px] font-semibold text-[#1E3A5F] transition hover:bg-[#8AD6A8]"
                    >
                      {req.status === 'Accepted' ? 'En route' : 'Accept'}
                    </button>

                    <button
                      type="button"
                      onClick={() => onDone(req.id)}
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