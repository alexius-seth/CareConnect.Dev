// components/directory/StaffDirectoryTable.tsx
'use client';

import {
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { DirectoryStaffMember } from '@/types/directory';

interface StaffDirectoryTableProps {
  staff: DirectoryStaffMember[];
  pageSize: number;
  onPageSizeChange: (size: number) => void;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onCall: (name: string, ext: string) => void;
  onMessage: (name: string) => void;
}

function getStatusDot(status: DirectoryStaffMember['status']) {
  switch (status) {
    case 'Available':
      return 'bg-green-500';
    case 'On a call':
      return 'bg-brand-blue';
    case 'Busy':
      return 'bg-red-500';
    default:
      return 'bg-slate-300';
  }
}

export function StaffDirectoryTable({
  staff,
  pageSize,
  onPageSizeChange,
  page,
  totalPages,
  onPageChange,
  onCall,
  onMessage,
}: StaffDirectoryTableProps) {
  return (
    <section className="flex h-[35rem] flex-col rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
      <div className="card-scroll flex-1 overflow-auto">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead className="sticky top-0 z-10 bg-slate-50/95">
            <tr className="border-b border-slate-200 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
              <th className="px-3 py-2.5">Name</th>
              <th className="px-3 py-2.5">Department</th>
              <th className="px-3 py-2.5">Ext</th>
              <th className="px-3 py-2.5">Status</th>
              <th className="px-3 py-2.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {staff.map((member) => (
              <tr key={member.id} className="hover:bg-slate-50/60">
                <td className="px-3 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-blue text-[10px] font-bold text-white">
                      {member.initials}
                      <span
                        aria-hidden="true"
                        className={`absolute -right-0.5 -bottom-0.5 h-2 w-2 rounded-full ring-2 ring-white ${getStatusDot(
                          member.status
                        )}`}
                      />
                    </div>
                    <div className="leading-tight">
                      <p className="font-bold text-brand-navy">{member.name}</p>
                      <p className="text-[10px] text-slate-400">
                        {member.role} · {member.ext}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-2.5 font-medium text-slate-700">
                  {member.department}
                </td>
                <td className="px-3 py-2.5 font-medium text-slate-700 tabular-nums">
                  {member.ext}
                </td>
                <td className="px-3 py-2.5 font-medium text-slate-700">
                  {member.status}
                </td>
                <td className="px-3 py-2.5 text-right">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onCall(member.name, member.ext)}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-brand-navy transition hover:bg-slate-50"
                    >
                      <Phone className="h-3 w-3 text-slate-500" />
                      <span>Call</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onMessage(member.name)}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-brand-navy transition hover:bg-slate-50"
                    >
                      <MessageSquare className="h-3 w-3 text-slate-500" />
                      <span>Message</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="mt-3 flex shrink-0 flex-wrap items-center justify-between gap-2 pt-1 text-xs text-slate-500">
        <div className="flex items-center gap-1.5">
          <span>Show on page by</span>
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            aria-label="Rows per page"
            className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-xs font-semibold text-brand-navy focus:border-brand-blue focus:outline-none"
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            aria-label="Previous page"
            className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>

          {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              className={`px-1.5 text-xs tabular-nums ${
                p === page
                  ? 'font-bold text-brand-navy'
                  : 'text-slate-400 hover:text-brand-navy'
              }`}
            >
              {p}
            </button>
          ))}

          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            aria-label="Next page"
            className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 disabled:opacity-40"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}