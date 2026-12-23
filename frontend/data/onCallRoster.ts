import {
  DepartmentInfo,
  OnCallShift,
  RosterDayColumn,
  StaffOption,
} from '@/types/roster';

export const ROSTER_DAYS: RosterDayColumn[] = [
  { key: 'tue', header: 'TUE, DEC 25', isToday: true },
  { key: 'wed', header: 'WED, DEC 26', isToday: false },
  { key: 'thu', header: 'THU, DEC 27', isToday: false },
  { key: 'fri', header: 'FRI, DEC 28', isToday: false },
];

export const DEPARTMENTS: DepartmentInfo[] = [
  { id: 'cardio', name: 'Cardiology', extension: '82700' },
  { id: 'er', name: 'Emergency Room', extension: '82000' },
  { id: 'eng', name: 'Engineering & IT', extension: '83500' },
  { id: 'icu', name: 'Intensive Care Unit', extension: '82100' },
  { id: 'med', name: 'Medical Ward', extension: '82300' },
  { id: 'ob', name: 'OB-Gyne & Delivery Room', extension: '82200' },
  { id: 'or', name: 'Operating Room & Anesthesia', extension: '82800' },
  { id: 'pedia', name: 'Pediatrics Ward', extension: '82500' },
  { id: 'rad', name: 'Radiology & Imaging', extension: '82900' },
  { id: 'surg', name: 'Surgical Ward', extension: '82400' },
];

export const STAFF_OPTIONS: StaffOption[] = [
  { id: 's-1', name: 'Arnel Domingo', departmentCode: 'RAD' },
  { id: 's-2', name: 'Dr. Hannah Gonzales', departmentCode: 'CARDIO' },
  { id: 's-3', name: 'Dr. Andrea Reyes', departmentCode: 'ER' },
  { id: 's-4', name: 'Paolo Garcia, RN', departmentCode: 'ER' },
  { id: 's-5', name: 'Jerome Medina', departmentCode: 'ENG' },
  { id: 's-6', name: 'Dr. Carlos Villanueva', departmentCode: 'ICU' },
  { id: 's-7', name: 'Grace Dizon, RN', departmentCode: 'ICU' },
  { id: 's-8', name: 'Rosario Aquino, RN', departmentCode: 'MED' },
  { id: 's-9', name: 'Bea Torres, RN', departmentCode: 'MED' },
  { id: 's-10', name: 'Dr. Patricia Mendoza', departmentCode: 'OB' },
  { id: 's-11', name: 'Maricel Flores, RN', departmentCode: 'OB' },
  { id: 's-12', name: 'Dr. Antonio Rivera', departmentCode: 'OR' },
  { id: 's-13', name: 'Nina Salazar, RN', departmentCode: 'OR' },
  { id: 's-14', name: 'Dr. Sofia Dela Cruz', departmentCode: 'PEDIA' },
  { id: 's-15', name: 'Arnel Domingo, RRT', departmentCode: 'RAD' },
  { id: 's-16', name: 'Elena Castillo, RN', departmentCode: 'SURG' },
];

export const INITIAL_SHIFTS: OnCallShift[] = [
  // Cardiology
  { id: 'sh-1', departmentId: 'cardio', staffName: 'Dr. Hannah Gonzales', dayKey: 'tue', label: 'On call', untilTime: '08:00 PM' },
  { id: 'sh-2', departmentId: 'cardio', staffName: 'Dr. Hannah Gonzales', dayKey: 'wed', label: 'On call', untilTime: '08:00 PM' },
  // Emergency Room
  { id: 'sh-3', departmentId: 'er', staffName: 'Dr. Andrea Reyes', dayKey: 'tue', label: 'On call', untilTime: '08:00 PM' },
  { id: 'sh-4', departmentId: 'er', staffName: 'Dr. Andrea Reyes', dayKey: 'wed', label: 'On call', untilTime: '08:00 PM' },
  { id: 'sh-5', departmentId: 'er', staffName: 'Paolo Garcia, RN', dayKey: 'thu', label: 'On call', untilTime: '08:00 PM' },
  // Engineering & IT
  { id: 'sh-6', departmentId: 'eng', staffName: 'Jerome Medina', dayKey: 'tue', label: 'On call', untilTime: '08:00 PM' },
  { id: 'sh-7', departmentId: 'eng', staffName: 'Jerome Medina', dayKey: 'wed', label: 'On call', untilTime: '08:00 PM' },
  // Intensive Care Unit
  { id: 'sh-8', departmentId: 'icu', staffName: 'Dr. Carlos Villanueva', dayKey: 'tue', label: 'On call', untilTime: '08:00 PM' },
  { id: 'sh-9', departmentId: 'icu', staffName: 'Grace Dizon, RN', dayKey: 'wed', label: 'On call', untilTime: '08:00 PM' },
  // Medical Ward
  { id: 'sh-10', departmentId: 'med', staffName: 'Rosario Aquino, RN', dayKey: 'tue', label: 'On call', untilTime: '08:00 PM' },
  { id: 'sh-11', departmentId: 'med', staffName: 'Bea Torres, RN', dayKey: 'wed', label: 'On call', untilTime: '08:00 PM' },
  // OB-Gyne & Delivery Room
  { id: 'sh-12', departmentId: 'ob', staffName: 'Dr. Patricia Mendoza', dayKey: 'tue', label: 'On call', untilTime: '08:00 PM' },
  { id: 'sh-13', departmentId: 'ob', staffName: 'Dr. Patricia Mendoza', dayKey: 'wed', label: 'On call', untilTime: '08:00 PM' },
  { id: 'sh-14', departmentId: 'ob', staffName: 'Maricel Flores, RN', dayKey: 'thu', label: 'On call', untilTime: '08:00 PM' },
  // Operating Room & Anesthesia
  { id: 'sh-15', departmentId: 'or', staffName: 'Dr. Antonio Rivera', dayKey: 'tue', label: 'On call', untilTime: '08:00 PM' },
  { id: 'sh-16', departmentId: 'or', staffName: 'Dr. Antonio Rivera', dayKey: 'wed', label: 'On call', untilTime: '08:00 PM' },
  { id: 'sh-17', departmentId: 'or', staffName: 'Nina Salazar, RN', dayKey: 'thu', label: 'On call', untilTime: '08:00 PM' },
  // Pediatrics Ward
  { id: 'sh-18', departmentId: 'pedia', staffName: 'Dr. Sofia Dela Cruz', dayKey: 'tue', label: 'On call', untilTime: '08:00 PM' },
  { id: 'sh-19', departmentId: 'pedia', staffName: 'Dr. Sofia Dela Cruz', dayKey: 'wed', label: 'On call', untilTime: '08:00 PM' },
  { id: 'sh-20', departmentId: 'pedia', staffName: 'Dr. Sofia Dela Cruz', dayKey: 'thu', label: 'On call', untilTime: '08:00 PM' },
  // Radiology & Imaging
  { id: 'sh-21', departmentId: 'rad', staffName: 'Arnel Domingo, RRT', dayKey: 'tue', label: 'On call', untilTime: '08:00 PM' },
  // Surgical Ward
  { id: 'sh-22', departmentId: 'surg', staffName: 'Elena Castillo, RN', dayKey: 'tue', label: 'On call', untilTime: '08:00 PM' },
];