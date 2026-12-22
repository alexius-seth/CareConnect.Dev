// app/dashboard/contact-center/page.tsx
'use client';

import { useEffect, useState } from 'react';
import {
  CONTACT_CENTER_QUEUES,
  INITIAL_WAITING_CALLERS,
} from '@/data/mockContactCenter';
import { WaitingCallerItem } from '@/types/contactCenter';
import { QueueCardsGrid } from '@/components/contact-center/QueueCardsGrid';
import { WaitingCallersPanel } from '@/components/contact-center/WaitingCallersPanel';
import { IvrMenuPanel } from '@/components/contact-center/IvrMenuPanel';
import { NoticeBanner } from '@/components/ui/NoticeBanner';
import { useNotice } from '@/hooks/useNotice';

export default function ContactCenterPage() {
  const [callers, setCallers] = useState<WaitingCallerItem[]>(
    INITIAL_WAITING_CALLERS
  );
  const { notice, showNotice } = useNotice();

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
      showNotice(`Connected to ${caller.name} (${caller.phone})`, 3000);
    }
  };

  const handleEditIvr = () => {
    showNotice('IVR menu editor coming soon.');
  };

  return (
    <div className="space-y-4">
      <NoticeBanner notice={notice} />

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