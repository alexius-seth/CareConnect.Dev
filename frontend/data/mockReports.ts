// data/mockReports.ts
import {
  CallDetailRecord,
  HorizontalMetricBar,
  QueuePerformanceRow,
  ReportKpiItem,
  StackedBarPoint,
} from '@/types/reports';

export const REPORT_KPIS: ReportKpiItem[] = [
  { id: 'kpi-calls', label: 'Calls today', value: '21', sublabel: '86% answered' },
  { id: 'kpi-sla', label: 'Queue SLA today', value: '100%', sublabel: 'ASA 6s' },
  { id: 'kpi-abandon', label: 'Abandon rate', value: '0%', sublabel: '6 offered' },
  { id: 'kpi-nurse', label: 'Nurse response (avg)', value: '11s', sublabel: 'Nurse response (avg)' },
  { id: 'kpi-code', label: 'Code response (30d)', value: '59s', sublabel: '22 codes' },
];

export const CALLS_LAST_7_DAYS: StackedBarPoint[] = [
  { label: '17', primary: 4, secondary: 8, tertiary: 0 },
  { label: '', primary: 5, secondary: 5, tertiary: 0 },
  { label: '', primary: 2, secondary: 3, tertiary: 0 },
  { label: '20', primary: 1, secondary: 3, tertiary: 0 },
  { label: '', primary: 3, secondary: 6, tertiary: 0 },
  { label: '', primary: 0, secondary: 0, tertiary: 0 },
  { label: '23', primary: 0, secondary: 1, tertiary: 0 },
  { label: '', primary: 1, secondary: 0, tertiary: 0 },
  { label: '', primary: 3, secondary: 1, tertiary: 0 },
  { label: '02', primary: 1, secondary: 2, tertiary: 0 },
  { label: '', primary: 0, secondary: 2, tertiary: 0 },
  { label: '', primary: 1, secondary: 2, tertiary: 0 },
  { label: '05', primary: 1, secondary: 2, tertiary: 0 },
  { label: '', primary: 4, secondary: 1, tertiary: 0 },
];

export const HOURLY_LOAD_24H: StackedBarPoint[] = [
  { label: '17', primary: 4, secondary: 8 },
  { label: '', primary: 5, secondary: 5 },
  { label: '', primary: 2, secondary: 3 },
  { label: '20', primary: 1, secondary: 3 },
  { label: '', primary: 3, secondary: 6 },
  { label: '', primary: 0, secondary: 0 },
  { label: '23', primary: 0, secondary: 1 },
  { label: '', primary: 1, secondary: 0 },
  { label: '', primary: 3, secondary: 1 },
  { label: '02', primary: 1, secondary: 2 },
  { label: '', primary: 0, secondary: 2 },
  { label: '', primary: 1, secondary: 2 },
  { label: '05', primary: 1, secondary: 2 },
  { label: '', primary: 4, secondary: 1 },
];

export const QUEUE_PERFORMANCE_ROWS: QueuePerformanceRow[] = [
  { id: 'qp-1', name: 'Switchboard / Operator', target: '30s target', dotColorClass: 'bg-sky-600', offered: 13, answered: 13, abandoned: 0, asa: '7s', aht: '0:33', sla: 92 },
  { id: 'qp-2', name: 'ER Hotline', target: '10s target', dotColorClass: 'bg-red-500', offered: 7, answered: 7, abandoned: 0, asa: '14s', aht: '0:26', sla: 67 },
  { id: 'qp-3', name: 'OPD Appointments', target: '45s target', dotColorClass: 'bg-purple-500', offered: 6, answered: 6, abandoned: 0, asa: '22s', aht: '0:55', sla: 100 },
  { id: 'qp-4', name: 'Billing & PhilHealth', target: '60s target', dotColorClass: 'bg-amber-500', offered: 7, answered: 7, abandoned: 0, asa: '16s', aht: '0:31', sla: 100 },
  { id: 'qp-5', name: 'Admitting & Room Inquiry', target: '30s target', dotColorClass: 'bg-emerald-500', offered: 8, answered: 8, abandoned: 0, asa: '20s', aht: '0:44', sla: 63 },
];

export const NURSE_RESPONSE_BY_WARD: HorizontalMetricBar[] = [
  { id: 'nw-1', label: 'Intensive Care Unit', value: 11, maxValue: 20, displayValue: '11s', barColorClass: 'bg-emerald-600' },
  { id: 'nw-2', label: 'Medical Ward', value: 19, maxValue: 20, displayValue: '19s', barColorClass: 'bg-emerald-600' },
  { id: 'nw-3', label: 'Pediatrics Ward', value: 12, maxValue: 20, displayValue: '12s', barColorClass: 'bg-emerald-600' },
  { id: 'nw-4', label: 'Surgical Ward', value: 12, maxValue: 20, displayValue: '12s', barColorClass: 'bg-emerald-600' },
];

