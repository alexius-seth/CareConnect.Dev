'use client';

import { useState } from 'react';
import { X, Calendar } from 'lucide-react';
import { DepartmentInfo, OnCallShift, StaffOption } from '@/types/roster';

interface AddShiftModalProps {
  isOpen: boolean;
  departments: DepartmentInfo[];
  staffOptions: StaffOption[];
  onClose: () => void;
  onSave: (shift: Omit<OnCallShift, 'id'>) => void;
}

export function AddShiftModal({
  isOpen,
  departments,
  staffOptions,
  onClose,
  onSave,
}: AddShiftModalProps) {
  const [departmentId, setDepartmentId] = useState(departments[0]?.id ?? 'cardio');
  const [staffName, setStaffName] = useState(staffOptions[0]?.name ?? 'Arnel Domingo');
  const [starts, setStarts] = useState('25/12/2026  03:00 PM');
  const [ends, setEnds] = useState('26/12/2026  03:00 AM');
  const [label, setLabel] = useState('On call');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!staffName.trim()) return;

    // Infer the day column from the start date string (defaults to 'tue')
    let dayKey: OnCallShift['dayKey'] = 'tue';
    if (starts.includes('26/')) dayKey = 'wed';
    else if (starts.includes('27/')) dayKey = 'thu';
    else if (starts.includes('28/')) dayKey = 'fri';

    onSave({
      departmentId,
      staffName,
      dayKey,
      label: label.trim() || 'On call',
      untilTime: '08:00 PM',
      startsAt: starts,
      endsAt: ends,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-shift-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[1px]"
    >
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-xl sm:p-6">
        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          <h2
            id="add-shift-title"
            className="text-base font-bold text-[#1E3A5F]"
          >
            Add on-call shift
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-[#1E3A5F]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="shift-dept"
                className="mb-1 block text-[11px] font-medium text-slate-500"
              >
                Department
              </label>
              <select
                id="shift-dept"
                value={departmentId}
                onChange={(e) => setDepartmentId(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-[#1E3A5F] focus:border-[#4682B4] focus:outline-none focus:ring-1 focus:ring-[#4682B4]"
              >
                {departments.map((dept) => (
                  <option key={dept.id} value={dept.id}>
                    {dept.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="shift-staff"
                className="mb-1 block text-[11px] font-medium text-slate-500"
              >
                Staff
              </label>
              <select
                id="shift-staff"
                value={staffName}
                onChange={(e) => setStaffName(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-[#1E3A5F] focus:border-[#4682B4] focus:outline-none focus:ring-1 focus:ring-[#4682B4]"
              >
                {staffOptions.map((staff) => (
                  <option key={staff.id} value={staff.name}>
                    {staff.name} · {staff.departmentCode}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="shift-starts"
                className="mb-1 block text-[11px] font-medium text-slate-500"
              >
                Starts
              </label>
              <div className="relative">
                <input
                  id="shift-starts"
                  type="text"
                  value={starts}
                  onChange={(e) => setStarts(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 pr-8 text-xs text-[#1E3A5F] tabular-nums focus:border-[#4682B4] focus:outline-none focus:ring-1 focus:ring-[#4682B4]"
                />
                <Calendar className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </div>
            </div>

            <div>
              <label
                htmlFor="shift-ends"
                className="mb-1 block text-[11px] font-medium text-slate-500"
              >
                Ends
              </label>
              <div className="relative">
                <input
                  id="shift-ends"
                  type="text"
                  value={ends}
                  onChange={(e) => setEnds(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 pr-8 text-xs text-[#1E3A5F] tabular-nums focus:border-[#4682B4] focus:outline-none focus:ring-1 focus:ring-[#4682B4]"
                />
                <Calendar className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </div>
            </div>
          </div>

          <div className="w-full sm:w-1/2 sm:pr-1.5">
            <label
              htmlFor="shift-label"
              className="mb-1 block text-[11px] font-medium text-slate-500"
            >
              Label
            </label>
            <input
              id="shift-label"
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="On call"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-[#1E3A5F] focus:border-[#4682B4] focus:outline-none focus:ring-1 focus:ring-[#4682B4]"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-[#1E3A5F] transition hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#9EE0B8] px-4 py-1.5 text-xs font-bold text-[#1E3A5F] shadow-2xs transition hover:bg-[#89d6a7]"
            >
              Save shift
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}