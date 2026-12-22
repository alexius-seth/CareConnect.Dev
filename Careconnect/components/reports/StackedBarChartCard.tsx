// components/reports/StackedBarChartCard.tsx
import { StackedBarPoint } from '@/types/reports';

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
  const highestTotal = Math.max(
    0,
    ...data.map((p) => p.primary + p.secondary + (p.tertiary ?? 0))
  );
  // At least 16, rounded so the four gridline steps are whole numbers
  const maxTotal = Math.max(16, Math.ceil(highestTotal / 4) * 4);
  const ticks = [4, 3, 2, 1, 0].map((step) => (maxTotal / 4) * step);

  return (
    <section className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
      <h2 className="mb-3 text-sm font-bold text-brand-navy">{title}</h2>

      <div className="pt-2">
        <div className="relative h-28">
          {/* Horizontal Gridlines */}
          {ticks.map((tick) => (
            <div
              key={tick}
              className="absolute inset-x-0 flex translate-y-1/2 items-center gap-2 text-[9px] leading-none text-slate-400"
              style={{ bottom: `${(tick / maxTotal) * 100}%` }}
            >
              <span className="w-4 text-right tabular-nums">{tick}</span>
              <div className="h-px flex-1 bg-slate-100" />
            </div>
          ))}

          {/* Bars */}
          <div className="absolute inset-y-0 right-0 left-6 flex justify-between gap-1.5">
            {data.map((point, idx) => {
              const segments = [
                { value: point.primary, colorClass: primaryColorClass },
                { value: point.secondary, colorClass: secondaryColorClass },
                { value: point.tertiary ?? 0, colorClass: tertiaryColorClass },
              ];
              return (
                <div key={idx} className="flex h-full flex-1 justify-center">
                  <div className="flex h-full w-full max-w-[14px] flex-col-reverse">
                    {segments.map(
                      (segment, segmentIdx) =>
                        segment.value > 0 && (
                          <div
                            key={segmentIdx}
                            className={`shrink-0 last:rounded-t-sm ${segment.colorClass ?? ''}`}
                            style={{
                              height: `${(segment.value / maxTotal) * 100}%`,
                            }}
                          />
                        )
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* X-Axis Labels */}
        <div className="mt-1.5 ml-6 flex justify-between gap-1.5 text-[9px] text-slate-400 tabular-nums">
          {data.map((point, idx) => (
            <span key={idx} className="h-3 flex-1 text-center">
              {point.label}
            </span>
          ))}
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