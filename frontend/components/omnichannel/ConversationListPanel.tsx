// components/omnichannel/ConversationListPanel.tsx
'use client';

import { MessageCircle, Search, UserCircle2 } from 'lucide-react';
import { InboxChannel, InboxThread } from '@/types/omnichannel';

interface ConversationListPanelProps {
  threads: InboxThread[];
  selectedThreadId: string | null;
  onSelectThread: (id: string) => void;
  activeChannel: InboxChannel;
  onChannelChange: (channel: InboxChannel) => void;
  searchQuery: string;
  onSearchChange: (val: string) => void;
}

export function ConversationListPanel({
  threads,
  selectedThreadId,
  onSelectThread,
  activeChannel,
  onChannelChange,
  searchQuery,
  onSearchChange,
}: ConversationListPanelProps) {
  return (
    <section className="flex h-[38rem] flex-col rounded-xl border border-slate-200/80 bg-white p-3 shadow-2xs">
      {/* Search Input */}
      <div className="relative mb-3 shrink-0">
        <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search"
          className="w-full rounded-lg border border-slate-200 bg-slate-50/70 py-1.5 pr-3 pl-8 text-xs text-brand-navy placeholder:text-slate-400 focus:border-brand-blue focus:bg-white focus:outline-none"
        />
      </div>

      {/* SMS / Message Segmented Tabs */}
      <div className="mb-2 grid shrink-0 grid-cols-2 rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold">
        {(['SMS', 'Message'] as InboxChannel[]).map((channel) => {
          const isActive = activeChannel === channel;
          return (
            <button
              key={channel}
              type="button"
              onClick={() => onChannelChange(channel)}
              className={`rounded-md py-1.5 transition ${
                isActive
                  ? 'bg-white text-brand-navy shadow-2xs'
                  : 'text-slate-500 hover:text-brand-navy'
              }`}
            >
              {channel}
            </button>
          );
        })}
      </div>

      {/* Thread List */}
      <div className="card-scroll flex-1 overflow-y-auto divide-y divide-slate-100 pr-0.5">
        {threads.length === 0 ? (
          <div className="flex h-full items-center justify-center text-xs font-medium text-slate-400">
            No conversations found.
          </div>
        ) : (
          threads.map((thread) => {
            const isSelected = thread.id === selectedThreadId;
            return (
              <button
                key={thread.id}
                type="button"
                onClick={() => onSelectThread(thread.id)}
                className={`flex w-full items-start gap-2.5 px-2 py-3 text-left transition ${
                  isSelected ? 'bg-slate-50' : 'hover:bg-slate-50/60'
                }`}
              >
                <UserCircle2 className="h-9 w-9 shrink-0 stroke-[1.3] text-brand-navy" />

                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="truncate text-xs font-bold text-brand-navy">
                      {thread.contactName}
                    </p>
                    <span className="shrink-0 text-[10px] text-slate-400">
                      {thread.lastTimestamp}
                    </span>
                  </div>

                  <p className="mt-1 flex items-center gap-1 truncate text-[11px] text-slate-500">
                    <MessageCircle
                      className={`h-3 w-3 shrink-0 ${
                        thread.platform === 'whatsapp'
                          ? 'text-green-600'
                          : thread.platform === 'messenger'
                          ? 'text-sky-500'
                          : 'text-brand-blue'
                      }`}
                    />
                    <span className="truncate">{thread.lastMessage}</span>
                  </p>
                </div>
              </button>
            );
          })
        )}
      </div>
    </section>
  );
}