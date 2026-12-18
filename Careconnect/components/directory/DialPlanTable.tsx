// components/directory/DialPlanTable.tsx
import { DialPlanEntry } from '@/types/careconnect';

interface DialPlanTableProps {
  entries: DialPlanEntry[];
}

export function DialPlanTable({ entries }: DialPlanTableProps) {
  return (
    <section className="flex h-[32rem] flex-col rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
      <div className="card-scroll flex-1 overflow-auto">
        <table className="w-full min-w-[540px] border-collapse text-left">
          <thead className="sticky top-0 z-10 bg-slate-50/95">
            <tr className="border-b border-slate-200 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
              <th className="px-3 py-2.5">Dial</th>
              <th className="px-3 py-2.5">Routes To</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {entries.map((entry) => (
              <tr key={entry.id} className="hover:bg-slate-50/60">
                <td className="w-48 px-3 py-3 font-bold text-[#1E3A5F]">
                  {entry.dial}
                </td>
                <td className="px-3 py-3 text-slate-700">{entry.routesTo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}