import {
  KpiMetric,
  EmergencyCode,
  NurseCallItem,
  CallQueueRow,
  OnCallDepartment,
  HourlyTrafficPoint,
} from '@/types/commandCenter';
import { secondsAgo } from './mockClock';

export const INITIAL_KPIS: KpiMetric[] = [
  { id: 'waiting', label: 'Callers waiting', value: 0 },
  { id: 'today', label: 'Calls today', value: 21 },
  { id: 'sla', label: 'Queue service level', value: '78%' },
  { id: 'response', label: 'Nurse response (avg)', value: '37s' },
  { id: 'staff', label: 'Staff online', value: '1/36' },
];

export const INITIAL_EMERGENCY_CODES: EmergencyCode[] = [
  {
    id: 'ec-1',
    codeName: 'Code Red',
    accentColor: 'red',
    location: 'Server Room · Engineering & IT',
    description: 'Fire or smoke',
    calledBy: 'System Administrator',
    respondingCount: 1,
    respondingNames: 'System Administrator',
    startedAt: secondsAgo(123), // 2:03
    status: 'Responding',
  },
  {
    id: 'ec-2',
    codeName: 'Code Blue',
    accentColor: 'blue',
    location: 'Entrance · near left wing · Emergency Room',
    description: 'Adult cardiac / respiratory arrest',
    calledBy: 'System Administrator',
    respondingCount: 1,
    respondingNames: 'Grace Dizon',
    startedAt: secondsAgo(49), // 0:49
    status: 'Responding',
  },
];

export const INITIAL_NURSE_CALLS: NurseCallItem[] = [
  {
    id: 'nc-1',
    room: 'Room ICU-1-A',
    ward: 'Intensive Care Unit',
    reason: 'Bathroom assistance',
    assignedTo: 'Kevin Lim, RN',
    escalation: 'Escalated L2',
    startedAt: secondsAgo(64), // 1:04
    status: 'Active',
  },
  {
    id: 'nc-2',
    room: 'Room 401-A',
    ward: 'Surgical Ward',
    reason: 'Nurse assistance',
    assignedTo: 'Daniel Ocampo, RN',
    startedAt: secondsAgo(40), // 0:40
    status: 'Active',
  },
  {
    id: 'nc-3',
    room: 'Room 301-A',
    ward: 'Medical Ward',
    reason: 'Nurse assistance',
    assignedTo: 'Juan Ramirez, RN',
    escalation: 'Escalated L1',
    startedAt: secondsAgo(148), // 2:28
    status: 'Active',
  },
];

export const CALL_QUEUES: CallQueueRow[] = [
  {
    id: 'q-1',
    name: 'ER Hotline',
    extension: '6100',
    dotColor: 'bg-red-500',
    waiting: 0,
    agents: '0/4',
    sla: '100%',
  },
  {
    id: 'q-2',
    name: 'Admitting & Room Inquiry',
    extension: '6400',
    dotColor: 'bg-emerald-500',
    waiting: 0,
    agents: '0/2',
    sla: '0%',
  },
  {
    id: 'q-3',
    name: 'Switchboard / Operator',
    extension: '6000',
    dotColor: 'bg-sky-500',
    waiting: 0,
    agents: '0/2',
    sla: '100%',
  },
  {
    id: 'q-4',
    name: 'OPD Appointments',
    extension: '6200',
    dotColor: 'bg-purple-500',
    waiting: 0,
    agents: '0/3',
    sla: '67%',
  },
  {
    id: 'q-5',
    name: 'Billing & PhilHealth',
    extension: '6300',
    dotColor: 'bg-amber-500',
    waiting: 0,
    agents: '0/2',
    sla: '100%',
  },
];

export const ON_CALL_NOW: OnCallDepartment[] = [
  {
    id: 'oc-1',
    department: 'Cardiology',
    clinician: 'Dr. Hannah Gonzales',
    untilTime: '08:00 PM',
    extension: '82700',
  },
  {
    id: 'oc-2',
    department: 'Emergency Room',
    clinician: 'Dr. Andrea Reyes',
    untilTime: '08:00 PM',
    extension: '82000',
  },
  {
    id: 'oc-3',
    department: 'Engineering & IT',
    clinician: 'Jerome Medina',
    untilTime: '08:00 PM',
    extension: '83500',
  },
  {
    id: 'oc-4',
    department: 'Intensive Care Unit',
    clinician: 'Dr. Carlos Villanueva',
    untilTime: '08:00 PM',
    extension: '82100',
  },
  {
    id: 'oc-5',
    department: 'Medical Ward',
    clinician: 'Rosario Aquino, RN',
    untilTime: '08:00 PM',
    extension: '82300',
  },
  {
    id: 'oc-6',
    department: 'OB-Gyne & Delivery Room',
    clinician: 'Dr. Patricia Mendoza',
    untilTime: '08:00 PM',
    extension: '82200',
  },
  {
    id: 'oc-7',
    department: 'Operating Room & Anesthesia',
    clinician: 'Dr. Antonio Rivera',
    untilTime: '08:00 PM',
    extension: '82800',
  },
  {
    id: 'oc-8',
    department: 'Pediatrics Ward',
    clinician: 'Dr. Sofia Dela Cruz',
    untilTime: '08:00 PM',
    extension: '82500',
  },
  {
    id: 'oc-9',
    department: 'Radiology & Imaging',
    clinician: 'Amel Domingo, RRT',
    untilTime: '08:00 PM',
    extension: '82900',
  },
  {
    id: 'oc-10',
    department: 'Surgical Ward',
    clinician: 'Elena Castillo, RN',
    untilTime: '08:00 PM',
    extension: '82400',
  },
];

export const TRAFFIC_24H: HourlyTrafficPoint[] = [
  { hourLabel: '17', internal: 4, inbound: 8 },
  { hourLabel: '', internal: 5, inbound: 5 },
  { hourLabel: '', internal: 2, inbound: 3 },
  { hourLabel: '20', internal: 1, inbound: 3 },
  { hourLabel: '', internal: 3, inbound: 6 },
  { hourLabel: '', internal: 0, inbound: 0 },
  { hourLabel: '23', internal: 0, inbound: 1 },
  { hourLabel: '', internal: 1, inbound: 0 },
  { hourLabel: '', internal: 3, inbound: 1 },
  { hourLabel: '02', internal: 1, inbound: 2.5 },
  { hourLabel: '', internal: 0, inbound: 2.5 },
  { hourLabel: '', internal: 2, inbound: 1 },
  { hourLabel: '05', internal: 1.5, inbound: 1 },
  { hourLabel: '', internal: 4, inbound: 1 },
  { hourLabel: '', internal: 0, inbound: 0 },
  { hourLabel: '08', internal: 0, inbound: 0 },
  { hourLabel: '', internal: 0, inbound: 0 },
  { hourLabel: '', internal: 0, inbound: 0 },
  { hourLabel: '11', internal: 0, inbound: 0 },
  { hourLabel: '', internal: 0, inbound: 0 },
  { hourLabel: '', internal: 0, inbound: 0 },
  { hourLabel: '14', internal: 0, inbound: 0 },
];