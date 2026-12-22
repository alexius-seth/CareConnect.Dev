// components/overhead-paging/RecentPagesCard.tsx
'use client';

import { Play } from 'lucide-react';
import { RecentPageItem } from '@/types/overheadPaging';

interface RecentPagesCardProps {
  pages: RecentPageItem[];
  onPlayPage: (item: RecentPageItem) => void;
}

export function RecentPagesCard({ pages, onPlayPage }: RecentPagesCardProps) {
  return (
    <section className="flex h-[24rem] flex-col rounded-xl border border-slate-200/80 bg-white p-5 shadow-2xs">
      <h2 className="mb-3 shrink-0 text-base font-bold text-brand-navy">
        Recent pages
      </h2>

      <div className="card-scroll flex-1 overflow-y-auto pr-1">
        <div className="divide-y divide-slate-100">
          {pages.map((item) => {
            const isAlert = item.zoneBadgeVariant === 'alert';
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-1"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                      isAlert
                        ? 'bg-red-50 text-red-500'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {item.zoneBadge}
                  </span>

                  <div className="min-w-0">
                    <p className="text-xs leading-snug font-semibold text-brand-navy">
                      {item.message}
                    </p>
                    <p className="mt-0.5 text-[10px] text-slate-400">
                      {item.meta}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onPlayPage(item)}
                  aria-label={`Play page: ${item.message}`}
                  className="shrink-0 rounded-full p-1.5 text-brand-navy transition hover:bg-slate-100"
                >
                  <Play className="h-4 w-4 stroke-[1.75]" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}