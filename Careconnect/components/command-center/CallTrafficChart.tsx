import { HourlyTrafficPoint } from '@/types/careconnect';

interface CallTrafficChartProps {
  data: HourlyTrafficPoint[];
}

const MAX_Y = 15;
const Y_TICKS = [15, 11, 8, 4, 0];

export function CallTrafficChart({ data }: CallTrafficChartProps) {
  return (
    <section className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
      <div className="mb-3 flex items-baseline justify-between gap-2">
        <h2 className="text-base font-bold text-[#1E3A5F]">
          Call traffic · last 24 hours
        </h2>
        <span className="text-[11px] font-medium text-slate-400">
          Hourly volume
        </span>
      </div>

      <div className="flex gap-2">
        {/* Y-Axis Labels */}
        <div className="flex h-36 flex-col justify-between pb-5 text-[10px] font-medium text-slate-400 tabular-nums">
          {Y_TICKS.map((tick) => (
            <span key={tick}>{tick}</span>
          ))}
        </div>

        {/* Plot Area */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="relative flex h-32 items-end justify-between gap-1 border-b border-slate-200 px-1">
            {data.map((pt, idx) => {
              const total = pt.internal + pt.inbound;
              const internalPct = Math.min((pt.internal / MAX_Y) * 100, 100);
              const inboundPct = Math.min((pt.inbound / MAX_Y) * 100, 100);

              return (
                <div
                  key={idx}
                  title={`${pt.hourLabel || `Slot ${idx + 1}`}: Internal ${pt.internal}, Inbound ${pt.inbound} (Total ${total})`}
                  className="flex h-full flex-1 flex-col justify-end"
                >
                  {pt.inbound > 0 && (
                    <div
                      style={{ height: `${inboundPct}%` }}
                      className="w-full rounded-t-[2px] bg-[#9EE0B8]"
                    />
                  )}
                  {pt.internal > 0 && (
                    <div
                      style={{ height: `${internalPct}%` }}
                      className={`w-full bg-[#4682B4] ${
                        pt.inbound === 0 ? 'rounded-t-[2px]' : ''
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* X-Axis Labels */}
          <div className="mt-1.5 flex justify-between px-1 text-[10px] font-medium text-slate-400 tabular-nums">
            {data.map((pt, idx) => (
              <span key={idx} className="w-4 text-center">
                {pt.hourLabel}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-2 flex items-center gap-4 text-[11px] font-medium text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-[2px] bg-[#4682B4]" />
          Internal
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-[2px] bg-[#9EE0B8]" />
          Inbound (PSTN/IVR)
        </span>
      </div>
    </section>
  );
}