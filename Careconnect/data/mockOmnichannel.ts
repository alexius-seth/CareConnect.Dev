// data/mockOmnichannel.ts
import { InboxThread } from '@/types/careconnect';

export const INITIAL_INBOX_THREADS: InboxThread[] = [
  {
    id: 'th-1',
    contactName: 'Liza Manalo',
    phone: '0917 555 0101',
    channel: 'Message',
    platform: 'whatsapp',
    status: 'Open',
    lastMessage: 'Message received!',
    lastTimestamp: 'Just now',
    messages: [
      { id: 'm-1', sender: 'contact', text: 'Message here Message here\nMessage here', time: '1:10 PM' },
      { id: 'm-2', sender: 'contact', text: 'Message here Message here', time: '1:11 PM' },
      { id: 'm-3', sender: 'agent', text: 'Message here', time: '1:12 PM' },
      { id: 'm-4', sender: 'agent', text: 'Message here Message here Message here\nMessage here Message here', time: '1:13 PM' },
      { id: 'm-5', sender: 'agent', text: 'Message here', time: '1:14 PM' },
      { id: 'm-6', sender: 'contact', text: 'Message here', time: '1:15 PM' },
      { id: 'm-7', sender: 'agent', text: 'Message here  Message here', time: '1:16 PM' },
      { id: 'm-8', sender: 'contact', text: 'Message here', time: '1:17 PM' },
      { id: 'm-9', sender: 'contact', text: 'Message here', time: '1:17 PM' },
      { id: 'm-10', sender: 'contact', text: 'Message here', time: '1:18 PM' },
    ],
  },
  {
    id: 'th-2',
    contactName: 'Rosario Aquino',
    phone: '0917 555 0198',
    channel: 'Message',
    platform: 'messenger',
    status: 'Open',
    lastMessage: 'I am in need of ~',
    lastTimestamp: '23 min ago',
    messages: [
      { id: 'm-21', sender: 'contact', text: 'Hello, I am in need of assistance with my appointment schedule.', time: '12:55 PM' },
      { id: 'm-22', sender: 'agent', text: 'Hi Rosario! Let me check your OPD slot right away.', time: '12:56 PM' },
    ],
  },
  {
    id: 'th-3',
    contactName: 'Pedro Gutierrez',
    phone: '0927 624 3915',
    channel: 'SMS',
    platform: 'sms',
    status: 'Open',
    lastMessage: 'Can I confirm my room inquiry?',
    lastTimestamp: '12 min ago',
    messages: [
      { id: 'm-31', sender: 'contact', text: 'Can I confirm my room inquiry?', time: '1:06 PM' },
    ],
  },
];