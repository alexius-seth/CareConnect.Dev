// components/reports/StackedBarChartCard.tsx
import { StackedBarPoint } from '@/types/careconnect';

interface StackedBarChartCardProps {
  title: string;
  data: StackedBarPoint[];
  primaryLabel: string;
  primaryColorClass: string;
  secondaryLabel: string;
  secondaryColorClass: string;
  tertiaryLabel?: string;
  tertiaryColorClass?: string;
}

export function StackedBarChartCard({
  title,
  data,
  primaryLabel,
  primaryColorClass,
  secondaryLabel,
  secondaryColorClass,
  tertiaryLabel,
  tertiaryColorClass,
}: StackedBarChartCardProps) {
  const maxTotal = 16;

  return (
    <section className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
      <h2 className="mb-3 text-sm font-bold text-[#1E3A5F]">{title}</h2>

      <div className="relative h-36 pt-2">
        {/* Horizontal Gridlines */}
        {[16, 11, 8, 4, 0].map((tick) => (
          <div
            key={tick}
            className="flex h-[25%] items-start gap-2 text-[9px] text-slate-400"
          >
            <span className="w-4 text-right tabular-nums">{tick}</span>
            <div className="mt-1.5 h-px flex-1 bg-slate-100" />
          </div>
        ))}

        {/* Bars */}
        <div className="absolute inset-x-6 top-2 bottom-4 flex items-end justify-between gap-1.5">
          {data.map((point, idx) => {
            const pPct = (point.primary / maxTotal) * 100;
            const sPct = (point.secondary / maxTotal) * 100;
            return (
              <div
                key={idx}
                className="flex h-full flex-1 flex-col items-center justify-end"
              >
                <div className="flex w-full max-w-[14px] flex-col-reverse overflow-hidden rounded-t-sm">
                  {point.primary > 0 && (
                    <div
                      className={primaryColorClass}
                      style={{ height: `${Math.max(pPct, 4)}px` }}
                    />
                  )}
                  {point.secondary > 0 && (
                    <div
                      className={secondaryColorClass}
                      style={{ height: `${Math.max(sPct, 4)}px` }}
                    />
                  )}
                </div>
                <span className="mt-1 h-3 text-[9px] text-slate-400 tabular-nums">
                  {point.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-2 flex flex-wrap items-center gap-3 text-[10px] font-medium text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <span className={`h-2 w-2 rounded-xs ${primaryColorClass}`} />
          {primaryLabel}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className={`h-2 w-2 rounded-xs ${secondaryColorClass}`} />
          {secondaryLabel}
        </span>
        {tertiaryLabel && tertiaryColorClass && (
          <span className="inline-flex items-center gap-1.5">
            <span className={`h-2 w-2 rounded-xs ${tertiaryColorClass}`} />
            {tertiaryLabel}
          </span>
        )}
      </div>
    </section>
  );
}