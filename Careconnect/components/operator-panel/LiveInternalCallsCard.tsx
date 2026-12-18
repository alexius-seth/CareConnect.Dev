// components/operator-panel/LiveInternalCallsCard.tsx
import { LiveInternalCall } from '@/types/careconnect';

interface LiveInternalCallsCardProps {
  calls: LiveInternalCall[];
}

function formatTimer(totalSeconds: number) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function LiveInternalCallsCard({ calls }: LiveInternalCallsCardProps) {
  return (
    <section className="flex h-36 flex-col rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
      <div className="mb-2 flex shrink-0 items-center justify-between gap-2">
        <h2 className="text-sm font-bold text-[#1E3A5F]">Live internal calls</h2>
        <span className="text-xs font-semibold text-slate-400 tabular-nums">
          ({calls.length})
        </span>
      </div>

      <div className="card-scroll flex-1 overflow-y-auto">
        {calls.length === 0 ? (
          <div className="flex h-full items-center justify-center text-xs font-medium text-slate-400">
            No active internal calls
          </div>
        ) : (
          <div className="space-y-2">
            {calls.map((call) => (
              <div
                key={call.id}
                className="flex items-start justify-between gap-2 rounded-lg bg-slate-50/60 p-2"
              >
                <div className="flex min-w-0 items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-bold text-[#1E3A5F]">
                      {call.from} → {call.to}
                    </p>
                    <p className="mt-0.5 text-[10px] text-slate-400">
                      {call.detail}
                    </p>
                  </div>
                </div>

                <span className="shrink-0 text-[11px] font-bold text-[#1E3A5F] tabular-nums">
                  {formatTimer(call.elapsedSeconds)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}