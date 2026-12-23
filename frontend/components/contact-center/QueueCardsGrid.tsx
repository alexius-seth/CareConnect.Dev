// components/contact-center/QueueCardsGrid.tsx
import { ContactCenterQueue } from '@/types/contactCenter';

interface QueueCardsGridProps {
  queues: ContactCenterQueue[];
}

export function QueueCardsGrid({ queues }: QueueCardsGridProps) {
  return (
    <section
      aria-label="Contact center queues"
      className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
    >
      {queues.map((queue) => (
        <article
          key={queue.id}
          className={`flex flex-col justify-between rounded-xl border border-slate-200/80 border-t-[3px] bg-white p-4 shadow-2xs ${queue.topAccentClass}`}
        >
          {/* Card Header */}
          <div>
            <h2 className="text-sm font-bold text-brand-navy">{queue.name}</h2>
            <p className="mt-0.5 text-[10px] font-medium text-slate-400">
              Queue {queue.queueNumber} · {queue.slaLabel}
              {queue.isPriority ? ' · priority' : ''}
            </p>
          </div>

          {/* 4-Column KPI Row */}
          <div className="my-4 grid grid-cols-4 gap-2 text-center">
            <div>
              <p className="text-lg font-bold text-brand-navy tabular-nums">
                {queue.waiting}
              </p>
              <p className="text-[10px] font-medium text-slate-500">Waiting</p>
            </div>
            <div>
              <p className="text-lg font-bold text-brand-navy tabular-nums">
                {queue.offeredToday}
              </p>
              <p className="text-[10px] font-medium text-slate-500">
                Offered today
              </p>
            </div>
            <div>
              <p className="text-lg font-bold text-brand-navy tabular-nums">
                {queue.avgWait}
              </p>
              <p className="text-[10px] font-medium text-slate-500">Avg wait</p>
            </div>
            <div>
              <p className="text-lg font-bold text-brand-navy tabular-nums">
                {queue.inSla}
              </p>
              <p className="text-[10px] font-medium text-slate-500">In SLA</p>
            </div>
          </div>

          {/* Agents Footer */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[10px] font-medium text-slate-500">
            <span className="font-semibold text-slate-600">Agents:</span>
            {queue.agents.map((agent) => (
              <span key={agent} className="inline-flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                <span>{agent}</span>
              </span>
            ))}
          </div>
        </article>
      ))}
    </section>
  );
}