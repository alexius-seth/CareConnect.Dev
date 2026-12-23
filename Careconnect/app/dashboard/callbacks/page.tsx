// app/dashboard/callbacks/page.tsx
'use client';

import { useMemo, useState } from 'react';
import { INITIAL_CALLBACKS } from '@/data/mockCallbacks';
import { CallbackItem, CallbackStatus } from '@/types/callbacks';
import { CallbacksFilterDropdown } from '@/components/callbacks/CallbacksFilterDropdown';
import { CallbacksTableCard } from '@/components/callbacks/CallbacksTableCard';
import { NoticeBanner } from '@/components/ui/NoticeBanner';
import { useNotice } from '@/hooks/useNotice';

export default function CallbacksPage() {
  const [callbacks, setCallbacks] = useState<CallbackItem[]>(INITIAL_CALLBACKS);
  const [statusFilter, setStatusFilter] = useState<CallbackStatus>('Open');
  const { notice, showNotice } = useNotice();

  const visibleItems = useMemo(
    () => callbacks.filter((cb) => cb.status === statusFilter),
    [callbacks, statusFilter]
  );

  const handleClaim = (id: string) => {
    setCallbacks((prev) =>
      prev.map((cb) =>
        cb.id === id ? { ...cb, assignedTo: 'System Administrator' } : cb
      )
    );
    showNotice('Callback claimed by System Administrator.');
  };

  const handleCall = (item: CallbackItem) => {
    showNotice(`Calling ${item.callerName} (${item.phone})...`);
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
    showNotice('Callback marked as completed.');
  };

  const handleDismiss = (id: string) => {
    setCallbacks((prev) =>
      prev.map((cb) => (cb.id === id ? { ...cb, status: 'Dismissed' } : cb))
    );
    showNotice('Callback dismissed.');
  };

  return (
    <div className="space-y-3">
      <div className="flex justify-end">
        <CallbacksFilterDropdown
          value={statusFilter}
          onChange={setStatusFilter}
        />
      </div>

      <NoticeBanner notice={notice} />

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