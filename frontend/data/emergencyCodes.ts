import {
  EmergencyCodeDefinition,
  EmergencyCodeKey,
} from '@/types/emergency';

export const EMERGENCY_CODE_DEFINITIONS: EmergencyCodeDefinition[] = [
  {
    key: 'blue',
    label: 'Code Blue',
    description: 'Adult cardiac / Respiratory arrest',
    cardBg: 'bg-[#2864A8] hover:bg-[#225692]',
    cardText: 'text-white',
    cardSubtext: 'text-blue-50/90',
    accentBar: 'bg-[#2864A8]',
    labelColor: 'text-[#2864A8]',
  },
  {
    key: 'white',
    label: 'Code White',
    description: 'Pediatric / neonatal emergency',
    cardBg: 'bg-[#F8FAFC] hover:bg-[#F1F5F9]',
    cardText: 'text-brand-navy',
    cardSubtext: 'text-slate-600',
    cardBorder: 'border border-slate-300',
    accentBar: 'bg-slate-200 border border-slate-300',
    labelColor: 'text-brand-navy',
  },
  {
    key: 'red',
    label: 'Code Red',
    description: 'Fire or smoke',
    cardBg: 'bg-alert hover:bg-alert-hover',
    cardText: 'text-white',
    cardSubtext: 'text-red-50/90',
    accentBar: 'bg-alert',
    labelColor: 'text-alert',
  },
  {
    key: 'pink',
    label: 'Code Pink',
    description: 'Infant / child abduction — lockdown',
    cardBg: 'bg-[#B8327A] hover:bg-[#A02A6A]',
    cardText: 'text-white',
    cardSubtext: 'text-pink-50/90',
    accentBar: 'bg-[#B8327A]',
    labelColor: 'text-[#B8327A]',
  },
  {
    key: 'orange',
    label: 'Code Orange',
    description: 'Mass casualty / external disaster',
    cardBg: 'bg-[#B8541A] hover:bg-[#A14815]',
    cardText: 'text-white',
    cardSubtext: 'text-orange-50/90',
    accentBar: 'bg-[#B8541A]',
    labelColor: 'text-[#B8541A]',
  },
  {
    key: 'gray',
    label: 'Code Gray',
    description: 'Combative or aggressive person',
    cardBg: 'bg-[#4B5563] hover:bg-[#3F4854]',
    cardText: 'text-white',
    cardSubtext: 'text-slate-200',
    accentBar: 'bg-[#4B5563]',
    labelColor: 'text-[#4B5563]',
  },
  {
    key: 'silver',
    label: 'Code Silver',
    description: 'Person with a weapon / active threat',
    cardBg: 'bg-[#C5CEDB] hover:bg-[#B4BFCF]',
    cardText: 'text-brand-navy',
    cardSubtext: 'text-slate-700',
    accentBar: 'bg-[#94A3B8]',
    labelColor: 'text-[#475569]',
  },
  {
    key: 'black',
    label: 'Code Black',
    description: 'Bomb threat / suspicious package',
    cardBg: 'bg-[#1F2937] hover:bg-[#17202B]',
    cardText: 'text-white',
    cardSubtext: 'text-slate-300',
    accentBar: 'bg-[#1F2937]',
    labelColor: 'text-[#1F2937]',
  },
  {
    key: 'green',
    label: 'Code Green',
    description: 'Evacuation ordered',
    cardBg: 'bg-[#2E7D4F] hover:bg-[#266A43]',
    cardText: 'text-white',
    cardSubtext: 'text-emerald-50/90',
    accentBar: 'bg-[#2E7D4F]',
    labelColor: 'text-[#2E7D4F]',
  },
  {
    key: 'yellow',
    label: 'Code Yellow',
    description: 'Internal disaster / utility failure',
    cardBg: 'bg-[#BA7E1E] hover:bg-[#A36E19]',
    cardText: 'text-white',
    cardSubtext: 'text-amber-50/90',
    accentBar: 'bg-[#BA7E1E]',
    labelColor: 'text-[#BA7E1E]',
  },
];

export const EMERGENCY_CODE_MAP: Record<
  EmergencyCodeKey,
  EmergencyCodeDefinition
> = EMERGENCY_CODE_DEFINITIONS.reduce(
  (acc, def) => {
    acc[def.key] = def;
    return acc;
  },
  {} as Record<EmergencyCodeKey, EmergencyCodeDefinition>
);
