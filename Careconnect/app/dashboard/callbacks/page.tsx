// app/dashboard/callbacks/page.tsx
'use client';

import { useMemo, useState } from 'react';
import { INITIAL_CALLBACKS } from '@/data/mockCallbacks';
import { CallbackItem, CallbackStatus } from '@/types/careconnect';
import { CallbacksFilterDropdown } from '@/components/callbacks/CallbacksFilterDropdown';
import { CallbacksTableCard } from '@/components/callbacks/CallbacksTableCard';

export default function CallbacksPage() {
  const [callbacks, setCallbacks] = useState<CallbackItem[]>(INITIAL_CALLBACKS);
  const [statusFilter, setStatusFilter] = useState<CallbackStatus>('Open');
  const [banner, setBanner] = useState<string | null>(null);

  const visibleItems = useMemo(
    () => callbacks.filter((cb) => cb.status === statusFilter),
    [callbacks, statusFilter]
  );

  const showBanner = (message: string) => {
    setBanner(message);
    setTimeout(() => {
      setBanner((prev) => (prev === message ? null : prev));
    }, 2500);
  };

  const handleClaim = (id: string) => {
    setCallbacks((prev) =>
      prev.map((cb) =>
        cb.id === id ? { ...cb, assignedTo: 'System Administrator' } : cb
      )
    );
    showBanner('Callback claimed by System Administrator.');
  };

  const handleCall = (item: CallbackItem) => {
    showBanner(`Calling ${item.callerName} (${item.phone})...`);
  };

  const handleDone = (id: string) => {
    setCallbacks((prev) =>
      prev.map((cb) =>
        cb.id === id
          ? {
              ...cb,
              status: 'Completed',
              resolutionNote: 'Called back — resolved',
            }
          : cb
      )
    );
    showBanner('Callback marked as completed.');
  };

  const handleDismiss = (id: string) => {
    setCallbacks((prev) =>
      prev.map((cb) => (cb.id === id ? { ...cb, status: 'Dismissed' } : cb))
    );
    showBanner('Callback dismissed.');
  };

  return (
    <div className="space-y-3">
      <div className="flex justify-end">
        <CallbacksFilterDropdown
          value={statusFilter}
          onChange={setStatusFilter}
        />
      </div>

      {banner && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-[#1E3A5F]">
          {banner}
        </div>
      )}

      <CallbacksTableCard
        items={visibleItems}
        activeStatus={statusFilter}
        onClaim={handleClaim}
        onCall={handleCall}
        onDone={handleDone}
        onDismiss={handleDismiss}
      />
    </div>
  );
}