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
  startedAt: number; // Unix timestamp (ms)
  status: 'Responding' | 'Cleared';
}

export interface NurseCallItem {
  id: string;
  room: string;
  ward: string;
  reason: string;
  assignedTo: string;
  escalation?: 'Escalated L2' | 'Escalated L1';
  startedAt: number; // Unix timestamp (ms)
  acceptedAt?: number; // Unix timestamp (ms), stops the timer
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
