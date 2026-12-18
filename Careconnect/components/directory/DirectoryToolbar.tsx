// components/directory/DirectoryToolbar.tsx
'use client';

import { Download, Upload, UserPlus } from 'lucide-react';
import { DirectoryTab } from '@/types/careconnect';

interface DirectoryToolbarProps {
  activeTab: DirectoryTab;
  onTabChange: (tab: DirectoryTab) => void;
  staffCountLabel: number;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onImport: () => void;
  onExport: () => void;
  onAddContact: () => void;
}

export function DirectoryToolbar({
  activeTab,
  onTabChange,
  staffCountLabel,
  searchQuery,
  onSearchChange,
  onImport,
  onExport,
  onAddContact,
}: DirectoryToolbarProps) {
  const tabs: { id: DirectoryTab; label: string }[] = [
    { id: 'staff', label: `Staff (${staffCountLabel})` },
    { id: 'departments', label: 'Department & Ring groups' },
    { id: 'dial-plan', label: 'Dial plan' },
    { id: 'contacts', label: 'Contacts' },
  ];

  return (
    <div className="space-y-3">
      {/* Right-Aligned Search Input */}
      <div className="flex justify-end">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search..."
          className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs text-[#1E3A5F] shadow-2xs placeholder:text-slate-400 focus:border-[#4682B4] focus:outline-none sm:w-64"
        />
      </div>

      {/* Tabs + Contacts Actions Row */}
      <div className="flex flex-col justify-between gap-2 border-b border-slate-200 sm:flex-row sm:items-end">
        <div className="flex items-center gap-6 overflow-x-auto">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={`shrink-0 border-b-2 pb-2 text-xs transition ${
                  isActive
                    ? 'border-[#1E3A5F] font-semibold text-[#1E3A5F]'
                    : 'border-transparent font-medium text-slate-500 hover:text-[#1E3A5F]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === 'contacts' && (
          <div className="flex items-center gap-2 pb-1.5">
            <button
              type="button"
              onClick={onImport}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#1E3A5F] transition hover:bg-slate-50"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Import</span>
            </button>
            <button
              type="button"
              onClick={onExport}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#1E3A5F] transition hover:bg-slate-50"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>Export</span>
            </button>
            <button
              type="button"
              onClick={onAddContact}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#9EE0B8] px-3 py-1.5 text-xs font-semibold text-[#1E3A5F] transition hover:bg-[#8AD6A8]"
            >
              <UserPlus className="h-3.5 w-3.5" />
              <span>Contact</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}