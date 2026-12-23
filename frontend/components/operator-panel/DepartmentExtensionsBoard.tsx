// components/operator-panel/DepartmentExtensionsBoard.tsx
'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Phone } from 'lucide-react';
import { OperatorDepartmentGroup, PresenceStatus } from '@/types/operatorPanel';

const VISIBLE_COUNT = 3;

// Filtering can shrink a list below the position it was scrolled to
function clampOffset(offset: number, total: number) {
  return Math.min(Math.max(0, offset), Math.max(0, total - VISIBLE_COUNT));
}

interface DepartmentExtensionsBoardProps {
  groups: OperatorDepartmentGroup[];
  onDialExtension: (targetLabel: string, ext: string) => void;
}

function getStatusDot(status: PresenceStatus) {
  switch (status) {
    case 'Available':
      return 'bg-green-600';
    case 'On a call':
      return 'bg-brand-navy';
    case 'Busy':
      return 'bg-red-600';
    case 'DND':
      return 'bg-red-950';
    case 'Away':
      return 'bg-amber-600';
    case 'Break':
      return 'bg-purple-700';
    default:
      return 'bg-slate-400';
  }
}

export function DepartmentExtensionsBoard({
  groups,
  onDialExtension,
}: DepartmentExtensionsBoardProps) {
  const [offsets, setOffsets] = useState<Record<string, number>>({});

  const handleShift = (deptId: string, delta: number, total: number) => {
    setOffsets((prev) => {
      const current = clampOffset(prev[deptId] ?? 0, total);
      return { ...prev, [deptId]: clampOffset(current + delta, total) };
    });
  };

  return (
    <section className="card-scroll flex-1 space-y-4 overflow-y-auto rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
      {groups.length === 0 ? (
        <div className="flex h-64 items-center justify-center text-xs font-medium text-slate-500">
          No matching extensions or departments found.
        </div>
      ) : (
        groups.map((group) => {
          const offset = clampOffset(
            offsets[group.id] ?? 0,
            group.extensions.length
          );
          const visibleCards = group.extensions.slice(
            offset,
            offset + VISIBLE_COUNT
          );
          const canPrev = offset > 0;
          const canNext = offset + VISIBLE_COUNT < group.extensions.length;

          return (
            <div key={group.id} className="space-y-2.5">
              {/* Department Header Row */}
              <div className="flex items-center justify-between gap-2">
                <div className="leading-tight">
                  <h2 className="text-sm font-bold text-brand-navy sm:text-base">
                    {group.department}
                  </h2>
                  <p className="text-[11px] font-medium text-slate-400">
                    {group.floor}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onDialExtension(
                      `${group.department} Ring Group`,
                      group.ringGroupExt
                    )
                  }
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-brand-mint px-3 py-1.5 text-xs font-semibold text-brand-navy transition hover:bg-brand-mint-hover"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Ring group {group.ringGroupExt}</span>
                </button>
              </div>

              {/* Extension Cards Row with Left/Right Carousel Chevrons */}
              <div className="relative flex items-center">
                <button
                  type="button"
                  onClick={() => handleShift(group.id, -1, group.extensions.length)}
                  disabled={!canPrev}
                  aria-label={`Previous ${group.department} extensions`}
                  className="z-10 -ml-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700 shadow-2xs transition hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>

                <div className="grid flex-1 grid-cols-1 gap-2.5 px-1.5 sm:grid-cols-3">
                  {visibleCards.map((person) => (
                    <button
                      key={`${group.id}-${person.id}`}
                      type="button"
                      onClick={() => onDialExtension(person.name, person.ext)}
                      className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white px-3 py-2.5 text-left transition hover:border-brand-blue/50 hover:bg-slate-50/70"
                    >
                      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-200/80 text-xs font-bold text-slate-500">
                        <span
                          aria-hidden="true"
                          className={`absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full ring-2 ring-white ${getStatusDot(
                            person.status
                          )}`}
                        />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-brand-navy">
                          {person.name}
                        </p>
                        <p className="mt-0.5 truncate text-[10px] font-medium text-slate-400 tabular-nums">
                          {person.ext} · {person.status}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => handleShift(group.id, 1, group.extensions.length)}
                  disabled={!canNext}
                  aria-label={`Next ${group.department} extensions`}
                  className="z-10 -mr-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700 shadow-2xs transition hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })
      )}
    </section>
  );
}