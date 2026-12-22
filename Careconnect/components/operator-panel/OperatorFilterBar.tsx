// components/operator-panel/OperatorFilterBar.tsx
'use client';

import { ChevronDown, Search } from 'lucide-react';
import { PRESENCE_LEGEND } from '@/data/mockOperatorPanel';
import { PresenceStatus } from '@/types/operatorPanel';

interface OperatorFilterBarProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  selectedDepartment: string;
  onDepartmentChange: (val: string) => void;
  departments: string[];
  selectedStatus: PresenceStatus | 'All';
  onStatusToggle: (status: PresenceStatus) => void;
}

export function OperatorFilterBar({
  searchQuery,
  onSearchChange,
  selectedDepartment,
  onDepartmentChange,
  departments,
  selectedStatus,
  onStatusToggle,
}: OperatorFilterBarProps) {
  return (
    <div className="flex flex-col justify-between gap-3 xl:flex-row xl:items-center">
      {/* Status Legend */}
      <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-[11px] font-medium text-slate-600">
        {PRESENCE_LEGEND.map((item) => {
          const isSelected = selectedStatus === item.status;
          return (
            <button
              key={item.status}
              type="button"
              onClick={() => onStatusToggle(item.status)}
              className={`inline-flex items-center gap-1.5 rounded-md px-1 py-0.5 transition ${
                isSelected
                  ? 'bg-white font-bold text-brand-navy ring-1 ring-slate-300'
                  : 'hover:text-brand-navy'
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${item.dotClass}`} />
              <span>{item.status}</span>
            </button>
          );
        })}
      </div>

      {/* Search & Department Filter */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative w-full sm:w-56">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search name, ext, role..."
            className="w-full rounded-lg border border-slate-200 bg-white py-1.5 pr-3 pl-8 text-xs text-brand-navy placeholder:text-slate-400 focus:border-brand-blue focus:outline-none"
          />
        </div>

        <div className="relative w-full sm:w-44">
          <select
            value={selectedDepartment}
            onChange={(e) => onDepartmentChange(e.target.value)}
            aria-label="Filter by department"
            className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-1.5 pr-8 pl-3 text-xs font-medium text-slate-700 focus:border-brand-blue focus:outline-none"
          >
            <option value="All">All departments</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
        </div>
      </div>
    </div>
  );
}