export const EMERGENCY_CODES_30D: HorizontalMetricBar[] = [
  { id: 'ec-1', label: 'Code Blue', value: 8, maxValue: 10, displayValue: '8', barColorClass: 'bg-brand-blue' },
  { id: 'ec-2', label: 'Code Red', value: 8, maxValue: 10, displayValue: '8', barColorClass: 'bg-red-600' },
  { id: 'ec-3', label: 'Code Silver', value: 8, maxValue: 10, displayValue: '8', barColorClass: 'bg-slate-400' },
  { id: 'ec-4', label: 'Code White', value: 4, maxValue: 10, displayValue: '4', barColorClass: 'bg-slate-200' },
  { id: 'ec-5', label: 'Code Black', value: 4, maxValue: 10, displayValue: '4', barColorClass: 'bg-slate-900' },
  { id: 'ec-6', label: 'Code Pink', value: 4, maxValue: 10, displayValue: '4', barColorClass: 'bg-pink-500' },
  { id: 'ec-7', label: 'Code Orange', value: 3, maxValue: 10, displayValue: '3', barColorClass: 'bg-orange-500' },
  { id: 'ec-8', label: 'Code Gray', value: 3, maxValue: 10, displayValue: '3', barColorClass: 'bg-slate-500' },
  { id: 'ec-9', label: 'Code Green', value: 3, maxValue: 10, displayValue: '3', barColorClass: 'bg-emerald-600' },
  { id: 'ec-10', label: 'Code Yellow', value: 3, maxValue: 10, displayValue: '3', barColorClass: 'bg-amber-400' },
];

export const TOP_AGENTS_7D: HorizontalMetricBar[] = [
  { id: 'ta-1', label: 'Liza Manalo', value: 175, maxValue: 180, displayValue: '175', barColorClass: 'bg-emerald-600' },
  { id: 'ta-2', label: 'Rommel Bautista', value: 170, maxValue: 180, displayValue: '170', barColorClass: 'bg-emerald-600' },
  { id: 'ta-3', label: 'Joy Marquez', value: 61, maxValue: 180, displayValue: '61', barColorClass: 'bg-emerald-600' },
  { id: 'ta-4', label: 'Noel Santiago', value: 53, maxValue: 180, displayValue: '53', barColorClass: 'bg-emerald-600' },
  { id: 'ta-5', label: 'Teresa Rosales', value: 39, maxValue: 180, displayValue: '39', barColorClass: 'bg-emerald-600' },
  { id: 'ta-6', label: 'Joanna Cruz, RN', value: 27, maxValue: 180, displayValue: '27', barColorClass: 'bg-emerald-600' },
  { id: 'ta-7', label: 'Cris Lopez', value: 23, maxValue: 180, displayValue: '23', barColorClass: 'bg-emerald-600' },
  { id: 'ta-8', label: 'Paolo Garcia, RN', value: 20, maxValue: 180, displayValue: '20', barColorClass: 'bg-emerald-600' },
  { id: 'ta-9', label: 'Dr. Andrea Reyes', value: 20, maxValue: 180, displayValue: '20', barColorClass: 'bg-emerald-600' },
  { id: 'ta-10', label: 'Dr. Miguel Santos', value: 16, maxValue: 180, displayValue: '16', barColorClass: 'bg-emerald-600' },
];

export const INITIAL_CDR_RECORDS: CallDetailRecord[] = [
  { id: 'cdr-1', time: 'Dec 17, 04:19 PM', type: 'inbound', from: '0912 345 6789', toName: 'Rommel Bautista (1002)', toSub: 'Switchboard / Operator', status: 'ANSWERED', wait: '22s', talk: '1:14', disposition: 'Appointment booked', daysAgo: 0 },
  { id: 'cdr-2', time: 'Dec 17, 04:03 PM', type: 'internal', from: 'Rosario Aquino, RN (1411)', toName: 'Ramon Fernandez, RPh (1903)', status: 'ABANDONED', wait: '22s', talk: '1:14', disposition: '', daysAgo: 0 },
  { id: 'cdr-3', time: 'Dec 17, 03:59 PM', type: 'internal', from: 'Maricel Flores, RN (1311)', toName: 'Dr. Miguel Santos (1101)', status: 'MISSED', wait: '108s', talk: '', disposition: '', daysAgo: 0 },
  { id: 'cdr-4', time: 'Dec 17, 03:57 PM', type: 'inbound', from: '0927 896 3233', toName: 'Rommel Bautista (1002)', toSub: 'Switchboard / Operator', status: 'ANSWERED', wait: '22s', talk: '1:14', disposition: 'Transferred', daysAgo: 0 },
  { id: 'cdr-5', time: 'Dec 17, 03:56 PM', type: 'internal', from: 'Daniel Ocampo, RN (1512)', toName: 'Dr. Carlos Villanueva (1201)', status: 'ANSWERED', wait: '22s', talk: '1:14', disposition: 'Information given', daysAgo: 0 },
  { id: 'cdr-6', time: 'Dec 17, 02:50 PM', type: 'inbound', from: '0912 345 6789', toName: 'Rommel Bautista (1002)', toSub: 'Switchboard / Operator', status: 'ANSWERED', wait: '22s', talk: '1:14', disposition: '', daysAgo: 0 },
  { id: 'cdr-7', time: 'Dec 14, 01:58 PM', type: 'internal', from: 'Kevin Lim, RN (1212)', toName: 'Lea Pascual, RN (1513)', status: 'ANSWERED', wait: '22s', talk: '1:14', disposition: '', daysAgo: 3 },
  { id: 'cdr-8', time: 'Dec 2, 01:32 PM', type: 'inbound', from: '0920 542 4621', toName: 'Joy Marquez (1921)', toSub: 'Billing & PhilHealth', status: 'ANSWERED', wait: '22s', talk: '1:14', disposition: '', daysAgo: 15 },
];