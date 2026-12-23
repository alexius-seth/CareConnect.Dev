// components/recordings/RecordingsTable.tsx
'use client';

import { Trash2 } from 'lucide-react';
import { CallRecordingItem } from '@/types/recordings';
import { RecordingAudioPlayer } from './RecordingAudioPlayer';

interface RecordingsTableProps {
  recordings: CallRecordingItem[];
  onDelete: (id: string) => void;
  onDownload: (item: CallRecordingItem) => void;
}

export function RecordingsTable({
  recordings,
  onDelete,
  onDownload,
}: RecordingsTableProps) {
  return (
    <section className="flex h-[32rem] flex-col rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
      <div className="card-scroll flex-1 overflow-auto">
        <table className="w-full min-w-[820px] border-collapse text-left">
          <thead className="sticky top-0 z-10 bg-slate-50/95">
            <tr className="border-b border-slate-200 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
              <th className="px-3 py-2.5">When</th>
              <th className="px-3 py-2.5">Call</th>
              <th className="px-3 py-2.5">Type</th>
              <th className="px-3 py-2.5">Length</th>
              <th className="px-3 py-2.5">Recording</th>
              <th className="px-3 py-2.5">By</th>
              <th className="px-3 py-2.5 text-right" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {recordings.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50/60">
                <td className="px-3 py-3 whitespace-nowrap text-slate-700 tabular-nums">
                  {item.when}
                </td>
                <td className="px-3 py-3 font-bold text-brand-navy">
                  {item.call}
                </td>
                <td className="px-3 py-3 text-slate-700">{item.type}</td>
                <td className="px-3 py-3 font-bold text-brand-navy tabular-nums">
                  {item.length}
                </td>
                <td className="px-3 py-3">
                  <RecordingAudioPlayer
                    durationSeconds={item.durationSeconds}
                    lengthLabel={item.length}
                    onDownload={() => onDownload(item)}
                  />
                </td>
                <td className="px-3 py-3 font-bold text-brand-navy">
                  {item.by}
                </td>
                <td className="px-3 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => onDelete(item.id)}
                    aria-label={`Delete recording for ${item.call}`}
                    className="rounded-md p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </td>
              </tr>
            ))}
            {recordings.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-3 py-10 text-center text-xs text-slate-400"
                >
                  No recordings found for the selected period.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}