export interface DepartmentInfo {
  id: string;
  name: string;
  extension: string;
}

export interface StaffOption {
  id: string;
  name: string;
  departmentCode: string;
}

export interface OnCallShift {
  id: string;
  departmentId: string;
  staffName: string;
  dayKey: string; // Local date, YYYY-MM-DD
  label: string;
  untilTime: string; // e.g. '08:00 PM'
  startsAt?: string;
  endsAt?: string;
}

export interface RosterDayColumn {
  key: string; // Local date, YYYY-MM-DD
  header: string;
  isToday: boolean;
}