// data/mockOperatorPanel.ts
import {
  OperatorDepartmentGroup,
  LiveInternalCall,
  PresenceStatus,
} from '@/types/operatorPanel';
import { secondsAgo } from './mockClock';

export const PRESENCE_LEGEND: { status: PresenceStatus; dotClass: string }[] = [
  { status: 'Available', dotClass: 'bg-green-600' },
  { status: 'On a call', dotClass: 'bg-brand-navy' },
  { status: 'Busy', dotClass: 'bg-red-600' },
  { status: 'DND', dotClass: 'bg-red-950' },
  { status: 'Away', dotClass: 'bg-amber-600' },
  { status: 'Break', dotClass: 'bg-purple-700' },
  { status: 'Offline', dotClass: 'bg-slate-400' },
];

export const OPERATOR_DEPARTMENTS: OperatorDepartmentGroup[] = [
  {
    id: 'dept-er',
    department: 'Emergency Room',
    floor: 'Ground Floor',
    ringGroupExt: '2000',
    extensions: [
      { id: 'er-1', name: 'Cris Lopez', ext: '1922', role: 'Triage Nurse', status: 'Available' },
      { id: 'er-2', name: 'Cris Lopez', ext: '1922', role: 'Charge Nurse', status: 'Offline' },
      { id: 'er-3', name: 'Cris Lopez', ext: '1922', role: 'ER Resident', status: 'Offline' },
      { id: 'er-4', name: 'Hannah Reyes', ext: '1925', role: 'ER Nurse', status: 'On a call' },
    ],
  },
  {
    id: 'dept-cardio',
    department: 'Cardiology',
    floor: '2nd floor',
    ringGroupExt: '2700',
    extensions: [
      { id: 'ca-1', name: 'Cris Lopez', ext: '1922', role: 'Cardiology Desk', status: 'Available' },
      { id: 'ca-2', name: 'Cris Lopez', ext: '1922', role: 'Echo Tech', status: 'Offline' },
      { id: 'ca-3', name: 'Cris Lopez', ext: '1922', role: 'Cath Lab', status: 'Offline' },
      { id: 'ca-4', name: 'Marco Santos', ext: '2704', role: 'Cardio Nurse', status: 'Busy' },
    ],
  },
  {
    id: 'dept-admitting',
    department: 'Admitting & OPD',
    floor: 'Ground Floor',
    ringGroupExt: '3200',
    extensions: [
      { id: 'ad-1', name: 'Cris Lopez', ext: '1922', role: 'Admitting Clerk', status: 'Available' },
      { id: 'ad-2', name: 'Cris Lopez', ext: '1922', role: 'OPD Front Desk', status: 'Offline' },
      { id: 'ad-3', name: 'Cris Lopez', ext: '1922', role: 'Patient Intake', status: 'Offline' },
      { id: 'ad-4', name: 'Lea Cruz', ext: '3208', role: 'OPD Coordinator', status: 'Away' },
    ],
  },
  {
    id: 'dept-billing',
    department: 'Billing & Philhealth',
    floor: 'Ground Floor',
    ringGroupExt: '3300',
    extensions: [
      { id: 'bi-1', name: 'Cris Lopez', ext: '1922', role: 'Billing Specialist', status: 'Available' },
      { id: 'bi-2', name: 'Cris Lopez', ext: '1922', role: 'PhilHealth Desk', status: 'Offline' },
      { id: 'bi-3', name: 'Cris Lopez', ext: '1922', role: 'Claims Officer', status: 'Offline' },
      { id: 'bi-4', name: 'Paul Mendoza', ext: '3310', role: 'Accounting', status: 'Break' },
    ],
  },
  {
    id: 'dept-it',
    department: 'Engineering & IT',
    floor: 'Basement',
    ringGroupExt: '3500',
    extensions: [
      { id: 'it-1', name: 'Cris Lopez', ext: '1922', role: 'Systems Admin', status: 'Available' },
      { id: 'it-2', name: 'Cris Lopez', ext: '1922', role: 'Biomedical Eng', status: 'Offline' },
      { id: 'it-3', name: 'Cris Lopez', ext: '1922', role: 'Helpdesk', status: 'Offline' },
      { id: 'it-4', name: 'Rico Tan', ext: '3509', role: 'Network Tech', status: 'DND' },
    ],
  },
  {
    id: 'dept-icu',
    department: 'Intensive Care Unit',
    floor: '2nd Floor',
    ringGroupExt: '2100',
    extensions: [
      { id: 'ic-1', name: 'Cris Lopez', ext: '1922', role: 'ICU Station 1', status: 'Available' },
      { id: 'ic-2', name: 'Cris Lopez', ext: '1922', role: 'ICU Station 2', status: 'Offline' },
      { id: 'ic-3', name: 'Cris Lopez', ext: '1922', role: 'Respiratory', status: 'Offline' },
      { id: 'ic-4', name: 'Joy Navarro', ext: '2106', role: 'ICU Nurse', status: 'Available' },
    ],
  },
];

export const INITIAL_LIVE_INTERNAL_CALLS: LiveInternalCall[] = [
  {
    id: 'lic-1',
    from: 'Rosario Aquino, RN',
    to: 'System Administrator (1000)',
    detail: 'Ringing 1 · Internal',
    startedAt: secondsAgo(64), // 1:04
  },
];