export interface ReportKpiItem {
  id: string;
  label: string;
  value: string;
  sublabel: string;
}

export interface StackedBarPoint {
  label: string;
  primary: number;
  secondary: number;
  tertiary?: number;
}

export interface QueuePerformanceRow {
  id: string;
  name: string;
  target: string;
  dotColorClass: string;
  offered: number;
  answered: number;
  abandoned: number;
  asa: string;
  aht: string;
  sla: number;
}

export interface HorizontalMetricBar {
  id: string;
  label: string;
  value: number;
  maxValue: number;
  displayValue: string;
  barColorClass: string;
}

export interface CallDetailRecord {
  id: string;
  time: string;
  type: 'inbound' | 'internal';
  from: string;
  toName: string;
  toSub?: string;
  status: 'ANSWERED' | 'ABANDONED' | 'MISSED';
  wait: string;
  talk: string;
  disposition: string;
  daysAgo: number;
}
