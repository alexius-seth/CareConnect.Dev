export interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: number;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Command Center', href: '/dashboard/command-center', icon: 'LayoutGrid' },
  { label: 'Operator Panel', href: '/dashboard/operator-panel', icon: 'Headphones' },
  { label: 'Emergency Codes', href: '/dashboard/emergency-code', icon: 'BellRing' },
  { label: 'Nurse Call', href: '/dashboard/nurse-call', icon: 'Bell' },
  { label: 'Contact Center', href: '/dashboard/contact-center', icon: 'ListChecks' },
  { label: 'Callbacks', href: '/dashboard/callbacks', icon: 'PhoneForwarded' },
  { label: 'Omnichannel Inbox', href: '/dashboard/omnichannel-inbox', icon: 'MessageSquareText' },
  { label: 'On-Call Roster', href: '/dashboard/on-call-roster', icon: 'CalendarCheck' },
  { label: 'Secure Messaging', href: '/dashboard/secure-messaging', icon: 'Send', badge: 4 },
  { label: 'Voicemail', href: '/dashboard/voicemail', icon: 'Voicemail' },
  { label: 'Overhead Paging', href: '/dashboard/overhead-paging', icon: 'Megaphone' },
  { label: 'Directory', href: '/dashboard/directory', icon: 'BookUser' },
  { label: 'Fax', href: '/dashboard/fax', icon: 'Printer' },
  { label: 'Reports', href: '/dashboard/reports', icon: 'BarChart3' },
  { label: 'Recordings', href: '/dashboard/recordings', icon: 'Mic' },
  { label: 'My Settings', href: '/dashboard/settings', icon: 'Settings' },
  { label: 'Administration', href: '/dashboard/administration', icon: 'Users' },
  { label: 'PBX & Routing', href: '/dashboard/pbx-routing', icon: 'Network' },
  { label: 'System', href: '/dashboard/system', icon: 'Sliders' },
];