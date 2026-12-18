// components/nurse-call/WardTabs.tsx
'use client';

import { WARD_TABS } from '@/data/mockNurseCall';
import { WardName } from '@/types/careconnect';

interface WardTabsProps {
  selectedWard: 'All wards' | WardName;
  onSelectWard: (ward: 'All wards' | WardName) => void;
}

export function WardTabs({ selectedWard, onSelectWard }: WardTabsProps) {
  return (
    <div className="flex items-center gap-5 overflow-x-auto border-b border-slate-200 px-1">
      {WARD_TABS.map((ward) => {
        const isActive = selectedWard === ward;
        return (
          <button
            key={ward}
            type="button"
            onClick={() => onSelectWard(ward)}
            className={`shrink-0 border-b-2 pb-2 text-xs font-semibold transition ${
              isActive
                ? 'border-[#1E3A5F] text-[#1E3A5F]'
                : 'border-transparent text-slate-500 hover:text-[#1E3A5F]'
            }`}
          >
            {ward}
          </button>
        );
      })}
    </div>
  );
}