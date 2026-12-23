// components/nurse-call/RoomAssignmentsTable.tsx
'use client';

import { ChevronDown } from 'lucide-react';
import { AVAILABLE_NURSES } from '@/data/mockNurseCall';
import { WardRoom } from '@/types/nurseCall';

interface RoomAssignmentsTableProps {
  rooms: WardRoom[];
  onAssignNurse: (roomId: string, nurseName: string) => void;
}

export function RoomAssignmentsTable({
  rooms,
  onAssignNurse,
}: RoomAssignmentsTableProps) {
  return (
    <section className="flex h-96 flex-col rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
      <div className="mb-3 shrink-0">
        <h2 className="text-base font-bold text-brand-navy">Room Assignments</h2>
      </div>

      <div className="card-scroll flex-1 overflow-auto pr-1">
        <table className="w-full min-w-[520px] border-collapse text-left">
          <thead className="sticky top-0 z-10 bg-slate-50">
            <tr className="border-b border-slate-200 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
              <th className="px-2 py-2">Room</th>
              <th className="px-2 py-2">Ward</th>
              <th className="px-2 py-2">Assigned Nurse</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {rooms.map((room) => (
              <tr key={room.id} className="hover:bg-slate-50/60">
                <td className="px-2 py-2.5">
                  <span className="font-bold text-brand-navy">
                    {room.roomNumber}
                  </span>{' '}
                  <span className="text-[11px] text-slate-400">
                    {room.bedsLabel}
                  </span>
                </td>
                <td className="px-2 py-2.5 font-medium text-slate-600">
                  {room.ward}
                </td>
                <td className="px-2 py-2.5">
                  <div className="relative inline-block w-48">
                    <select
                      value={room.assignedNurse}
                      onChange={(e) => onAssignNurse(room.id, e.target.value)}
                      aria-label={`Assign nurse for room ${room.roomNumber}`}
                      className="w-full appearance-none rounded-md border border-slate-200 bg-slate-50/70 py-1.5 pr-8 pl-2.5 text-[11px] font-semibold text-brand-navy focus:border-brand-blue focus:outline-none"
                    >
                      {AVAILABLE_NURSES.map((nurse) => (
                        <option key={nurse} value={nurse}>
                          {nurse}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}