// components/reports/QueuePerformanceCard.tsx
import { QueuePerformanceRow } from '@/types/careconnect';

interface QueuePerformanceCardProps {
  rows: QueuePerformanceRow[];
}

function getSlaBadgeClass(sla: number) {
  if (sla >= 90) return 'bg-emerald-50 text-emerald-700';
  if (sla >= 70) return 'bg-amber-50 text-amber-700';
  return 'bg-amber-100 text-amber-800';
}

export function QueuePerformanceCard({ rows }: QueuePerformanceCardProps) {
  return (
    <section className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
      <h2 className="mb-3 text-sm font-bold text-[#1E3A5F]">
        Queue performance · 7 days
      </h2>

      <div className="card-scroll overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/70 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
              <th className="px-3 py-2">Queue</th>
              <th className="px-3 py-2 text-right">Offered</th>
              <th className="px-3 py-2 text-right">Answered</th>
              <th className="px-3 py-2 text-right">Abandoned</th>
              <th className="px-3 py-2 text-right">ASA</th>
              <th className="px-3 py-2 text-right">AHT</th>
              <th className="px-3 py-2 text-right">SLA</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50/60">
                <td className="px-3 py-2.5">
                  <span className="inline-flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full ${row.dotColorClass}`}
                    />
                    <span className="font-semibold text-[#1E3A5F]">
                      {row.name}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      ({row.target})
                    </span>
                  </span>
                </td>
                <td className="px-3 py-2.5 text-right font-medium text-slate-700 tabular-nums">
                  {row.offered}
                </td>
                <td className="px-3 py-2.5 text-right font-medium text-slate-700 tabular-nums">
                  {row.answered}
                </td>
                <td className="px-3 py-2.5 text-right font-medium text-slate-700 tabular-nums">
                  {row.abandoned}
                </td>
                <td className="px-3 py-2.5 text-right font-medium text-slate-700 tabular-nums">
                  {row.asa}
                </td>
                <td className="px-3 py-2.5 text-right font-medium text-slate-700 tabular-nums">
                  {row.aht}
                </td>
                <td className="px-3 py-2.5 text-right">
                  <span
                    className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold tabular-nums ${getSlaBadgeClass(
                      row.sla
                    )}`}
                  >
                    {row.sla}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}