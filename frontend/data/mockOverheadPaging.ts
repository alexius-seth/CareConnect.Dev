// data/mockOverheadPaging.ts
import {
  PagingPriority,
  PagingZone,
  RecentPageItem,
} from '@/types/overheadPaging';

export const PAGING_ZONES: PagingZone[] = [
  'Entire Hospital',
  'Emergency Room',
  'Medical Ward',
  'Intensive Care Unit',
  'Surgical Ward',
  'Pediatrics Ward',
];

export const PAGING_PRIORITIES: PagingPriority[] = [
  'Normal',
  'High',
  'Urgent / Stat',
];

export const QUICK_ANNOUNCEMENT_TEMPLATES: string[] = [
  'Visiting hours are now over. Thank you for your cooperation.',
  'Dr. ____, please call extension ____.',
  'Housekeeping to the Emergency Room, stat.',
  'Attention all staff: fire drill in five minutes.',
  'Rapid response team to ____.',
];

export const INITIAL_RECENT_PAGES: RecentPageItem[] = [
  {
    id: 'pg-1',
    zoneBadge: 'ALL',
    zoneBadgeVariant: 'neutral',
    message: 'Attention all staff: fire drill in five minutes.',
    meta: 'System Administrator · Dec 2, 02:34 PM',
  },
  {
    id: 'pg-2',
    zoneBadge: 'ENG',
    zoneBadgeVariant: 'alert',
    message:
      'Code Red. Server Room, Engineering & IT. Code Red. Server Room, Engineering & IT.',
    meta: 'System Administrator · Dec 2, 02:34 PM',
  },
  {
    id: 'pg-3',
    zoneBadge: 'MW',
    zoneBadgeVariant: 'neutral',
    message: 'Nurse call, room 305 bed A. IV / pump alarm. Please respond.',
    meta: 'System · Dec 2, 02:34 PM',
  },
  {
    id: 'pg-4',
    zoneBadge: 'ALL',
    zoneBadgeVariant: 'alert',
    message:
      'Code Blue. Room 305 bed B, Medical Ward. Code Blue. Room 305 bed B, Medical Ward.',
    meta: 'Juan Ramirez, RN · Dec 2, 02:34 PM',
  },
  {
    id: 'pg-5',
    zoneBadge: 'ICU',
    zoneBadgeVariant: 'neutral',
    message:
      'Nurse call, room ICU-1 bed A. Bathroom assistance. Please respond.',
    meta: 'System · Dec 2, 02:34 PM',
  },
];