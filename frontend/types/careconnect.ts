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

export type PagingZone =
  | 'Entire Hospital'
  | 'Emergency Room'
  | 'Medical Ward'
  | 'Intensive Care Unit'
  | 'Surgical Ward'
  | 'Pediatrics Ward';

export type PagingPriority = 'Normal' | 'High' | 'Urgent / Stat';

export interface RecentPageItem {
  id: string;
  zoneBadge: string;
  zoneBadgeVariant: 'neutral' | 'alert';
  message: string;
  meta: string;
}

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

export type CallbackStatus = 'Open' | 'Completed' | 'Dismissed';

export interface CallbackItem {
  id: string;
  callerName: string;
  phone: string;
  queue: string;
  reasonBadge: string;
  ageLabel: string;
  assignedTo: string;
  status: CallbackStatus;
  resolutionNote?: string;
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
}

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

export type RecordingPeriod = '7 days' | '14 days' | '30 days' | 'All';

export interface CallRecordingItem {
  id: string;
  when: string;
  call: string;
  type: 'Call' | 'Conference' | 'Callback';
  length: string;
  durationSeconds: number;
  by: string;
  daysAgo: number;
}