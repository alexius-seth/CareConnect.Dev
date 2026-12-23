// data/mockContactCenter.ts
import {
  ContactCenterQueue,
  IvrMenuOption,
  WaitingCallerItem,
} from '@/types/contactCenter';
import { secondsAgo } from './mockClock';

export const CONTACT_CENTER_QUEUES: ContactCenterQueue[] = [
  {
    id: 'cc-er',
    name: 'ER Hotline',
    queueNumber: '6100',
    slaLabel: 'SLA 10s',
    isPriority: true,
    topAccentClass: 'border-t-red-500',
    dotColorClass: 'bg-red-500',
    waiting: 0,
    offeredToday: 1,
    avgWait: '7s',
    inSla: '100%',
    agents: [
      'Dr. Miguel Santos',
      'Dr. Andrea Reyes',
      'Joanna Cruz',
      'Paolo Garcia',
    ],
  },
  {
    id: 'cc-admitting',
    name: 'Admitting Room',
    queueNumber: '6400',
    slaLabel: 'SLA 30s',
    isPriority: true,
    topAccentClass: 'border-t-emerald-500',
    dotColorClass: 'bg-emerald-500',
    waiting: 0,
    offeredToday: 1,
    avgWait: '3s',
    inSla: '100%',
    agents: ['Liza Manalo', 'Joy Marquez'],
  },
  {
    id: 'cc-switchboard',
    name: 'Switchboard / Operator',
    queueNumber: '6000',
    slaLabel: 'SLA 30s',
    topAccentClass: 'border-t-sky-600',
    dotColorClass: 'bg-sky-600',
    waiting: 0,
    offeredToday: 4,
    avgWait: '5s',
    inSla: '100%',
    agents: ['Liza Manalo', 'Rommel Bautista'],
  },
  {
    id: 'cc-opd',
    name: 'OPD Appointments',
    queueNumber: '6200',
    slaLabel: 'SLA 45s',
    topAccentClass: 'border-t-purple-500',
    dotColorClass: 'bg-purple-500',
    waiting: 0,
    offeredToday: 1,
    avgWait: '10s',
    inSla: '100%',
    agents: ['Rommel Bautista', 'Joy Marquez', 'Cris Lopez'],
  },
  {
    id: 'cc-billing',
    name: 'Billing & PhilHealth',
    queueNumber: '6300',
    slaLabel: 'SLA 60s',
    topAccentClass: 'border-t-amber-500',
    dotColorClass: 'bg-amber-500',
    waiting: 0,
    offeredToday: 1,
    avgWait: '3s',
    inSla: '100%',
    agents: ['Teresa Rosales', 'Noel Santiago'],
  },
];

export const INITIAL_WAITING_CALLERS: WaitingCallerItem[] = [
  {
    id: 'wc-1',
    name: 'Gloria Ignacio',
    phone: '0917 298 6693',
    queueAndIvr: 'Admitting & Room Inquiry · IVR 4',
    dotColorClass: 'bg-emerald-500',
    startedAt: secondsAgo(33), // 0:33
  },
  {
    id: 'wc-2',
    name: 'Maria Dela Rosa',
    phone: '0917 555 0142',
    queueAndIvr: 'Switchboard / Operator · IVR 0',
    dotColorClass: 'bg-sky-600',
    startedAt: secondsAgo(33), // 0:33
  },
  {
    id: 'wc-3',
    name: 'Ricardo Ignacio',
    phone: '0927 739 9990',
    queueAndIvr: 'Billing & PhilHealth · IVR 3',
    dotColorClass: 'bg-amber-500',
    startedAt: secondsAgo(33), // 0:33
  },
];

export const IVR_GREETING =
  '“Thank you for calling Ramos General Hospital. If this is a medical emergency, press 1. For OPD appointments, press 2. For billing and PhilHealth, press 3. For admitting and room inquiries, press 4. For visiting hours, press 5. To speak to the operator, press 0. To reach a person by name, press 9. If you know the extension, dial it now.”';

export const IVR_OPTIONS: IvrMenuOption[] = [
  { key: '0', label: 'Speak to the operator', destination: 'Switchboard / Operator' },
  { key: '1', label: 'Emergency Room hotline', destination: 'Switchboard / Operator' },
  { key: '2', label: 'OPD appointments & doctor schedules', destination: 'Switchboard / Operator' },
  { key: '3', label: 'Billing, PhilHealth & HMO', destination: 'Switchboard / Operator' },
  { key: '4', label: 'Admitting & patient room inquiry', destination: 'Switchboard / Operator' },
  { key: '5', label: 'Visiting hours & directions', destination: 'Switchboard / Operator' },
  { key: '9', label: 'Dial by name', destination: 'Switchboard / Operator' },
];