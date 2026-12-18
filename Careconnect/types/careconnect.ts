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

export type WardName =
  | 'Intensive Care Unit'
  | 'Medical Ward'
  | 'Pediatrics Ward'
  | 'Surgical Ward';

export type BedAlertStatus = 'Normal' | 'High' | 'Critical' | 'EnRoute';

export interface NurseCallRequest {
  id: string;
  room: string;
  bed: 'A' | 'B';
  ward: WardName;
  reason: string;
  assignedNurse: string;
  badgeText?: string;
  badgeVariant?: 'escalated' | 'enroute';
  elapsedSeconds: number;
  status: 'Open' | 'Accepted';
}

export interface WardRoom {
  id: string;
  roomNumber: string;
  bedsLabel: string;
  ward: WardName;
  assignedNurse: string;
  bedAStatus: BedAlertStatus;
  bedBStatus: BedAlertStatus;
// Add to types/careconnect.ts
export type PresenceStatus =
  | 'Available'
  | 'On a call'
  | 'Busy'
  | 'DND'
  | 'Away'
  | 'Break'
  | 'Offline';

export interface OperatorExtension {
  id: string;
  name: string;
  ext: string;
  role: string;
  status: PresenceStatus;
}

export interface OperatorDepartmentGroup {
  id: string;
  department: string;
  floor: string;
  ringGroupExt: string;
  extensions: OperatorExtension[];
}

export interface LiveInternalCall {
  id: string;
  from: string;
  to: string;
  detail: string;
  elapsedSeconds: number;
}