export type EmergencyCodeKey =
  | 'blue'
  | 'white'
  | 'red'
  | 'pink'
  | 'orange'
  | 'gray'
  | 'silver'
  | 'black'
  | 'green'
  | 'yellow';

export interface EmergencyCodeDefinition {
  key: EmergencyCodeKey;
  label: string;
  description: string;
  cardBg: string;
  cardText: string;
  cardSubtext: string;
  cardBorder?: string;
  accentBar: string;
  labelColor: string;
}

export interface ActiveEmergencyCode {
  id: string;
  codeKey: EmergencyCodeKey;
  location: string;
  department: string;
  calledBy: string;
  calledAt: number; // Unix timestamp (ms) for live elapsed timer
  responders: string[];
  status: 'Responding' | 'En Route' | 'On Scene';
}

export interface EmergencyCodeHistoryItem {
  id: string;
  codeKey: EmergencyCodeKey;
  room: string;
  department: string;
  calledAtFormatted: string;
  calledBy: string;
  firstResponse: string;
  duration: string;
  outcome: string;
}