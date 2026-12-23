// app/dashboard/operator-panel/page.tsx
'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  OPERATOR_DEPARTMENTS,
  INITIAL_LIVE_INTERNAL_CALLS,
} from '@/data/mockOperatorPanel';
import { ON_CALL_NOW } from '@/data/mockCommandCenter';
import { LiveInternalCall, PresenceStatus } from '@/types/careconnect';
import { OperatorFilterBar } from '@/components/operator-panel/OperatorFilterBar';
import { DepartmentExtensionsBoard } from '@/components/operator-panel/DepartmentExtensionsBoard';
import { LiveInternalCallsCard } from '@/components/operator-panel/LiveInternalCallsCard';
import { WaitingCallersCard } from '@/components/operator-panel/WaitingCallersCard';
import { OnCallNowCard } from '@/components/command-center/OnCallNowCard';

export default function OperatorPanelPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState<PresenceStatus | 'All'>('All');
  const [liveCalls, setLiveCalls] = useState<LiveInternalCall[]>(
    INITIAL_LIVE_INTERNAL_CALLS
  );
  const [dialBanner, setDialBanner] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveCalls((prev) =>
        prev.map((c) => ({ ...c, elapsedSeconds: c.elapsedSeconds + 1 }))
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const departmentNames = useMemo(
    () => OPERATOR_DEPARTMENTS.map((d) => d.department),
    []
  );

  const filteredGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return OPERATOR_DEPARTMENTS.filter((dept) =>
      selectedDepartment === 'All' ? true : dept.department === selectedDepartment
    )
      .map((dept) => {
        const matchingExtensions = dept.extensions.filter((person) => {
          const matchesStatus =
            selectedStatus === 'All' ? true : person.status === selectedStatus;
          const matchesQuery =
            !q ||
            person.name.toLowerCase().includes(q) ||
            person.ext.toLowerCase().includes(q) ||
            person.role.toLowerCase().includes(q) ||
            dept.department.toLowerCase().includes(q);
          return matchesStatus && matchesQuery;
        });

        return {
          ...dept,
          extensions: matchingExtensions,
        };
      })
      .filter((dept) => {
        if (!q && selectedStatus === 'All') return true;
        return dept.extensions.length > 0;
      });
  }, [searchQuery, selectedDepartment, selectedStatus]);

  const handleStatusToggle = (status: PresenceStatus) => {
    setSelectedStatus((prev) => (prev === status ? 'All' : status));
  };

  const handleDial = (targetLabel: string, ext: string) => {
    setDialBanner(`Dialing ${targetLabel} · Ext ${ext}`);
    setTimeout(() => {
      setDialBanner((current) =>
        current === `Dialing ${targetLabel} · Ext ${ext}` ? null : current
      );
    }, 2500);
  };

  return (
    <div className="flex h-full flex-col gap-3">
      <OperatorFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedDepartment={selectedDepartment}
        onDepartmentChange={setSelectedDepartment}
        departments={departmentNames}
        selectedStatus={selectedStatus}
        onStatusToggle={handleStatusToggle}
      />

      {dialBanner && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-[#1E3A5F]">
          {dialBanner}
        </div>
      )}

      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left: Department Extensions Board */}
        <div className="flex min-h-[28rem] flex-col lg:col-span-8 lg:min-h-0">
          <DepartmentExtensionsBoard
            groups={filteredGroups}
            onDialExtension={handleDial}
          />
        </div>

        {/* Right: Live Internal Calls, Waiting Callers, On-Call Quick Dial */}
        <div className="space-y-4 lg:col-span-4">
          <LiveInternalCallsCard calls={liveCalls} />
          <WaitingCallersCard count={0} />
          <OnCallNowCard departments={ON_CALL_NOW} />
        </div>
      </div>
    </div>
  );
}