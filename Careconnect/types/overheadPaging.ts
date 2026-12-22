export type PagingZone =
  | 'Entire Hospital'
  | 'Emergency Room'
  | 'Medical Ward'
  | 'Intensive Care Unit'
  | 'Surgical Ward'
  | 'Pediatrics Ward';

export type PagingPriority = 'Normal' | 'High' | 'Urgent / Stat';

export interface RecentPageItem {
  id: string;
  zoneBadge: string;
  zoneBadgeVariant: 'neutral' | 'alert';
  message: string;
  meta: string;
}
