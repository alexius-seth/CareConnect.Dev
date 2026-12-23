// components/contact-center/IvrMenuPanel.tsx
'use client';

import { IVR_GREETING, IVR_OPTIONS } from '@/data/mockContactCenter';

interface IvrMenuPanelProps {
  onEditClick: () => void;
}

export function IvrMenuPanel({ onEditClick }: IvrMenuPanelProps) {
  return (
    <section className="flex h-72 flex-col rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs">
      <div className="mb-3 flex shrink-0 items-center justify-between gap-2">
        <h2 className="text-sm font-bold text-brand-navy">
          IVR — Main Hospital Line
        </h2>
        <button
          type="button"
          onClick={onEditClick}
          className="rounded-lg bg-brand-mint px-3 py-1.5 text-xs font-semibold text-brand-navy transition hover:bg-brand-mint-hover"
        >
          Edit menu
        </button>
      </div>

      <div className="card-scroll flex-1 overflow-y-auto pr-1">
        <p className="mb-3 text-[11px] leading-relaxed text-slate-500 italic">
          {IVR_GREETING}
        </p>

        <div className="divide-y divide-slate-100 text-[11px]">
          {IVR_OPTIONS.map((opt) => (
            <div
              key={opt.key}
              className="grid grid-cols-12 items-center gap-2 py-1.5"
            >
              <span className="col-span-1 font-bold text-brand-navy tabular-nums">
                {opt.key}
              </span>
              <span className="col-span-6 truncate font-medium text-slate-700">
                {opt.label}
              </span>
              <span className="col-span-5 truncate text-right text-slate-500">
                → {opt.destination}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-2.5 text-[10px] font-medium text-slate-400">
          No input / invalid → option 0
        </p>
      </div>
    </section>
  );
}