// components/reports/CallDetailsRecordsCard.tsx
'use client';

import { useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CallDetailRecord } from '@/types/reports';

interface CallDetailsRecordsCardProps {
  records: CallDetailRecord[];
}

const DEFAULT_FILTERS = {
  search: '',
  type: 'All',
  status: 'All',
  period: '7 days',
};

const PERIOD_MAX_DAYS: Record<string, number> = {
  Today: 0,
  '7 days': 7,
  '30 days': 30,
};

// Fixed widths so columns stay in place whatever rows are shown
const COLUMN_WIDTHS = [
  'w-[13%]',
  'w-[9%]',
  'w-[19%]',
  'w-[20%]',
  'w-[11%]',
  'w-[7%]',
  'w-[7%]',
  'w-[14%]',
];

function getStatusPillClass(status: CallDetailRecord['status']) {
  switch (status) {
    case 'ANSWERED':
      return 'bg-emerald-50 text-emerald-700';
    case 'ABANDONED':
      return 'bg-amber-50 text-amber-700';
    default:
      return 'bg-red-50 text-red-600';
  }
}

export function CallDetailsRecordsCard({
  records,
}: CallDetailsRecordsCardProps) {
  // Edits stay in the draft until Apply is pressed
  const [draft, setDraft] = useState(DEFAULT_FILTERS);
  const [applied, setApplied] = useState(DEFAULT_FILTERS);

  const updateDraft = (changes: Partial<typeof DEFAULT_FILTERS>) =>
    setDraft((prev) => ({ ...prev, ...changes }));

  const filtered = useMemo(() => {
    const q = applied.search.trim().toLowerCase();
    return records.filter((r) => {
      const matchType =
        applied.type === 'All' || r.type === applied.type.toLowerCase();
      const matchStatus =
        applied.status === 'All' || r.status === applied.status;
      const matchPeriod = r.daysAgo <= PERIOD_MAX_DAYS[applied.period];
      const matchSearch =
        !q ||
        r.from.toLowerCase().includes(q) ||
        r.toName.toLowerCase().includes(q) ||
        r.disposition.toLowerCase().includes(q);
      return matchType && matchStatus && matchPeriod && matchSearch;
    });
  }, [records, applied]);

  return (
    <section className="flex h-[26rem] flex-col rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
      <div className="mb-3 flex shrink-0 items-center justify-between">
        <h2 className="text-sm font-bold text-brand-navy">
          Call details records
        </h2>
        <span className="text-[11px] font-medium text-slate-400 tabular-nums">
          {filtered.length} shown
        </span>
      </div>

      {/* Filters Row */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setApplied(draft);
        }}
        className="mb-3 grid shrink-0 grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5"
      >
        <input
          type="text"
          value={draft.search}
          onChange={(e) => updateDraft({ search: e.target.value })}
          aria-label="Search call records"
          placeholder="Name, number, ext"
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-brand-navy placeholder:text-slate-400 focus:border-brand-blue focus:outline-none"
        />

        <div className="relative">
          <select
            value={draft.type}
            onChange={(e) => updateDraft({ type: e.target.value })}
            aria-label="Filter by call type"
            className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-1.5 pr-8 pl-3 text-xs text-brand-navy focus:border-brand-blue focus:outline-none"
          >
            <option value="All">All</option>
            <option value="Inbound">Inbound</option>
            <option value="Internal">Internal</option>
          </select>
          <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
        </div>

        <div className="relative">
          <select
            value={draft.status}
            onChange={(e) => updateDraft({ status: e.target.value })}
            aria-label="Filter by call status"
            className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-1.5 pr-8 pl-3 text-xs text-brand-navy focus:border-brand-blue focus:outline-none"
          >
            <option value="All">All</option>
            <option value="ANSWERED">Answered</option>
            <option value="ABANDONED">Abandoned</option>
            <option value="MISSED">Missed</option>
          </select>
          <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
        </div>

        <div className="relative">
          <select
            value={draft.period}
            onChange={(e) => updateDraft({ period: e.target.value })}
            aria-label="Filter by period"
            className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-1.5 pr-8 pl-3 text-xs text-brand-navy focus:border-brand-blue focus:outline-none"
          >
            <option value="Today">Today</option>
            <option value="7 days">7 days</option>
            <option value="30 days">30 days</option>
          </select>
          <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
        </div>

        <button
          type="submit"
          className="rounded-lg bg-brand-mint px-4 py-1.5 text-xs font-semibold text-brand-navy transition hover:bg-brand-mint-hover"
        >
          Apply
        </button>
      </form>

      {/* Table */}
      <div className="card-scroll flex-1 overflow-auto [scrollbar-gutter:stable]">
        <table className="w-full min-w-[880px] table-fixed border-collapse text-left">
          <colgroup>
            {COLUMN_WIDTHS.map((width, idx) => (
              <col key={idx} className={width} />
            ))}
          </colgroup>
          <thead className="sticky top-0 z-10 bg-slate-50/95">
            <tr className="border-b border-slate-200 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
              <th className="px-3 py-2">Time</th>
              <th className="px-3 py-2">Type</th>
              <th className="px-3 py-2">From</th>
              <th className="px-3 py-2">To</th>
              <th className="px-3 py-2">Status</th>
              <th className="px-3 py-2 text-right">Wait</th>
              <th className="px-3 py-2 text-right">Talk</th>
              <th className="px-3 py-2">Disposition</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-[11px]">
            {filtered.map((rec) => (
              <tr key={rec.id} className="h-12 hover:bg-slate-50/60">
                <td className="px-3 py-2.5 whitespace-nowrap text-slate-600 tabular-nums">
                  {rec.time}
                </td>
                <td className="px-3 py-2.5">
                  <span className="inline-block rounded-full border border-slate-200 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                    {rec.type}
                  </span>
                </td>
                <td className="px-3 py-2.5 font-medium text-brand-navy tabular-nums">
                  {rec.from}
                </td>
                <td className="px-3 py-2.5 leading-tight">
                  <p className="font-medium text-brand-navy">{rec.toName}</p>
                  {rec.toSub && (
                    <p className="text-[10px] text-slate-400">{rec.toSub}</p>
                  )}
                </td>
                <td className="px-3 py-2.5">
                  <span
                    className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${getStatusPillClass(
                      rec.status
                    )}`}
                  >
                    {rec.status}
                  </span>
                </td>
                <td className="px-3 py-2.5 text-right text-slate-600 tabular-nums">
                  {rec.wait}
                </td>
                <td className="px-3 py-2.5 text-right text-slate-600 tabular-nums">
                  {rec.talk}
                </td>
                <td className="px-3 py-2.5 text-slate-600">
                  {rec.disposition}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={COLUMN_WIDTHS.length}
                  className="px-3 py-10 text-center text-xs text-slate-500"
                >
                  No call records match these filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}