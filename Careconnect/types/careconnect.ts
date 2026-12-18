export interface KpiMetric {
  id: string;
  label: string;
  value: string | number;
}

export interface EmergencyCode {
  id: string;
  codeName: 'Code Red' | 'Code Blue' | string;
  accentColor: 'red' | 'blue';
  location: string;
  description: string;
  calledBy: string;
  respondingCount: number;
  respondingNames: string;
  elapsedSeconds: number;
  status: 'Responding' | 'Cleared';
}

export interface NurseCallItem {
  id: string;
  room: string;
  ward: string;
  reason: string;
  assignedTo: string;
  escalation?: 'Escalated L2' | 'Escalated L1';
  elapsedSeconds: number;
  status: 'Active' | 'Accepted' | 'Done';
}

export interface CallQueueRow {
  id: string;
  name: string;
  extension: string;
  dotColor: string;
  waiting: number;
  agents: string;
  sla: string;
}

export interface OnCallDepartment {
  id: string;
  department: string;
  clinician: string;
  untilTime: string;
  extension: string;
}

export interface HourlyTrafficPoint {
  hourLabel: string;
  internal: number;
  inbound: number;
}

// Add to types/careconnect.ts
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
}