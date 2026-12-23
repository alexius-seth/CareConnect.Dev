import {
  DepartmentInfo,
  OnCallShift,
  RosterDayColumn,
  StaffOption,
} from '@/types/roster';

const ROSTER_DAY_COUNT = 4;

function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

// Local calendar date as YYYY-MM-DD (toISOString would shift it to UTC)
export function toDayKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

// Today plus the following days shown in the schedule
export function getRosterDays(today: Date): RosterDayColumn[] {
  return Array.from({ length: ROSTER_DAY_COUNT }, (_, offset) => {
    const date = addDays(today, offset);
    return {
      key: toDayKey(date),
      header: date
        .toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
        })
        .toUpperCase(),
      isToday: offset === 0,
    };
  });
}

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

// Mock shifts, placed relative to today (0 = today)
const MOCK_SHIFTS: (Omit<OnCallShift, 'dayKey'> & { dayOffset: number })[] = [
  // Cardiology
  { id: 'sh-1', departmentId: 'cardio', staffName: 'Dr. Hannah Gonzales', dayOffset: 0, label: 'On call', untilTime: '08:00 PM' },
  { id: 'sh-2', departmentId: 'cardio', staffName: 'Dr. Hannah Gonzales', dayOffset: 1, label: 'On call', untilTime: '08:00 PM' },
  // Emergency Room
  { id: 'sh-3', departmentId: 'er', staffName: 'Dr. Andrea Reyes', dayOffset: 0, label: 'On call', untilTime: '08:00 PM' },
  { id: 'sh-4', departmentId: 'er', staffName: 'Dr. Andrea Reyes', dayOffset: 1, label: 'On call', untilTime: '08:00 PM' },
  { id: 'sh-5', departmentId: 'er', staffName: 'Paolo Garcia, RN', dayOffset: 2, label: 'On call', untilTime: '08:00 PM' },
  // Engineering & IT
  { id: 'sh-6', departmentId: 'eng', staffName: 'Jerome Medina', dayOffset: 0, label: 'On call', untilTime: '08:00 PM' },
  { id: 'sh-7', departmentId: 'eng', staffName: 'Jerome Medina', dayOffset: 1, label: 'On call', untilTime: '08:00 PM' },
  // Intensive Care Unit
  { id: 'sh-8', departmentId: 'icu', staffName: 'Dr. Carlos Villanueva', dayOffset: 0, label: 'On call', untilTime: '08:00 PM' },
  { id: 'sh-9', departmentId: 'icu', staffName: 'Grace Dizon, RN', dayOffset: 1, label: 'On call', untilTime: '08:00 PM' },
  // Medical Ward
  { id: 'sh-10', departmentId: 'med', staffName: 'Rosario Aquino, RN', dayOffset: 0, label: 'On call', untilTime: '08:00 PM' },
  { id: 'sh-11', departmentId: 'med', staffName: 'Bea Torres, RN', dayOffset: 1, label: 'On call', untilTime: '08:00 PM' },
  // OB-Gyne & Delivery Room
  { id: 'sh-12', departmentId: 'ob', staffName: 'Dr. Patricia Mendoza', dayOffset: 0, label: 'On call', untilTime: '08:00 PM' },
  { id: 'sh-13', departmentId: 'ob', staffName: 'Dr. Patricia Mendoza', dayOffset: 1, label: 'On call', untilTime: '08:00 PM' },
  { id: 'sh-14', departmentId: 'ob', staffName: 'Maricel Flores, RN', dayOffset: 2, label: 'On call', untilTime: '08:00 PM' },
  // Operating Room & Anesthesia
  { id: 'sh-15', departmentId: 'or', staffName: 'Dr. Antonio Rivera', dayOffset: 0, label: 'On call', untilTime: '08:00 PM' },
  { id: 'sh-16', departmentId: 'or', staffName: 'Dr. Antonio Rivera', dayOffset: 1, label: 'On call', untilTime: '08:00 PM' },
  { id: 'sh-17', departmentId: 'or', staffName: 'Nina Salazar, RN', dayOffset: 2, label: 'On call', untilTime: '08:00 PM' },
  // Pediatrics Ward
  { id: 'sh-18', departmentId: 'pedia', staffName: 'Dr. Sofia Dela Cruz', dayOffset: 0, label: 'On call', untilTime: '08:00 PM' },
  { id: 'sh-19', departmentId: 'pedia', staffName: 'Dr. Sofia Dela Cruz', dayOffset: 1, label: 'On call', untilTime: '08:00 PM' },
  { id: 'sh-20', departmentId: 'pedia', staffName: 'Dr. Sofia Dela Cruz', dayOffset: 2, label: 'On call', untilTime: '08:00 PM' },
  // Radiology & Imaging
  { id: 'sh-21', departmentId: 'rad', staffName: 'Arnel Domingo, RRT', dayOffset: 0, label: 'On call', untilTime: '08:00 PM' },
  // Surgical Ward
  { id: 'sh-22', departmentId: 'surg', staffName: 'Elena Castillo, RN', dayOffset: 0, label: 'On call', untilTime: '08:00 PM' },
];

export function getInitialShifts(today: Date): OnCallShift[] {
  return MOCK_SHIFTS.map(({ dayOffset, ...shift }) => ({
    ...shift,
    dayKey: toDayKey(addDays(today, dayOffset)),
  }));
}
