// components/reports/ReportsKpiStrip.tsx
import { ReportKpiItem } from '@/types/careconnect';

interface ReportsKpiStripProps {
  items: ReportKpiItem[];
}

export function ReportsKpiStrip({ items }: ReportsKpiStripProps) {
  return (
    <section
      aria-label="Reports KPIs"
      className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5"
    >
      {items.map((kpi) => (
        <article
          key={kpi.id}
          className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs"
        >
          <p className="text-[11px] font-medium text-slate-500">{kpi.label}</p>
          <p className="mt-1.5 text-2xl font-bold text-[#1E3A5F] tabular-nums">
            {kpi.value}
          </p>
          <p className="mt-0.5 text-[10px] font-medium text-slate-400">
            {kpi.sublabel}
          </p>
        </article>
      ))}
    </section>
  );
}