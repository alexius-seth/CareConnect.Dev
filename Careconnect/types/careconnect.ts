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
export type DirectoryTab =
  | 'staff'
  | 'departments'
  | 'dial-plan'
  | 'contacts';

export interface DirectoryStaffMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  ext: string;
  department: string;
  status: 'Available' | 'On a call' | 'Busy' | 'Offline';
}

export interface DirectoryDepartmentRow {
  id: string;
  department: string;
  floor: string;
  ringGroup: string;
  onCallTime: string;
  online: string;
}

export interface DialPlanEntry {
  id: string;
  dial: string;
  routesTo: string;
}

export interface ExternalContactItem {
  id: string;
  name: string;
  vip?: boolean;
  organization: string;
  number: string;
  mobile: string;
  tags: string;
}