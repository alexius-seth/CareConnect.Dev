// components/callbacks/CallbacksTableCard.tsx
'use client';

import { Phone } from 'lucide-react';
import { CallbackItem, CallbackStatus } from '@/types/callbacks';

interface CallbacksTableCardProps {
  items: CallbackItem[];
  activeStatus: CallbackStatus;
  onClaim: (id: string) => void;
  onCall: (item: CallbackItem) => void;
  onDone: (id: string) => void;
  onDismiss: (id: string) => void;
}

export function CallbacksTableCard({
  items,
  activeStatus,
  onClaim,
  onCall,
  onDone,
  onDismiss,
}: CallbacksTableCardProps) {
  return (
    <section className="flex h-[28rem] flex-col rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
      <div className="card-scroll flex-1 overflow-auto">
        {items.length === 0 ? (
          <div className="flex h-full items-center justify-center text-xs font-medium text-slate-400">
            No {activeStatus.toLowerCase()} callbacks.
          </div>
        ) : (
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead className="sticky top-0 z-10 bg-slate-50/90">
              <tr className="border-b border-slate-200 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                <th className="px-3 py-2.5">Caller</th>
                <th className="px-3 py-2.5">Queue</th>
                <th className="px-3 py-2.5">Reason</th>
                <th className="px-3 py-2.5">Age</th>
                <th className="px-3 py-2.5">Assigned</th>
                <th className="px-3 py-2.5 text-right">
                  {activeStatus === 'Open' ? 'Actions' : ''}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/60">
                  <td className="px-3 py-3 align-middle">
                    <p className="font-bold text-brand-navy">{item.callerName}</p>
                    <p className="mt-0.5 text-[11px] text-slate-400 tabular-nums">
                      {item.phone}
                    </p>
                  </td>

                  <td className="px-3 py-3 align-middle font-medium text-slate-700">
                    {item.queue}
                  </td>

                  <td className="px-3 py-3 align-middle">
                    <span className="inline-block rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-600">
                      {item.reasonBadge}
                    </span>
                  </td>

                  <td className="px-3 py-3 align-middle font-medium text-slate-600 tabular-nums">
                    {item.ageLabel}
                  </td>

                  <td className="px-3 py-3 align-middle font-medium text-slate-700">
                    {item.assignedTo}
                  </td>

                  <td className="px-3 py-3 text-right align-middle">
                    {activeStatus === 'Open' && (
                      <div className="inline-flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => onClaim(item.id)}
                          className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-brand-navy transition hover:bg-slate-50"
                        >
                          Claim
                        </button>
                        <button
                          type="button"
                          onClick={() => onCall(item)}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-brand-navy transition hover:bg-slate-50"
                        >
                          <Phone className="h-3 w-3 text-slate-500" />
                          <span>Call</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDone(item.id)}
                          className="rounded-md bg-brand-mint px-2.5 py-1 text-[11px] font-semibold text-brand-navy transition hover:bg-brand-mint-hover"
                        >
                          Done
                        </button>
                        <button
                          type="button"
                          onClick={() => onDismiss(item.id)}
                          className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-50"
                        >
                          Dismiss
                        </button>
                      </div>
                    )}

                    {activeStatus === 'Completed' && item.resolutionNote && (
                      <span className="text-xs font-medium text-slate-600">
                        {item.resolutionNote}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}