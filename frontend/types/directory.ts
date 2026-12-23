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
