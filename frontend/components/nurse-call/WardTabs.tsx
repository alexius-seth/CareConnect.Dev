// components/nurse-call/WardTabs.tsx
'use client';

import { WARD_TABS } from '@/data/mockNurseCall';
import { WardName } from '@/types/nurseCall';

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
                ? 'border-brand-navy text-brand-navy'
                : 'border-transparent text-slate-500 hover:text-brand-navy'
            }`}
          >
            {ward}
          </button>
        );
      })}
    </div>
  );
}