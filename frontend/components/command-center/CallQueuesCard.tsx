import Link from 'next/link';
import { CallQueueRow } from '@/types/commandCenter';

interface CallQueuesCardProps {
  queues: CallQueueRow[];
}

export function CallQueuesCard({ queues }: CallQueuesCardProps) {
  return (
    <section className="flex h-64 flex-col rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
      <div className="mb-3 flex shrink-0 items-center justify-between gap-2">
        <h2 className="text-base font-bold text-brand-navy">Call queues</h2>
        <Link
          href="/dashboard/contact-center"
          className="rounded-lg bg-brand-mint px-3 py-1.5 text-xs font-semibold text-brand-navy transition hover:bg-brand-mint-hover"
        >
          Contact center
        </Link>
      </div>

      <div className="card-scroll flex-1 overflow-auto">
        {queues.length === 0 ? (
          <div className="flex h-full items-center justify-center text-xs font-medium text-slate-500">
            No call queues available.
          </div>
        ) : (
          <table className="w-full border-collapse text-left">
            <thead className="sticky top-0 bg-white">
              <tr className="border-b border-slate-100 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                <th className="pb-2">Queue</th>
                <th className="pb-2 text-right">Waiting</th>
                <th className="pb-2 text-right">Agents</th>
                <th className="pb-2 text-right">SLA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {queues.map((q) => (
                <tr key={q.id}>
                  <td className="py-2 pr-2">
                    <div className="flex items-start gap-2">
                      <span
                        className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${q.dotColor}`}
                      />
                      <div>
                        <p className="font-semibold text-brand-navy">{q.name}</p>
                        <p className="text-[10px] text-slate-400 tabular-nums">
                          {q.extension}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-2 text-right font-medium text-slate-700 tabular-nums">
                    {q.waiting}
                  </td>
                  <td className="py-2 text-right font-medium text-slate-600 tabular-nums">
                    {q.agents}
                  </td>
                  <td className="py-2 pl-2 text-right font-bold text-brand-navy tabular-nums">
                    {q.sla}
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