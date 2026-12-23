'use client';

import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { CurrentOnCallGrid } from '@/components/on-call-roster/CurrentOnCallGrid';
import { RosterScheduleTable } from '@/components/on-call-roster/RosterScheduleTable';
import { AddShiftModal } from '@/components/on-call-roster/AddShiftModal';
import {
  DEPARTMENTS,
  STAFF_OPTIONS,
  getInitialShifts,
  getRosterDays,
} from '@/data/mockOnCallRoster';
import { OnCallShift, RosterDayColumn } from '@/types/roster';

export default function OnCallRosterPage() {
  const [shifts, setShifts] = useState<OnCallShift[]>([]);
  const [days, setDays] = useState<RosterDayColumn[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Read the date in the browser: this page is prerendered at build time
  useEffect(() => {
    const timeout = setTimeout(() => {
      const today = new Date();
      setDays(getRosterDays(today));
      setShifts(getInitialShifts(today));
    }, 0);
    return () => clearTimeout(timeout);
  }, []);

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

  if (days.length === 0) {
    return (
      <div
        className="mt-3 h-96 animate-pulse rounded-xl bg-slate-200/60"
        aria-hidden="true"
      />
    );
  }

  return (
    <div className="space-y-4 pt-3">
      {/* Top Action Row */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-brand-mint px-3.5 py-1.5 text-xs font-bold text-brand-navy shadow-2xs transition hover:bg-brand-mint-hover"
        >
          <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
          <span>Add shift</span>
        </button>
      </div>

      {/* 2x5 Department Summary Cards */}
      <CurrentOnCallGrid
        departments={DEPARTMENTS}
        shifts={shifts}
        todayKey={days[0].key}
      />

      {/* Weekly Schedule Matrix */}
      <RosterScheduleTable
        departments={DEPARTMENTS}
        days={days}
        shifts={shifts}
        onRemoveShift={handleRemoveShift}
      />

      {/* Add On-Call Shift Modal */}
      <AddShiftModal
        isOpen={isModalOpen}
        departments={DEPARTMENTS}
        days={days}
        staffOptions={STAFF_OPTIONS}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveShift}
      />
    </div>
  );
}