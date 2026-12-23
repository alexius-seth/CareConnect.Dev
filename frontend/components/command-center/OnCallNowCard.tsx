import Link from 'next/link';
import { Phone } from 'lucide-react';
import { OnCallDepartment } from '@/types/commandCenter';

interface OnCallNowCardProps {
  departments: OnCallDepartment[];
}

export function OnCallNowCard({ departments }: OnCallNowCardProps) {
  return (
    <section className="flex h-[29rem] flex-col rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
      <div className="mb-3 flex shrink-0 items-center justify-between gap-2">
        <h2 className="text-base font-bold text-brand-navy">On call now</h2>
        <Link
          href="/dashboard/on-call-roster"
          className="rounded-lg bg-brand-mint px-3 py-1.5 text-xs font-semibold text-brand-navy transition hover:bg-brand-mint-hover"
        >
          Roster
        </Link>
      </div>

      <div className="card-scroll flex-1 overflow-y-auto pr-1">
        {departments.length === 0 ? (
          <div className="flex h-full items-center justify-center text-xs font-medium text-slate-500">
            No on-call departments listed.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {departments.map((dept) => (
              <div
                key={dept.id}
                className="flex items-center justify-between gap-2 py-2 first:pt-0 last:pb-0"
              >
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-brand-navy">
                    {dept.department}
                  </p>
                  <p className="truncate text-[10px] text-slate-500">
                    {dept.clinician} · until {dept.untilTime}
                  </p>
                </div>

                <button
                  type="button"
                  title={`Call extension ${dept.extension}`}
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-slate-50/70 px-2 py-1 text-[11px] font-semibold text-brand-navy tabular-nums transition hover:bg-slate-100"
                >
                  <Phone className="h-3 w-3 text-slate-500" />
                  <span>{dept.extension}</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}