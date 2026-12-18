'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, ChevronDown } from 'lucide-react';
import { NAV_ITEMS } from '@/data/navigation';
import { LiveClock } from './LiveClock';

interface HeaderProps {
  onToggleSidebar: () => void;
}

const PRESENCE_OPTIONS = [
  { label: 'Online', color: 'bg-green-600' },
  { label: 'Busy', color: 'bg-red-600' },
  { label: 'Away', color: 'bg-amber-500' },
  { label: 'Offline', color: 'bg-slate-400' },
] as const;

export function Header({ onToggleSidebar }: HeaderProps) {
  const pathname = usePathname();
  const [presence, setPresence] = useState<(typeof PRESENCE_OPTIONS)[number]>(
    PRESENCE_OPTIONS[0]
  );
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const activeNav = NAV_ITEMS.find(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`)
  );
  const activeTabTitle = activeNav ? activeNav.label : 'Callabacks';
  const activeTabTitle = activeNav ? activeNav.label : 'Contact Center';
  const activeTabTitle = activeNav ? activeNav.label : 'Operator Panel';

  return (
    <header className="flex mb-4 min-h-16 shrink-0 items-center justify-between gap-2 bg-[#FFFFFF] px-3 py-2 sm:px-4">
      {/* Left: Menu Button tight beside Active Tab + Date/Day/Time */}
      <div className="flex min-w-0 items-start gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Toggle navigation sidebar"
          className="mt-0.5 shrink-0 rounded-md p-1 text-[#1E3A5F] transition hover:bg-slate-200/70"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="min-w-0">
          <h1 className="text-lg font-bold leading-snug text-[#1E3A5F] sm:text-xl">
            {activeTabTitle}
          </h1>
          <LiveClock />
        </div>
      </div>

      {/* Right: Agent Presence Selector + User Info */}
      <div className="flex shrink-0 items-center gap-3 sm:gap-4">
        <div className="relative">
          <button
            type="button"
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50 sm:px-3"
          >
            <span className={`h-2 w-2 shrink-0 rounded-full ${presence.color}`} />
            <span>{presence.label}</span>
            <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 z-30 mt-1 w-36 rounded-lg border border-slate-200 bg-white py-1 shadow-lg">
              {PRESENCE_OPTIONS.map((option) => (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => {
                    setPresence(option);
                    setDropdownOpen(false);
                  }}
                  className="flex w-full items-center gap-2.5 px-3 py-1.5 text-left text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  <span className={`h-2 w-2 rounded-full ${option.color}`} />
                  <span>{option.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="hidden text-right md:block">
          <p className="text-sm font-bold leading-tight text-[#1E3A5F]">
            System Administrator
          </p>
          <p className="mt-0.5 text-[11px] font-medium text-slate-600 tabular-nums">
            Department Name • Ext 1000
          </p>
        </div>
      </div>
    </header>
  );
}