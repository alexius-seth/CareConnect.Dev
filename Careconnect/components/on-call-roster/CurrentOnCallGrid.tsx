'use client';

import { PhoneCall } from 'lucide-react';
import { DepartmentInfo, OnCallShift } from '@/types/roster';

interface CurrentOnCallGridProps {
  departments: DepartmentInfo[];
  shifts: OnCallShift[];
  todayKey: string;
}

export function CurrentOnCallGrid({
  departments,
  shifts,
  todayKey,
}: CurrentOnCallGridProps) {
  return (
    <section
      aria-label="Current on-call staff by department"
      className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5"
    >
      {departments.map((dept) => {
        // Show today's shift on the summary card
        const activeShift = shifts.find(
          (s) => s.departmentId === dept.id && s.dayKey === todayKey
        );

        return (
          <div
            key={dept.id}
            className="flex min-h-[104px] flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-2xs transition hover:border-slate-300"
          >
            <div>
              <p className="text-[11px] font-medium text-slate-500">
                {dept.name}
              </p>
              <p className="mt-0.5 text-[13px] font-bold leading-snug text-brand-navy">
                {activeShift ? activeShift.staffName : 'Unassigned'}
              </p>
            </div>

            <div className="mt-3 flex items-end justify-between gap-2">
              <div className="text-[10px] leading-tight text-slate-500 tabular-nums">
                {activeShift ? (
                  <>
                    <span className="block">Until</span>
                    <span className="font-medium text-slate-600">
                      {activeShift.untilTime}
                    </span>
                  </>
                ) : (
                  <span className="text-slate-400">No shift today</span>
                )}
              </div>

              <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 text-[11px] font-bold text-brand-navy tabular-nums">
                <PhoneCall className="h-3 w-3 text-brand-navy" />
                {dept.extension}
              </span>
            </div>
          </div>
        );
      })}
    </section>
  );
}