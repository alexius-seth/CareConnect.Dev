import { ChatMessage, MessagingChannel } from '@/types/messaging';

export const MESSAGING_CHANNELS: MessagingChannel[] = [
  { id: 'all-staff', name: 'All Staff', type: 'broadcast' },
  { id: 'engineering-it', name: 'Engineering & IT', type: 'department' },
  { id: 'admitting-opd', name: 'Admitting & OPD', type: 'department' },
  { id: 'billing-philhealth', name: 'Billing & PhilHealth', type: 'department' },
  { id: 'cardiology', name: 'Cardiology', type: 'department' },
  { id: 'emergency-room', name: 'Emergency Room', type: 'department' },
  { id: 'icu', name: 'Intensive Care Unit', type: 'department' },
  { id: 'laboratory', name: 'Laboratory', type: 'department' },
  { id: 'medical-ward', name: 'Medical Ward', type: 'department' },
  { id: 'ob-gyne', name: 'OB-Gyne & Delivery Room', type: 'department' },
  { id: 'or-anesthesia', name: 'Operating Room & Anesthesia', type: 'department' },
  { id: 'pediatrics-ward', name: 'Pediatrics Ward', type: 'department' },
  { id: 'pharmacy', name: 'Pharmacy', type: 'department' },
  { id: 'radiology', name: 'Radiology & Imaging', type: 'department' },
  { id: 'security', name: 'Security', type: 'department' },
  { id: 'surgical-ward', name: 'Surgical Ward', type: 'department' },
  { id: 'switchboard', name: 'Switchboard', type: 'department' },
];

export const INITIAL_MESSAGES: ChatMessage[] = [
  // All Staff Broadcast
  {
    id: 'msg-1',
    channelId: 'all-staff',
    senderName: 'You',
    senderExt: '1000',
    timestamp: 'Dec 25, 02:09 AM',
    content:
      "Welcome to CareConnect — Ramos General Hospital's unified communications platform. Use the softphone (bottom-right) to call any extension, department, or on-call clinician.",
    priority: 'Normal',
    isOwn: true,
  },
  {
    id: 'msg-2',
    channelId: 'all-staff',
    senderName: 'Juan Ramirez, RN',
    senderExt: '1412',
    timestamp: 'Dec 25, 02:09 AM',
    content: 'Code Blue — Room 305 bed B, Medical Ward — smoke test',
    priority: 'Stat',
    isOwn: false,
  },
  {
    id: 'msg-3',
    channelId: 'all-staff',
    senderName: 'Juan Ramirez, RN',
    senderExt: '1412',
    timestamp: 'Dec 25, 02:09 AM',
    content: 'Code Blue — Room 305 bed B — ALL CLEAR (ROSC achieved)',
    priority: 'Normal',
    isOwn: false,
  },
  {
    id: 'msg-4',
    channelId: 'all-staff',
    senderName: 'You',
    senderExt: '1000',
    timestamp: 'Dec 25, 02:09 AM',
    content: 'Code Red — Server Room, Engineering & IT',
    priority: 'Stat',
    isOwn: true,
    acknowledgedBy: 'System Administrator',
  },
  {
    id: 'msg-5',
    channelId: 'all-staff',
    senderName: 'You',
    senderExt: '1000',
    timestamp: 'Dec 25, 02:09 AM',
    content: 'Code Red — Server Room — ALL CLEAR (All clear)',
    priority: 'Normal',
    isOwn: true,
  },

  // Intensive Care Unit
  {
    id: 'msg-icu-1',
    channelId: 'icu',
    senderName: 'System',
    timestamp: '02:06 PM',
    content:
      'Escalation L1: Bathroom assistance at Room ICU-1-A is still unanswered.',
    priority: 'Urgent',
    isSystem: true,
  },
];