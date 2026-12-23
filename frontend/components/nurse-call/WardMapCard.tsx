// components/nurse-call/WardMapCard.tsx
import { BedAlertStatus, WardRoom } from '@/types/nurseCall';

interface WardMapCardProps {
  rooms: WardRoom[];
}

function getBedStyle(status: BedAlertStatus) {
  switch (status) {
    case 'High':
      return 'bg-amber-600 text-white border-amber-600';
    case 'Critical':
      return 'bg-red-600 text-white border-red-600';
    case 'EnRoute':
      return 'bg-green-600 text-white border-green-600';
    default:
      return 'bg-slate-100 text-slate-700 border-slate-200';
  }
}

export function WardMapCard({ rooms }: WardMapCardProps) {
  return (
    <section className="flex h-72 flex-col rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
      <div className="mb-3 flex shrink-0 flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-bold text-brand-navy">Ward map</h2>

        <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-slate-600">
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-blue" />
            Normal
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-600" />
            High
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-red-600" />
            Critical
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-green-600" />
            Nurse en route
          </span>
        </div>
      </div>

      <div className="card-scroll flex-1 overflow-y-auto pr-1">
        {rooms.length === 0 ? (
          <div className="flex h-full items-center justify-center text-xs font-medium text-slate-400">
            No rooms found for this ward.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {rooms.map((room) => {
              const shortNurse = room.assignedNurse.replace(', RN', '');
              return (
                <div
                  key={room.id}
                  className="rounded-lg border border-slate-200 bg-white p-2"
                >
                  <div className="flex items-start justify-between gap-1">
                    <span className="text-xs font-bold text-brand-navy">
                      {room.roomNumber}
                    </span>
                    <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-green-500" />
                  </div>
                  <p className="mt-0.5 truncate text-[10px] font-medium text-slate-500">
                    {shortNurse}
                  </p>

                  <div className="mt-2 grid grid-cols-2 gap-1.5">
                    <span
                      className={`rounded-sm border py-0.5 text-center text-[10px] font-bold ${getBedStyle(
                        room.bedAStatus
                      )}`}
                    >
                      A
                    </span>
                    <span
                      className={`rounded-sm border py-0.5 text-center text-[10px] font-bold ${getBedStyle(
                        room.bedBStatus
                      )}`}
                    >
                      B
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}