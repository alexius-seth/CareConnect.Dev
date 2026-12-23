export interface ContactCenterQueue {
  id: string;
  name: string;
  queueNumber: string;
  slaLabel: string;
  isPriority?: boolean;
  topAccentClass: string;
  dotColorClass: string;
  waiting: number;
  offeredToday: number;
  avgWait: string;
  inSla: string;
  agents: string[];
}

export interface WaitingCallerItem {
  id: string;
  name: string;
  phone: string;
  queueAndIvr: string;
  dotColorClass: string;
  startedAt: number; // Unix timestamp (ms)
}

export interface IvrMenuOption {
  key: string;
  label: string;
  destination: string;
}
