// data/mockDirectory.ts
import {
  DialPlanEntry,
  DirectoryDepartmentRow,
  DirectoryStaffMember,
  ExternalContactItem,
} from '@/types/careconnect';

export const DIRECTORY_STAFF_TOTAL_COUNT = 36;

export const INITIAL_DIRECTORY_STAFF: DirectoryStaffMember[] = [
  { id: 'st-1', initials: 'AD', name: 'Arnel Domingo', role: 'Radiologic Technologist', ext: '1901', department: 'Radiology & Imaging', status: 'Offline' },
  { id: 'st-2', initials: 'BT', name: 'Bea Torres, RN', role: 'Staff Nurse', ext: '1413', department: 'Medical Ward', status: 'Offline' },
  { id: 'st-3', initials: 'CS', name: 'Camille Soriano, RN', role: 'Pediatrics Charge Nurse', ext: '1611', department: 'Pediatrics Ward', status: 'Offline' },
  { id: 'st-4', initials: 'CL', name: 'Cris Lopez', role: 'OPD Appointments Clerk', ext: '1611', department: 'Admitting & OPD', status: 'Offline' },
  { id: 'st-5', initials: 'DO', name: 'Daniel Ocampo, RN', role: 'Staff Nurse', ext: '1512', department: 'Surgical Ward', status: 'Offline' },
  { id: 'st-6', initials: 'AR', name: 'Dr. Andrea Reyes', role: 'ER Physician', ext: '1102', department: 'Emergency Room', status: 'Offline' },
  { id: 'st-7', initials: 'AR', name: 'Dr. Andrea Reyes', role: 'ER Physician', ext: '1102', department: 'Emergency Room', status: 'Offline' },
  { id: 'st-8', initials: 'AR', name: 'Dr. Andrea Reyes', role: 'ER Physician', ext: '1102', department: 'Emergency Room', status: 'Offline' },
  { id: 'st-9', initials: 'AR', name: 'Dr. Andrea Reyes', role: 'ER Physician', ext: '1102', department: 'Emergency Room', status: 'Offline' },
  { id: 'st-10', initials: 'AR', name: 'Dr. Andrea Reyes', role: 'ER Physician', ext: '1102', department: 'Emergency Room', status: 'Offline' },
  { id: 'st-11', initials: 'JM', name: 'Joy Marquez', role: 'Admitting Coordinator', ext: '1204', department: 'Admitting & OPD', status: 'Available' },
  { id: 'st-12', initials: 'LM', name: 'Liza Manalo', role: 'Switchboard Operator', ext: '1005', department: 'Switchboard / Operator', status: 'On a call' },
  { id: 'st-13', initials: 'TR', name: 'Teresa Rosales', role: 'Billing Specialist', ext: '1308', department: 'Billing & PhilHealth', status: 'Available' },
  { id: 'st-14', initials: 'MS', name: 'Dr. Miguel Santos', role: 'ER Attending', ext: '1101', department: 'Emergency Room', status: 'Busy' },
];

export const DIRECTORY_DEPARTMENTS: DirectoryDepartmentRow[] = [
  { id: 'dd-1', department: 'Admitting & OPD', floor: 'Ground Floor', ringGroup: '3200', onCallTime: '83200', online: '0/2' },
  { id: 'dd-2', department: 'Billing & PhilHealth', floor: 'Ground Floor', ringGroup: '3300', onCallTime: '83300', online: '0/2' },
  { id: 'dd-3', department: 'Cardiology', floor: '2nd Floor', ringGroup: '2700', onCallTime: '82700', online: '0/2' },
  { id: 'dd-4', department: 'Emergency Room', floor: 'Ground Floor', ringGroup: '2000', onCallTime: '82000', online: '0/4' },
  { id: 'dd-5', department: 'Engineering & IT', floor: 'Basement', ringGroup: '3500', onCallTime: '83500', online: '1/2' },
  { id: 'dd-6', department: 'Intensive Care Unit', floor: '2nd Floor', ringGroup: '2100', onCallTime: '82100', online: '0/3' },
  { id: 'dd-7', department: 'Laboratory', floor: 'Ground Floor', ringGroup: '3000', onCallTime: '83000', online: '0/1' },
  { id: 'dd-8', department: 'Medical Ward', floor: '3rd Floor', ringGroup: '2300', onCallTime: '82300', online: '0/4' },
  { id: 'dd-9', department: 'OB-Gyne & Delivery Room', floor: '2nd Floor', ringGroup: '2200', onCallTime: '82200', online: '0/2' },
  { id: 'dd-10', department: 'Operating Room & Anesthesia', floor: '2nd Floor', ringGroup: '2800', onCallTime: '82800', online: '0/2' },
];

export const DIAL_PLAN_ENTRIES: DialPlanEntry[] = [
  { id: 'dp-1', dial: '1xxx', routesTo: 'Staff extension' },
  { id: 'dp-2', dial: '2xxx / 3xxx', routesTo: 'Department ring group (rings every available member)' },
  { id: 'dp-3', dial: '8 + dept ext', routesTo: 'Current on-call clinician for that department (e.g. 82700 = Cardiology on-call)' },
  { id: 'dp-4', dial: '0', routesTo: 'Switchboard operator' },
  { id: 'dp-5', dial: '7001-7009', routesTo: 'Call parking slots (park during a call, dial the slot to retrieve)' },
  { id: 'dp-6', dial: '*5 + ext', routesTo: 'Intercom (auto-answer)' },
  { id: 'dp-7', dial: '*90 / *91 / *92 + ext', routesTo: 'Supervisor listen / whisper / barge-in' },
  { id: 'dp-8', dial: '*97 / *98', routesTo: 'My voicemail / any voicemail box' },
  { id: 'dp-9', dial: '*99 + code', routesTo: 'Speed dial (personal or global)' },
  { id: 'dp-10', dial: '9 + number', routesTo: 'Outside line via SIP trunk (FreeSWITCH gateway)' },
];

export const INITIAL_EXTERNAL_CONTACTS: ExternalContactItem[] = [
  { id: 'ec-1', name: 'City Fire Station', organization: 'BFP', number: '0459825555', mobile: 'N/A', tags: 'emergency' },
  { id: 'ec-2', name: 'DOH Region III', organization: 'Department of Health', number: '0459611270', mobile: 'N/A', tags: 'government' },
  { id: 'ec-3', name: 'Medical Director (mobile)', vip: true, organization: 'Ramos General Hospital', number: '09171234567', mobile: 'N/A', tags: 'leadership' },
  { id: 'ec-4', name: 'Oxygen supplier — 24h', organization: 'Central Luzon Gas', number: '09189876543', mobile: 'N/A', tags: 'supplier' },
  { id: 'ec-5', name: 'PhilHealth Regional Office III', organization: 'PhilHealth', number: '0459637878', mobile: 'N/A', tags: 'insurance' },
  { id: 'ec-6', name: 'Red Cross Blood Services', organization: 'Philippine Red Cross', number: '143', mobile: 'N/A', tags: 'blood,emergency' },
];