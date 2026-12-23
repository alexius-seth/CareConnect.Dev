// data/mockRecordings.ts
import { CallRecordingItem, RecordingPeriod } from '@/types/careconnect';

export const RECORDING_PERIODS: RecordingPeriod[] = [
  '7 days',
  '14 days',
  '30 days',
  'All',
];

export const INITIAL_RECORDINGS: CallRecordingItem[] = [
  {
    id: 'rec-1',
    when: 'Dec 18, 03:54 PM',
    call: 'Dr. Miguel Santos (1101)',
    type: 'Call',
    length: '0:07',
    durationSeconds: 7,
    by: 'System Administrator',
    daysAgo: 0,
  },
  {
    id: 'rec-2',
    when: 'Dec 1, 11:33 AM',
    call: 'Rosario Aquino, RN (1411)',
    type: 'Call',
    length: '0:20',
    durationSeconds: 20,
    by: 'Dr. Miguel Santos (1101)',
    daysAgo: 17,
  },
  {
    id: 'rec-3',
    when: 'Dec 1, 08:53 PM',
    call: 'Juan Ramirez, RN (1412)',
    type: 'Call',
    length: '0:10',
    durationSeconds: 10,
    by: 'Dr. Richard Tan (1701)',
    daysAgo: 17,
  },
  {
    id: 'rec-4',
    when: 'Nov 26, 11:03 PM',
    call: 'Juan Ramirez, RN (1412)',
    type: 'Call',
    length: '0:12',
    durationSeconds: 12,
    by: 'Dr. Miguel Santos (1101)',
    daysAgo: 22,
  },
];