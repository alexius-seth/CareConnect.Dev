// components/layout/Sidebar.tsx
'use client';

import { useState } from 'react';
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
  Megaphone,
  BookUser,
  BarChart3,
  Mic,
  Settings,
  Users,
  Network,
  Sliders,
  Monitor,
  AppWindow,
  ChevronDown,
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
  Megaphone,
  BookUser,
  BarChart3,
  Mic,
  Settings,
  Users,
  Network,
  Sliders,
  Monitor,
  AppWindow,
};

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);

  const toggleMenu = (href: string) => {
    setExpandedMenus((prev) =>
      prev.includes(href) ? prev.filter((h) => h !== href) : [...prev, href]
    );
  };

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
        className={`fixed inset-y-0 left-0 z-40 flex h-dvh w-64 shrink-0 flex-col overflow-hidden bg-brand-blue text-white select-none transition-transform duration-200 ease-in-out lg:static lg:h-dvh lg:translate-x-0 lg:transition-[width] ${
          isOpen
            ? 'translate-x-0 lg:w-64'
            : '-translate-x-full lg:w-0'
        }`}
      >
        <div className="flex h-full w-64 flex-col">
          {/* Brand Header */}
          <div className="flex items-center justify-between gap-2 px-4 py-4">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 shrink-0 rounded-sm bg-brand-mint" />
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
              className="rounded-md p-1 text-white/80 transition hover:bg-brand-blue-hover hover:text-white lg:hidden"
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
              const isExpanded = expandedMenus.includes(item.href);
              const submenuId = `submenu-${item.href.split('/').pop()}`;

              return (
                <div key={item.href}>
                  <div
                    className={`flex items-center rounded-lg text-[13px] font-medium transition ${
                      isActive
                        ? 'bg-[#366A96] text-white shadow-xs'
                        : 'text-white/90 hover:bg-brand-blue-hover hover:text-white'
                    }`}
                  >
                    <Link
                      href={item.href}
                      onClick={() => {
                        if (window.innerWidth < 1024) onClose();
                      }}
                      className="flex min-w-0 flex-1 items-center justify-between rounded-lg px-2.5 py-1.5"
                    >
                      <span className="flex items-center gap-2.5">
                        <IconComponent className="h-4 w-4 shrink-0 opacity-90" />
                        <span className="whitespace-nowrap">{item.label}</span>
                      </span>

                      {item.badge !== undefined && item.badge > 0 && (
                        <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-mint px-1.5 text-[10px] font-bold text-brand-navy">
                          {item.badge}
                        </span>
                      )}
                    </Link>

                    {item.children && (
                      <button
                        type="button"
                        onClick={() => toggleMenu(item.href)}
                        aria-expanded={isExpanded}
                        aria-controls={submenuId}
                        aria-label={`${item.label} submenu`}
                        className="shrink-0 rounded-lg px-2.5 py-1.5"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {item.children && (
                    <ul
                      id={submenuId}
                      hidden={!isExpanded}
                      className="mt-0.5 space-y-0.5 pl-4"
                    >
                      {item.children.map((child) => {
                        const ChildIcon = ICON_MAP[child.icon] || LayoutGrid;

                        return (
                          <li key={child.label}>
                            {/* TODO: open this item's modal once it is designed */}
                            <button
                              type="button"
                              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-[13px] font-medium text-white/90 transition hover:bg-brand-blue-hover hover:text-white"
                            >
                              <ChildIcon className="h-4 w-4 shrink-0 opacity-90" />
                              <span className="whitespace-nowrap">{child.label}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}