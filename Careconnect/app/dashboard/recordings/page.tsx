// app/dashboard/recordings/page.tsx
'use client';

import { useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { INITIAL_RECORDINGS, RECORDING_PERIODS } from '@/data/mockRecordings';
import { CallRecordingItem, RecordingPeriod } from '@/types/careconnect';
import { RecordingsTable } from '@/components/recordings/RecordingsTable';

export default function RecordingsPage() {
  const [period, setPeriod] = useState<RecordingPeriod>('7 days');
  const [recordings, setRecordings] =
    useState<CallRecordingItem[]>(INITIAL_RECORDINGS);
  const [notice, setNotice] = useState<string | null>(null);

  const showNotice = (text: string) => {
    setNotice(text);
    setTimeout(() => {
      setNotice((prev) => (prev === text ? null : prev));
    }, 2500);
  };

  const filteredRecordings = useMemo(() => {
    if (period === 'All') return recordings;
    const maxDays = period === '7 days' ? 7 : period === '14 days' ? 14 : 30;
    return recordings.filter((r) => r.daysAgo <= maxDays);
  }, [recordings, period]);

  return (
    <div className="space-y-3">
      {/* Right-Aligned Period Filter */}
      <div className="flex justify-end">
        <div className="w-36">
          <label
            htmlFor="recordings-period"
            className="mb-1 block text-[11px] font-medium text-slate-500"
          >
            Period
          </label>
          <div className="relative">
            <select
              id="recordings-period"
              value={period}
              onChange={(e) => setPeriod(e.target.value as RecordingPeriod)}
              className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-1.5 pr-8 pl-3 text-xs font-medium text-[#1E3A5F] shadow-2xs focus:border-[#4682B4] focus:outline-none"
            >
              {RECORDING_PERIODS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
          </div>
        </div>
      </div>

      {notice && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-[#1E3A5F]">
          {notice}
        </div>
      )}

      <RecordingsTable
        recordings={filteredRecordings}
        onDelete={(id) => {
          setRecordings((prev) => prev.filter((item) => item.id !== id));
          showNotice('Recording deleted.');
        }}
        onDownload={(item) =>
          showNotice(`Downloading recording for ${item.call}...`)
        }
      />
    </div>
  );
}