// app/dashboard/reports/page.tsx
'use client';

import {
  CALLS_LAST_7_DAYS,
  EMERGENCY_CODES_30D,
  HOURLY_LOAD_24H,
  INITIAL_CDR_RECORDS,
  NURSE_RESPONSE_BY_WARD,
  QUEUE_PERFORMANCE_ROWS,
  REPORT_KPIS,
  TOP_AGENTS_7D,
} from '@/data/mockReports';
import { ReportsKpiStrip } from '@/components/reports/ReportsKpiStrip';
import { StackedBarChartCard } from '@/components/reports/StackedBarChartCard';
import { QueuePerformanceCard } from '@/components/reports/QueuePerformanceCard';
import { HorizontalMetricsCard } from '@/components/reports/HorizontalMetricsCard';
import { CallDetailsRecordsCard } from '@/components/reports/CallDetailsRecordsCard';

export default function ReportsPage() {
  return (
    <div className="space-y-4">
      <ReportsKpiStrip items={REPORT_KPIS} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <StackedBarChartCard
          title="Calls · last 7 days"
          data={CALLS_LAST_7_DAYS}
          primaryLabel="Answered"
          primaryColorClass="bg-brand-blue"
          secondaryLabel="Missed/busy"
          secondaryColorClass="bg-brand-mint"
          tertiaryLabel="Abandoned"
          tertiaryColorClass="bg-red-500"
        />
        <StackedBarChartCard
          title="Hourly load · last 24h"
          data={HOURLY_LOAD_24H}
          primaryLabel="Internal"
          primaryColorClass="bg-brand-blue"
          secondaryLabel="Inbound (PSTN/IVR)"
          secondaryColorClass="bg-brand-mint"
        />
      </div>

      <QueuePerformanceCard rows={QUEUE_PERFORMANCE_ROWS} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <HorizontalMetricsCard
          title="Nurse response by ward (avg s)"
          items={NURSE_RESPONSE_BY_WARD}
          footerNote="ICU: 70 calls, 24 escalated · MW: 128 calls, 58 escalated · ED: 69 calls, 26 escalated · SW: 108 calls, 33 escalated"
        />
        <HorizontalMetricsCard
          title="Emergency codes · 30 days"
          items={EMERGENCY_CODES_30D}
        />
        <HorizontalMetricsCard
          title="Top agents · 7 days"
          items={TOP_AGENTS_7D}
        />
      </div>

      <CallDetailsRecordsCard records={INITIAL_CDR_RECORDS} />
    </div>
  );
}