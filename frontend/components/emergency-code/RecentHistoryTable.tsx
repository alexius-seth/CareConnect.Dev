'use client';

import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { EmergencyCodeHistoryItem } from '@/types/emergency';
import { EMERGENCY_CODE_MAP } from '@/data/emergencyCodes';

interface RecentHistoryTableProps {
  history: EmergencyCodeHistoryItem[];
}

export function RecentHistoryTable({ history }: RecentHistoryTableProps) {
  const [pageSize, setPageSize] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(history.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedRows = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return history.slice(start, start + pageSize);
  }, [history, safePage, pageSize]);

  const handlePageSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setPageSize(Number(e.target.value));
    setCurrentPage(1);
  };

  return (
    <section
      aria-labelledby="recent-history-heading"
      className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs sm:p-5"
    >
      <h2
        id="recent-history-heading"
        className="mb-3 text-sm font-bold text-brand-navy"
      >
        Recent history
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr className="border-y border-slate-100 bg-slate-50/70 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
              <th className="py-2 pl-3 pr-4">Code</th>
              <th className="px-4 py-2">Location</th>
              <th className="px-4 py-2">Called</th>
              <th className="px-4 py-2">By</th>
              <th className="px-4 py-2">First Response</th>
              <th className="px-4 py-2">Duration</th>
              <th className="py-2 pl-4 pr-3">Outcome</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-[11px] font-medium text-brand-navy">
            {paginatedRows.map((row) => {
              const def = EMERGENCY_CODE_MAP[row.codeKey];

              return (
                <tr key={row.id} className="transition hover:bg-slate-50/60">
                  <td className="py-2.5 pl-0 pr-4">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`h-7 w-1 shrink-0 rounded-full ${def.accentBar}`}
                        aria-hidden="true"
                      />
                      <span className="font-semibold text-brand-navy">
                        {def.label}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="font-semibold text-brand-navy">
                      {row.room}
                    </div>
                    <div className="text-[10px] text-slate-500">
                      {row.department}
                    </div>
                  </td>
                  <td className="px-4 py-2.5 text-slate-700 tabular-nums">
                    {row.calledAtFormatted}
                  </td>
                  <td className="px-4 py-2.5 text-slate-700">{row.calledBy}</td>
                  <td className="px-4 py-2.5 text-slate-700 tabular-nums">
                    {row.firstResponse}
                  </td>
                  <td className="px-4 py-2.5 text-slate-700 tabular-nums">
                    {row.duration}
                  </td>
                  <td className="py-2.5 pl-4 pr-3 text-slate-700">
                    {row.outcome}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer: Page size + Pagination */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 text-[11px] text-slate-500">
        <div className="flex items-center gap-2">
          <label htmlFor="history-page-size">Show on page by</label>
          <select
            id="history-page-size"
            value={pageSize}
            onChange={handlePageSizeChange}
            className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[11px] font-semibold text-brand-navy focus:border-brand-blue focus:outline-none"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={safePage === 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            aria-label="Previous page"
            className="flex h-5 w-5 items-center justify-center rounded-full bg-[#6EE7B7] text-brand-navy transition hover:bg-[#34D399] disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>

          {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
            (page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                className={`flex h-5 min-w-5 items-center justify-center rounded px-1 text-[11px] tabular-nums transition ${
                  page === safePage
                    ? 'font-bold text-brand-navy'
                    : 'font-medium text-slate-400 hover:text-slate-700'
                }`}
              >
                {page}
              </button>
            )
          )}

          <button
            type="button"
            disabled={safePage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            aria-label="Next page"
            className="flex h-5 w-5 items-center justify-center rounded-full bg-[#6EE7B7] text-brand-navy transition hover:bg-[#34D399] disabled:opacity-40"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}