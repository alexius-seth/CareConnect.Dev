// components/layout/Sidebar.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutGrid,
  Headphones,
  BellRing,
  Bell,
  ListChecks,
  PhoneForwarded,
  MessageSquareText,
  CalendarCheck,
  Send,
  Voicemail,
  Megaphone,
  BookUser,
  Printer,
  BarChart3,
  Mic,
  Settings,
  Users,
  Network,
  Sliders,
  X,
  LucideIcon,
} from 'lucide-react';
import { NAV_ITEMS } from '@/data/navigation';

const ICON_MAP: Record<string, LucideIcon> = {
  LayoutGrid,
  Headphones,
  BellRing,
  Bell,
  ListChecks,
  PhoneForwarded,
  MessageSquareText,
  CalendarCheck,
  Send,
  Voicemail,
  Megaphone,
  BookUser,
  Printer,
  BarChart3,
  Mic,
  Settings,
  Users,
  Network,
  Sliders,
};

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-30 bg-slate-900/40 transition-opacity duration-200 ease-in-out lg:hidden ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex h-dvh w-64 shrink-0 flex-col overflow-hidden bg-[#4682B4] text-white select-none transition-transform duration-200 ease-in-out lg:static lg:h-dvh lg:translate-x-0 lg:transition-[width] ${
          isOpen
            ? 'translate-x-0 lg:w-64'
            : '-translate-x-full lg:w-0'
        }`}
      >
        <div className="flex h-full w-64 flex-col">
          {/* Brand Header */}
          <div className="flex items-center justify-between gap-2 px-4 py-4">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 shrink-0 rounded-sm bg-[#9EE0B8]" />
              <div className="leading-tight">
                <p className="text-sm font-bold tracking-tight text-white">
                  CareConnect
                </p>
                <p className="text-[10px] font-medium text-blue-100/95">
                  Hospital Unified Communications
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation sidebar"
              className="rounded-md p-1 text-white/80 transition hover:bg-[#3B719F] hover:text-white lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Navigation Links (only scrollable area) */}
          <nav className="sidebar-scroll flex-1 space-y-0.5 overflow-y-auto px-2.5 pb-3">
            {NAV_ITEMS.map((item) => {
              const IconComponent = ICON_MAP[item.icon] || LayoutGrid;
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    if (window.innerWidth < 1024) onClose();
                  }}
                  className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition ${
                    isActive
                      ? 'bg-[#366A96] text-white shadow-xs'
                      : 'text-white/90 hover:bg-[#3B719F] hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <IconComponent className="h-4 w-4 shrink-0 opacity-90" />
                    <span className="whitespace-nowrap">{item.label}</span>
                  </span>

                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#9EE0B8] px-1.5 text-[10px] font-bold text-[#1E3A5F]">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}