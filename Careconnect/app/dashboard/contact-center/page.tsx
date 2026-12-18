// app/dashboard/contact-center/page.tsx
'use client';

import { useEffect, useState } from 'react';
import {
  CONTACT_CENTER_QUEUES,
  INITIAL_WAITING_CALLERS,
} from '@/data/mockContactCenter';
import { WaitingCallerItem } from '@/types/careconnect';
import { QueueCardsGrid } from '@/components/contact-center/QueueCardsGrid';
import { WaitingCallersPanel } from '@/components/contact-center/WaitingCallersPanel';
import { IvrMenuPanel } from '@/components/contact-center/IvrMenuPanel';

export default function ContactCenterPage() {
  const [callers, setCallers] = useState<WaitingCallerItem[]>(
    INITIAL_WAITING_CALLERS
  );
  const [banner, setBanner] = useState<string | null>(null);

  // Tick waiting caller timers every second
  useEffect(() => {
    const interval = setInterval(() => {
      setCallers((prev) =>
        prev.map((c) => ({ ...c, waitSeconds: c.waitSeconds + 1 }))
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleAcceptCaller = (id: string) => {
    const caller = callers.find((c) => c.id === id);
    setCallers((prev) => prev.filter((c) => c.id !== id));
    if (caller) {
      setBanner(`Connected to ${caller.name} (${caller.phone})`);
      setTimeout(() => setBanner(null), 3000);
    }
  };

  const handleEditIvr = () => {
    setBanner('IVR menu editor coming soon.');
    setTimeout(() => setBanner(null), 2500);
  };

  return (
    <div className="space-y-4">
      {banner && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-[#1E3A5F]">
          {banner}
        </div>
      )}

      <QueueCardsGrid queues={CONTACT_CENTER_QUEUES} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <WaitingCallersPanel
            callers={callers}
            onAccept={handleAcceptCaller}
          />
        </div>

        <div className="lg:col-span-6">
          <IvrMenuPanel onEditClick={handleEditIvr} />
        </div>
      </div>
    </div>
  );
}