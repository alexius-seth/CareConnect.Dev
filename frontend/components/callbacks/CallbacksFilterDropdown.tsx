// components/callbacks/CallbacksFilterDropdown.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CallbackStatus } from '@/types/callbacks';

interface CallbacksFilterDropdownProps {
  value: CallbackStatus;
  onChange: (status: CallbackStatus) => void;
}

const OPTIONS: CallbackStatus[] = ['Open', 'Completed', 'Dismissed'];

export function CallbacksFilterDropdown({
  value,
  onChange,
}: CallbacksFilterDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <div ref={containerRef} className="relative inline-block text-left">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex min-w-28 items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-brand-navy shadow-2xs transition hover:bg-slate-50"
      >
        <span>{value}</span>
        <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-20 mt-1 w-32 overflow-hidden rounded-lg border border-slate-200 bg-white py-1 shadow-md"
        >
          {OPTIONS.map((option) => {
            const active = option === value;
            return (
              <button
                key={option}
                type="button"
                role="menuitem"
                onClick={() => {
                  onChange(option);
                  setOpen(false);
                }}
                className={`flex w-full items-center px-3 py-1.5 text-left text-xs transition ${
                  active
                    ? 'bg-slate-100 font-bold text-brand-navy'
                    : 'font-medium text-slate-700 hover:bg-slate-50'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}