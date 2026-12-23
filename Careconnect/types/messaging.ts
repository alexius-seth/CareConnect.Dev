export type MessagePriority = 'Normal' | 'Urgent' | 'Stat';

export interface MessagingChannel {
  id: string;
  name: string;
  type: 'broadcast' | 'department' | 'direct';
}

export interface ChatMessage {
  id: string;
  channelId: string;
  senderName: string;
  senderExt?: string;
  timestamp: string;
  content: string;
  priority: MessagePriority;
  isOwn?: boolean;
  isSystem?: boolean;
  acknowledgedBy?: string;
}