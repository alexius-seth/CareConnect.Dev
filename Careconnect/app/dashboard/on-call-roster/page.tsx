'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { CurrentOnCallGrid } from '@/components/on-call-roster/CurrentOnCallGrid';
import { RosterScheduleTable } from '@/components/on-call-roster/RosterScheduleTable';
import { AddShiftModal } from '@/components/on-call-roster/AddShiftModal';
import {
  DEPARTMENTS,
  INITIAL_SHIFTS,
  ROSTER_DAYS,
  STAFF_OPTIONS,
} from '@/data/onCallRoster';
import { OnCallShift } from '@/types/roster';

export default function OnCallRosterPage() {
  const [shifts, setShifts] = useState<OnCallShift[]>(INITIAL_SHIFTS);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleRemoveShift = (shiftId: string) => {
    setShifts((prev) => prev.filter((s) => s.id !== shiftId));
  };

  const handleSaveShift = (newShiftData: Omit<OnCallShift, 'id'>) => {
    setShifts((prev) => {
      // Replace existing shift for the same department + day if present
      const filtered = prev.filter(
        (s) =>
          !(
            s.departmentId === newShiftData.departmentId &&
            s.dayKey === newShiftData.dayKey
          )
      );
      return [
        ...filtered,
        {
          ...newShiftData,
          id: `sh-${crypto.randomUUID()}`,
        },
      ];
    });
  };

  return (
    <div className="space-y-4 pt-3">
      {/* Top Action Row */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#9EE0B8] px-3.5 py-1.5 text-xs font-bold text-[#1E3A5F] shadow-2xs transition hover:bg-[#89d6a7]"
        >
          <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
          <span>Add shift</span>
        </button>
      </div>

      {/* 2x5 Department Summary Cards */}
      <CurrentOnCallGrid departments={DEPARTMENTS} shifts={shifts} />

      {/* Weekly Schedule Matrix */}
      <RosterScheduleTable
        departments={DEPARTMENTS}
        days={ROSTER_DAYS}
        shifts={shifts}
        onRemoveShift={handleRemoveShift}
      />

      {/* Add On-Call Shift Modal */}
      <AddShiftModal
        isOpen={isModalOpen}
        departments={DEPARTMENTS}
        staffOptions={STAFF_OPTIONS}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveShift}
      />
    </div>
  );
}