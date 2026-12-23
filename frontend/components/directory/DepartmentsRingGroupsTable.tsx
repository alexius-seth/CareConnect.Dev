// components/directory/DepartmentsRingGroupsTable.tsx
'use client';

import { Phone } from 'lucide-react';
import { DirectoryDepartmentRow } from '@/types/directory';

interface DepartmentsRingGroupsTableProps {
  departments: DirectoryDepartmentRow[];
  onRingGroup: (dept: DirectoryDepartmentRow) => void;
}

export function DepartmentsRingGroupsTable({
  departments,
  onRingGroup,
}: DepartmentsRingGroupsTableProps) {
  return (
    <section className="flex h-[32rem] flex-col rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
      <div className="card-scroll flex-1 overflow-auto">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead className="sticky top-0 z-10 bg-slate-50/95">
            <tr className="border-b border-slate-200 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
              <th className="px-3 py-2.5">Department</th>
              <th className="px-3 py-2.5">Floor</th>
              <th className="px-3 py-2.5">Ring Group</th>
              <th className="px-3 py-2.5">On-Call Time</th>
              <th className="px-3 py-2.5">Online</th>
              <th className="px-3 py-2.5 text-right" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {departments.map((dept) => (
              <tr key={dept.id} className="hover:bg-slate-50/60">
                <td className="px-3 py-3 font-bold text-brand-navy">
                  {dept.department}
                </td>
                <td className="px-3 py-3 text-slate-600">{dept.floor}</td>
                <td className="px-3 py-3 text-slate-700 tabular-nums">
                  {dept.ringGroup}
                </td>
                <td className="px-3 py-3 text-slate-700 tabular-nums">
                  {dept.onCallTime}
                </td>
                <td className="px-3 py-3 text-slate-700 tabular-nums">
                  {dept.online}
                </td>
                <td className="px-3 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => onRingGroup(dept)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-brand-navy transition hover:bg-slate-50"
                  >
                    <Phone className="h-3 w-3 text-slate-500" />
                    <span>Ring group</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}