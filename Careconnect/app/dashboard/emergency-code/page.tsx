'use client';

import { useEffect, useState } from 'react';
import { CodeCallGrid } from '@/components/emergency-code/CodeCallGrid';
import { ActiveCodesList } from '@/components/emergency-code/ActiveCodesList';
import { RecentHistoryTable } from '@/components/emergency-code/RecentHistoryTable';
import {
  getInitialActiveCodes,
  INITIAL_HISTORY,
} from '@/data/mockEmergencyCodes';
import {
  ActiveEmergencyCode,
  EmergencyCodeHistoryItem,
  EmergencyCodeKey,
} from '@/types/emergency';

export default function EmergencyCodesPage() {
  const [activeCodes, setActiveCodes] = useState<ActiveEmergencyCode[]>([]);
  const [history, setHistory] =
    useState<EmergencyCodeHistoryItem[]>(INITIAL_HISTORY);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const initialCodes = getInitialActiveCodes(Date.now());
      setActiveCodes((prev) => [...prev, ...initialCodes]);
    }, 0);
    return () => clearTimeout(timeout);
  }, []);

  const handleCallCode = (
    codeKey: EmergencyCodeKey,
    location: string,
    department: string
  ) => {
    const newCode: ActiveEmergencyCode = {
      id: `act-${Date.now()}`,
      codeKey,
      location,
      department,
      calledBy: 'System Administrator',
      calledAt: Date.now(),
      responders: ['System Administrator'],
      status: 'Responding',
    };
    setActiveCodes((prev) => [newCode, ...prev]);
  };

  const handleAllClear = (id: string, elapsedFormatted: string) => {
    const target = activeCodes.find((c) => c.id === id);
    if (!target) return;

    const nowFormatted = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    }) +
      ', ' +
      new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });

    const newHistoryEntry: EmergencyCodeHistoryItem = {
      id: `hist-${Date.now()}`,
      codeKey: target.codeKey,
      room: target.location,
      department: target.department,
      calledAtFormatted: nowFormatted,
      calledBy: target.calledBy,
      firstResponse: '10s',
      duration: elapsedFormatted,
      outcome: 'All Clear',
    };

    setActiveCodes((prev) => prev.filter((c) => c.id !== id));
    setHistory((prev) => [newHistoryEntry, ...prev]);
  };

  return (
    <div className="space-y-4 pt-4">
      <CodeCallGrid onCallCode={handleCallCode} />
      <ActiveCodesList activeCodes={activeCodes} onAllClear={handleAllClear} />
      <RecentHistoryTable history={history} />
    </div>
  );
}