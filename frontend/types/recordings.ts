export type RecordingPeriod = '7 days' | '14 days' | '30 days' | 'All';

export interface CallRecordingItem {
  id: string;
  when: string;
  call: string;
  type: 'Call' | 'Conference' | 'Callback';
  length: string;
  durationSeconds: number;
  by: string;
  daysAgo: number;
}
