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
  startedAt: number; // Unix timestamp (ms)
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
