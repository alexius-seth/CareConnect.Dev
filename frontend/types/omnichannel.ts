export type InboxChannel = 'SMS' | 'Message';

export type InboxStatus = 'Open' | 'Pending' | 'Resolved';

export interface InboxMessage {
  id: string;
  sender: 'contact' | 'agent';
  text: string;
  time: string;
}

export interface InboxThread {
  id: string;
  contactName: string;
  phone?: string;
  channel: InboxChannel;
  platform: 'whatsapp' | 'messenger' | 'sms';
  status: InboxStatus;
  lastMessage: string;
  lastTimestamp: string;
  messages: InboxMessage[];
}
