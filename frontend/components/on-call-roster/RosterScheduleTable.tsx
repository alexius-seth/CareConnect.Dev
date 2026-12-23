'use client';

import { X } from 'lucide-react';
import {
  DepartmentInfo,
  OnCallShift,
  RosterDayColumn,
} from '@/types/roster';

interface RosterScheduleTableProps {
  departments: DepartmentInfo[];
  days: RosterDayColumn[];
  shifts: OnCallShift[];
  onRemoveShift: (shiftId: string) => void;
}

export function RosterScheduleTable({
  departments,
  days,
  shifts,
  onRemoveShift,
}: RosterScheduleTableProps) {
  return (
    <section
      aria-label="Weekly on-call roster schedule"
      className="overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-2xs"
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/80 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
              <th className="w-56 py-2.5 pl-4 pr-3">Department</th>
              {days.map((day) => (
                <th key={day.key} className="px-3 py-2.5">
                  {day.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-[11px]">
            {departments.map((dept) => (
              <tr key={dept.id} className="transition hover:bg-slate-50/50">
                <td className="py-3 pl-4 pr-3 align-middle">
                  <div className="font-bold text-brand-navy">{dept.name}</div>
                  <div className="text-[10px] font-medium text-slate-400 tabular-nums">
                    {dept.extension}
                  </div>
                </td>

                {days.map((day) => {
                  const shift = shifts.find(
                    (s) => s.departmentId === dept.id && s.dayKey === day.key
                  );

                  return (
                    <td key={day.key} className="px-3 py-3 align-middle">
                      {shift ? (
                        <div className="flex items-center justify-between gap-2 pr-2">
                          <div className="flex min-w-0 items-center gap-2">
                            <span
                              className={`inline-flex shrink-0 items-center rounded px-1.5 py-0.5 text-[10px] font-bold ${
                                day.isToday
                                  ? 'bg-[#DCFCE7] text-[#166534]'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              {shift.label}
                            </span>
                            <span className="truncate font-medium text-brand-navy">
                              {shift.staffName}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveShift(shift.id)}
                            aria-label={`Remove ${shift.staffName} from ${dept.name} on ${day.header}`}
                            className="shrink-0 rounded p-0.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : null}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}