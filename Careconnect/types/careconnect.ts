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

export interface ContactCenterQueue {
  id: string;
  name: string;
  queueNumber: string;
  slaLabel: string;
  isPriority?: boolean;
  topAccentClass: string;
  dotColorClass: string;
  waiting: number;
  offeredToday: number;
  avgWait: string;
  inSla: string;
  agents: string[];
}

export interface WaitingCallerItem {
  id: string;
  name: string;
  phone: string;
  queueAndIvr: string;
  dotColorClass: string;
  waitSeconds: number;
}

export interface IvrMenuOption {
  key: string;
  label: string;
  destination: string;
}