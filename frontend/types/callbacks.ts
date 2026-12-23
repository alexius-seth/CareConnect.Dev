export type CallbackStatus = 'Open' | 'Completed' | 'Dismissed';

export interface CallbackItem {
  id: string;
  callerName: string;
  phone: string;
  queue: string;
  reasonBadge: string;
  ageLabel: string;
  assignedTo: string;
  status: CallbackStatus;
  resolutionNote?: string;
}
