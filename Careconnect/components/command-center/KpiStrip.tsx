import { KpiMetric } from '@/types/commandCenter';

interface KpiStripProps {
  metrics: KpiMetric[];
}

export function KpiStrip({ metrics }: KpiStripProps) {
  return (
    <section
      aria-label="Key performance indicators"
      className="grid  grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
    >
      {metrics.map((metric) => (
        <div
          key={metric.id}
          className="rounded-xl border border-slate-200/80 bg-white px-4 py-3 shadow-2xs"
        >
          <p className="text-[11px] font-medium text-slate-500">
            {metric.label}
          </p>
          <p className="mt-1 text-2xl font-bold tracking-tight text-brand-navy tabular-nums sm:text-[26px]">
            {metric.value}
          </p>
        </div>
      ))}
    </section>
  );
}