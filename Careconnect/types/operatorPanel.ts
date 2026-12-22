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
  startedAt: number; // Unix timestamp (ms)
}
