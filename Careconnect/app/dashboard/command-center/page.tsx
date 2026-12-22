'use client';

import { useEffect, useState } from 'react';
import {
  INITIAL_KPIS,
  INITIAL_EMERGENCY_CODES,
  INITIAL_NURSE_CALLS,
  CALL_QUEUES,
  ON_CALL_NOW,
  TRAFFIC_24H,
} from '@/data/mockCommandCenter';
import { EmergencyCode, NurseCallItem } from '@/types/commandCenter';
import { KpiStrip } from '@/components/command-center/KpiStrip';
import { EmergencyCodesCard } from '@/components/command-center/EmergencyCodesCard';
import { NurseCallsCard } from '@/components/command-center/NurseCallsCard';
import { CallTrafficChart } from '@/components/command-center/CallTrafficChart';
import { CallQueuesCard } from '@/components/command-center/CallQueuesCard';
import { OnCallNowCard } from '@/components/command-center/OnCallNowCard';

export default function CommandCenterPage() {
  const [codes, setCodes] = useState<EmergencyCode[]>(INITIAL_EMERGENCY_CODES);
  const [nurseCalls, setNurseCalls] = useState<NurseCallItem[]>(INITIAL_NURSE_CALLS);

  // Tick active timers every second
  useEffect(() => {
    const interval = setInterval(() => {
      setCodes((prev) =>
        prev.map((c) => ({ ...c, elapsedSeconds: c.elapsedSeconds + 1 }))
      );
      setNurseCalls((prev) =>
        prev.map((n) =>
          n.status === 'Active'
            ? { ...n, elapsedSeconds: n.elapsedSeconds + 1 }
            : n
        )
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleAllClear = (id: string) => {
    setCodes((prev) => prev.filter((c) => c.id !== id));
  };

  const handleAcceptCall = (id: string) => {
    setNurseCalls((prev) =>
      prev.map((n) => (n.id === id ? { ...n, status: 'Accepted' } : n))
    );
  };

  const handleDoneCall = (id: string) => {
    setNurseCalls((prev) => prev.filter((n) => n.id !== id));
  };

  const handleCallCodeModal = () => {
    const newCode: EmergencyCode = {
      id: `ec-${Date.now()}`,
      codeName: 'Code Blue',
      accentColor: 'blue',
      location: 'Ward 2B · Medical Ward',
      description: 'Urgent medical response requested',
      calledBy: 'System Administrator',
      respondingCount: 1,
      respondingNames: 'System Administrator',
      elapsedSeconds: 0,
      status: 'Responding',
    };
    setCodes((prev) => [newCode, ...prev]);
  };

  return (
    <div className="space-y-4">
      <KpiStrip metrics={INITIAL_KPIS} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left Column */}
        <div className="space-y-4 lg:col-span-8">
          <EmergencyCodesCard
            codes={codes}
            onAllClear={handleAllClear}
            onCallCodeClick={handleCallCodeModal}
          />

          <NurseCallsCard
            calls={nurseCalls}
            onAccept={handleAcceptCall}
            onDone={handleDoneCall}
          />

          <CallTrafficChart data={TRAFFIC_24H} />
        </div>

        {/* Right Column */}
        <div className="space-y-4 lg:col-span-4">
          <CallQueuesCard queues={CALL_QUEUES} />
          <OnCallNowCard departments={ON_CALL_NOW} />
        </div>
      </div>
    </div>
  );
}