// app/dashboard/nurse-call/page.tsx
'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  INITIAL_NURSE_REQUESTS,
  INITIAL_WARD_ROOMS,
} from '@/data/mockNurseCall';
import {
  NurseCallRequest,
  WardName,
  WardRoom,
} from '@/types/careconnect';
import { WardTabs } from '@/components/nurse-call/WardTabs';
import { OpenRequestsCard } from '@/components/nurse-call/OpenRequestsCard';
import { WardMapCard } from '@/components/nurse-call/WardMapCard';
import { RoomAssignmentsTable } from '@/components/nurse-call/RoomAssignmentsTable';

export default function NurseCallPage() {
  const [selectedWard, setSelectedWard] = useState<'All wards' | WardName>(
    'Medical Ward'
  );
  const [requests, setRequests] = useState<NurseCallRequest[]>(
    INITIAL_NURSE_REQUESTS
  );
  const [rooms, setRooms] = useState<WardRoom[]>(INITIAL_WARD_ROOMS);

  // Tick elapsed request timers every second
  useEffect(() => {
    const interval = setInterval(() => {
      setRequests((prev) =>
        prev.map((r) => ({ ...r, elapsedSeconds: r.elapsedSeconds + 1 }))
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const filteredRequests = useMemo(
    () =>
      selectedWard === 'All wards'
        ? requests
        : requests.filter((r) => r.ward === selectedWard),
    [requests, selectedWard]
  );

  const filteredRooms = useMemo(
    () =>
      selectedWard === 'All wards'
        ? rooms
        : rooms.filter((r) => r.ward === selectedWard),
    [rooms, selectedWard]
  );

  const handleAccept = (id: string) => {
    const target = requests.find((r) => r.id === id);
    setRequests((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              status: 'Accepted',
              badgeText: `${r.assignedNurse.replace(', RN', ' RN')}, en route`,
              badgeVariant: 'enroute',
            }
          : r
      )
    );

    if (target) {
      setRooms((prev) =>
        prev.map((rm) =>
          rm.roomNumber === target.room
            ? {
                ...rm,
                bedAStatus: target.bed === 'A' ? 'EnRoute' : rm.bedAStatus,
                bedBStatus: target.bed === 'B' ? 'EnRoute' : rm.bedBStatus,
              }
            : rm
        )
      );
    }
  };

  const handleDone = (id: string) => {
    const target = requests.find((r) => r.id === id);
    setRequests((prev) => prev.filter((r) => r.id !== id));

    if (target) {
      setRooms((prev) =>
        prev.map((rm) =>
          rm.roomNumber === target.room
            ? {
                ...rm,
                bedAStatus: target.bed === 'A' ? 'Normal' : rm.bedAStatus,
                bedBStatus: target.bed === 'B' ? 'Normal' : rm.bedBStatus,
              }
            : rm
        )
      );
    }
  };

  const handleRaiseRequest = () => {
    const room = filteredRooms[0] ?? rooms[0];
    if (!room) return;

    const newReq: NurseCallRequest = {
      id: `nr-${Date.now()}`,
      room: room.roomNumber,
      bed: 'B',
      ward: room.ward,
      reason: 'Nurse assistance',
      assignedNurse: room.assignedNurse,
      badgeText: 'Escalated L1',
      badgeVariant: 'escalated',
      elapsedSeconds: 0,
      status: 'Open',
    };

    setRequests((prev) => [newReq, ...prev]);
    setRooms((prev) =>
      prev.map((rm) =>
        rm.id === room.id ? { ...rm, bedBStatus: 'High' } : rm
      )
    );
  };

  const handleAssignNurse = (roomId: string, nurseName: string) => {
    const room = rooms.find((r) => r.id === roomId);
    setRooms((prev) =>
      prev.map((r) =>
        r.id === roomId ? { ...r, assignedNurse: nurseName } : r
      )
    );
    if (room) {
      setRequests((prev) =>
        prev.map((req) =>
          req.room === room.roomNumber
            ? { ...req, assignedNurse: nurseName }
            : req
        )
      );
    }
  };

  return (
    <div className="space-y-4">
      <WardTabs selectedWard={selectedWard} onSelectWard={setSelectedWard} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <OpenRequestsCard
            requests={filteredRequests}
            onRaiseRequest={handleRaiseRequest}
            onAccept={handleAccept}
            onDone={handleDone}
          />
        </div>

        <div className="lg:col-span-5">
          <WardMapCard rooms={filteredRooms} />
        </div>
      </div>

      <RoomAssignmentsTable
        rooms={filteredRooms}
        onAssignNurse={handleAssignNurse}
      />
    </div>
  );
}