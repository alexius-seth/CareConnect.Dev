// components/overhead-paging/NewAnnouncementCard.tsx
'use client';

import { ChevronDown, Play, Volume2 } from 'lucide-react';
import {
  PAGING_PRIORITIES,
  PAGING_ZONES,
  QUICK_ANNOUNCEMENT_TEMPLATES,
} from '@/data/mockOverheadPaging';
import { PagingPriority, PagingZone } from '@/types/overheadPaging';

interface NewAnnouncementCardProps {
  zone: PagingZone;
  onZoneChange: (zone: PagingZone) => void;
  priority: PagingPriority;
  onPriorityChange: (priority: PagingPriority) => void;
  message: string;
  onMessageChange: (value: string) => void;
  playAllZones: boolean;
  onPlayAllZonesChange: (checked: boolean) => void;
  onPreviewVoice: () => void;
  onSendAnnouncement: () => void;
}

export function NewAnnouncementCard({
  zone,
  onZoneChange,
  priority,
  onPriorityChange,
  message,
  onMessageChange,
  playAllZones,
  onPlayAllZonesChange,
  onPreviewVoice,
  onSendAnnouncement,
}: NewAnnouncementCardProps) {
  return (
    <section className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-2xs">
      <h2 className="mb-4 text-base font-bold text-brand-navy">
        New announcement
      </h2>

      <div className="space-y-3.5">
        {/* Zone & Priority Row */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[11px] font-medium text-slate-500">
              Zone
            </label>
            <div className="relative">
              <Volume2 className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-brand-navy" />
              <select
                value={zone}
                onChange={(e) => onZoneChange(e.target.value as PagingZone)}
                aria-label="Select paging zone"
                className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-2 pr-8 pl-8 text-xs font-medium text-brand-navy focus:border-brand-blue focus:outline-none"
              >
                {PAGING_ZONES.map((z) => (
                  <option key={z} value={z}>
                    {z}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-medium text-slate-500">
              Priority
            </label>
            <div className="relative">
              <select
                value={priority}
                onChange={(e) =>
                  onPriorityChange(e.target.value as PagingPriority)
                }
                aria-label="Select paging priority"
                className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-2 pr-8 pl-3 text-xs font-medium text-brand-navy focus:border-brand-blue focus:outline-none"
              >
                {PAGING_PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
            </div>
          </div>
        </div>

        {/* Message Textarea */}
        <div>
          <label className="mb-1 block text-[11px] font-medium text-slate-500">
            Message
          </label>
          <textarea
            rows={4}
            value={message}
            onChange={(e) => onMessageChange(e.target.value)}
            placeholder="Type the announcement..."
            className="w-full resize-none rounded-lg border border-slate-200 bg-white p-3 text-xs text-brand-navy placeholder:text-slate-400 focus:border-brand-blue focus:outline-none"
          />
        </div>

        {/* Preset Quick-Fill Chips */}
        <div className="flex flex-wrap gap-1.5">
          {QUICK_ANNOUNCEMENT_TEMPLATES.map((template) => (
            <button
              key={template}
              type="button"
              onClick={() => onMessageChange(template)}
              className="rounded-md border border-slate-200 bg-slate-50/70 px-2.5 py-1 text-left text-[11px] font-medium text-slate-700 transition hover:border-brand-blue/50 hover:bg-slate-100"
            >
              {template}
            </button>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={onPreviewVoice}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-brand-navy transition hover:bg-slate-50"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>Preview voice</span>
          </button>

          <button
            type="button"
            onClick={onSendAnnouncement}
            className="inline-flex items-center gap-1.5 rounded-lg bg-brand-mint px-3.5 py-1.5 text-xs font-semibold text-brand-navy transition hover:bg-brand-mint-hover"
          >
            <Volume2 className="h-3.5 w-3.5" />
            <span>Send announcement</span>
          </button>
        </div>

        {/* Console Zone Preference Checkbox */}
        <label className="flex cursor-pointer items-center gap-2 pt-0.5 text-[11px] font-medium text-slate-500">
          <input
            type="checkbox"
            checked={playAllZones}
            onChange={(e) => onPlayAllZonesChange(e.target.checked)}
            className="h-3.5 w-3.5 rounded border-slate-300 text-brand-blue focus:ring-brand-blue"
          />
          <span>
            Play announcements for all zones on this console (default:
            hospital-wide + my department)
          </span>
        </label>
      </div>
    </section>
  );
}