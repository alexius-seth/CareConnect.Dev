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
export type InboxChannel = 'SMS' | 'Message';
export type InboxStatus = 'Open' | 'Pending' | 'Resolved';

export interface InboxMessage {
  id: string;
  sender: 'contact' | 'agent';
  text: string;
  time: string;
}

export interface InboxThread {
  id: string;
  contactName: string;
  phone?: string;
  channel: InboxChannel;
  platform: 'whatsapp' | 'messenger' | 'sms';
  status: InboxStatus;
  lastMessage: string;
  lastTimestamp: string;
  messages: InboxMessage[];
}