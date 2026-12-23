// data/mockNurseCall.ts
import { NurseCallRequest, WardName, WardRoom } from '@/types/nurseCall';
import { secondsAgo } from './mockClock';

export const WARD_TABS: ('All wards' | WardName)[] = [
  'All wards',
  'Intensive Care Unit',
  'Medical Ward',
  'Pediatrics Ward',
  'Surgical Ward',
];

export const AVAILABLE_NURSES: string[] = [
  'Juan Ramirez, RN',
  'Bea Torres, RN',
  'Mark Navarro, RN',
  'Rosario Aquino, RN',
  'Kevin Lim, RN',
  'Daniel Ocampo, RN',
];

export const INITIAL_NURSE_REQUESTS: NurseCallRequest[] = [
  {
    id: 'nr-1',
    room: '301',
    bed: 'A',
    ward: 'Medical Ward',
    reason: 'Nurse assistance',
    assignedNurse: 'Juan Ramirez, RN',
    badgeText: 'Escalated L1',
    badgeVariant: 'escalated',
    startedAt: secondsAgo(148), // 2:28
    status: 'Open',
  },
  {
    id: 'nr-2',
    room: '304',
    bed: 'B',
    ward: 'Medical Ward',
    reason: 'IV / pump alarm',
    assignedNurse: 'Rosario Aquino, RN',
    badgeText: 'Mark Navarro RN, en route',
    badgeVariant: 'enroute',
    startedAt: secondsAgo(33), // 0:33
    status: 'Accepted',
  },
  {
    id: 'nr-3',
    room: 'ICU-1',
    bed: 'A',
    ward: 'Intensive Care Unit',
    reason: 'Monitor alert',
    assignedNurse: 'Kevin Lim, RN',
    badgeText: 'Escalated L1',
    badgeVariant: 'escalated',
    startedAt: secondsAgo(64), // 1:04
    status: 'Open',
  },
];

export const INITIAL_WARD_ROOMS: WardRoom[] = [
  { id: 'r-301', roomNumber: '301', bedsLabel: 'beds A,B', ward: 'Medical Ward', assignedNurse: 'Juan Ramirez, RN', bedAStatus: 'High', bedBStatus: 'Normal' },
  { id: 'r-302', roomNumber: '302', bedsLabel: 'beds A,B', ward: 'Medical Ward', assignedNurse: 'Bea Torres, RN', bedAStatus: 'Normal', bedBStatus: 'Normal' },
  { id: 'r-303', roomNumber: '303', bedsLabel: 'beds A,B', ward: 'Medical Ward', assignedNurse: 'Juan Ramirez, RN', bedAStatus: 'Normal', bedBStatus: 'Normal' },
  { id: 'r-304', roomNumber: '304', bedsLabel: 'beds A,B', ward: 'Medical Ward', assignedNurse: 'Rosario Aquino, RN', bedAStatus: 'Normal', bedBStatus: 'EnRoute' },
  { id: 'r-305', roomNumber: '305', bedsLabel: 'beds A,B', ward: 'Medical Ward', assignedNurse: 'Juan Ramirez, RN', bedAStatus: 'Normal', bedBStatus: 'Normal' },
  { id: 'r-306', roomNumber: '306', bedsLabel: 'beds A,B', ward: 'Medical Ward', assignedNurse: 'Bea Torres, RN', bedAStatus: 'Normal', bedBStatus: 'Normal' },
  { id: 'r-307', roomNumber: '307', bedsLabel: 'beds A,B', ward: 'Medical Ward', assignedNurse: 'Mark Navarro, RN', bedAStatus: 'Normal', bedBStatus: 'Normal' },
  { id: 'r-308', roomNumber: '308', bedsLabel: 'beds A,B', ward: 'Medical Ward', assignedNurse: 'Rosario Aquino, RN', bedAStatus: 'Normal', bedBStatus: 'Normal' },
  { id: 'r-309', roomNumber: '309', bedsLabel: 'beds A,B', ward: 'Medical Ward', assignedNurse: 'Juan Ramirez, RN', bedAStatus: 'Normal', bedBStatus: 'Normal' },
  { id: 'r-310', roomNumber: '310', bedsLabel: 'beds A,B', ward: 'Medical Ward', assignedNurse: 'Bea Torres, RN', bedAStatus: 'Normal', bedBStatus: 'Normal' },
  { id: 'r-icu1', roomNumber: 'ICU-1', bedsLabel: 'beds A,B', ward: 'Intensive Care Unit', assignedNurse: 'Kevin Lim, RN', bedAStatus: 'Critical', bedBStatus: 'Normal' },
  { id: 'r-401', roomNumber: '401', bedsLabel: 'beds A,B', ward: 'Surgical Ward', assignedNurse: 'Daniel Ocampo, RN', bedAStatus: 'Normal', bedBStatus: 'Normal' },
  { id: 'r-201', roomNumber: '201', bedsLabel: 'beds A,B', ward: 'Pediatrics Ward', assignedNurse: 'Bea Torres, RN', bedAStatus: 'Normal', bedBStatus: 'Normal' },
];