export interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: number;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Command Center', href: 'dashboard/command-center', icon: 'LayoutGrid' },
  { label: 'Operator Panel', href: '/operator-panel', icon: 'Headphones' },
  { label: 'Emergency Codes', href: '/emergency-codes', icon: 'BellRing' },
  { label: 'Nurse Call', href: '/nurse-call', icon: 'Bell' },
  { label: 'Contact Center', href: '/contact-center', icon: 'ListChecks' },
  { label: 'Callbacks', href: '/callbacks', icon: 'PhoneForwarded' },
  { label: 'Omnichannel Inbox', href: '/omnichannel-inbox', icon: 'MessageSquareText' },
  { label: 'On-Call Roster', href: '/on-call-roster', icon: 'CalendarCheck' },
  { label: 'Messaging', href: '/messaging', icon: 'Send' },
  { label: 'Voicemail', href: '/voicemail', icon: 'Voicemail' },
  { label: 'Overhead Paging', href: '/overhead-paging', icon: 'Megaphone' },
  { label: 'Directory', href: '/directory', icon: 'BookUser' },
  { label: 'Fax', href: '/fax', icon: 'Printer' },
  { label: 'Reports', href: '/reports', icon: 'BarChart3' },
  { label: 'Recordings', href: '/recordings', icon: 'Mic' },
  { label: 'My Settings', href: '/settings', icon: 'Settings' },
  { label: 'Administration', href: '/administration', icon: 'Users' },
  { label: 'PBX & Routing', href: '/pbx-routing', icon: 'Network' },
  { label: 'System', href: '/system', icon: 'Sliders' },
];