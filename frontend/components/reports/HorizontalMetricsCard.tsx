// components/reports/HorizontalMetricsCard.tsx
import { HorizontalMetricBar } from '@/types/careconnect';

interface HorizontalMetricsCardProps {
  title: string;
  items: HorizontalMetricBar[];
  footerNote?: string;
}

export function HorizontalMetricsCard({
  title,
  items,
  footerNote,
}: HorizontalMetricsCardProps) {
  return (
    <section className="flex h-72 flex-col rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
      <h2 className="mb-3 shrink-0 text-sm font-bold text-[#1E3A5F]">{title}</h2>

      <div className="card-scroll flex-1 space-y-2.5 overflow-y-auto pr-1">
        {items.map((item) => {
          const pct = Math.min(100, (item.value / item.maxValue) * 100);
          return (
            <div
              key={item.id}
              className="grid grid-cols-12 items-center gap-2 text-[11px]"
            >
              <span className="col-span-5 truncate font-medium text-slate-600">
                {item.label}
              </span>
              <div className="col-span-5 h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full ${item.barColorClass}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="col-span-2 text-right font-semibold text-slate-700 tabular-nums">
                {item.displayValue}
              </span>
            </div>
          );
        })}
      </div>

      {footerNote && (
        <p className="mt-2 shrink-0 border-t border-slate-100 pt-2 text-[10px] text-slate-400">
          {footerNote}
        </p>
      )}
    </section>
  );
}