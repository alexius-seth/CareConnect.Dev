'use client';

import { Megaphone, Hash, Plus, MessageSquare } from 'lucide-react';
import { MessagingChannel } from '@/types/messaging';

interface ChannelSidebarProps {
  channels: MessagingChannel[];
  activeChannelId: string;
  onSelectChannel: (channelId: string) => void;
  onNewDirectMessage?: () => void;
}

export function ChannelSidebar({
  channels,
  activeChannelId,
  onSelectChannel,
  onNewDirectMessage,
}: ChannelSidebarProps) {
  const broadcastChannels = channels.filter((c) => c.type === 'broadcast');
  const departmentChannels = channels.filter((c) => c.type === 'department');
  const directChannels = channels.filter((c) => c.type === 'direct');

  return (
    <aside className="flex w-full shrink-0 flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-2xs md:w-64 lg:w-68">
      <div className="card-scroll flex-1 overflow-y-auto py-3">
        {/* BROADCAST */}
        <div className="px-3 pb-2">
          <p className="px-1.5 pb-1.5 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
            Broadcast
          </p>
          <div className="divide-y divide-slate-100">
            {broadcastChannels.map((channel) => {
              const isActive = channel.id === activeChannelId;
              return (
                <button
                  key={channel.id}
                  type="button"
                  onClick={() => onSelectChannel(channel.id)}
                  className={`flex w-full items-center gap-2 rounded-md px-2 py-2 text-left text-xs font-medium transition ${
                    isActive
                      ? 'bg-[#E5E9EC] font-semibold text-brand-navy'
                      : 'text-brand-navy hover:bg-slate-50'
                  }`}
                >
                  <Megaphone className="h-3.5 w-3.5 shrink-0 text-brand-navy" />
                  <span className="truncate">{channel.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* DEPARTMENTS */}
        <div className="border-t border-slate-100 px-3 py-2">
          <p className="px-1.5 pb-1.5 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
            Departments
          </p>
          <div className="divide-y divide-slate-100">
            {departmentChannels.map((channel) => {
              const isActive = channel.id === activeChannelId;
              return (
                <button
                  key={channel.id}
                  type="button"
                  onClick={() => onSelectChannel(channel.id)}
                  className={`flex w-full items-center gap-2 rounded-md px-2 py-2 text-left text-xs font-medium transition ${
                    isActive
                      ? 'bg-[#E5E9EC] font-semibold text-brand-navy'
                      : 'text-brand-navy hover:bg-slate-50'
                  }`}
                >
                  <Hash className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                  <span className="truncate">{channel.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* DIRECT */}
        <div className="border-t border-slate-100 px-3 pt-2.5">
          <div className="flex items-center justify-between px-1.5 pb-1.5">
            <span className="text-[11px] font-semibold text-brand-navy">
              Direct
            </span>
            <button
              type="button"
              onClick={onNewDirectMessage}
              className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-brand-navy transition hover:text-brand-blue"
            >
              <Plus className="h-3 w-3 stroke-[2.5]" />
              New
            </button>
          </div>

          {directChannels.length > 0 && (
            <div className="divide-y divide-slate-100">
              {directChannels.map((channel) => {
                const isActive = channel.id === activeChannelId;
                return (
                  <button
                    key={channel.id}
                    type="button"
                    onClick={() => onSelectChannel(channel.id)}
                    className={`flex w-full items-center gap-2 rounded-md px-2 py-2 text-left text-xs font-medium transition ${
                      isActive
                        ? 'bg-[#E5E9EC] font-semibold text-brand-navy'
                        : 'text-brand-navy hover:bg-slate-50'
                    }`}
                  >
                    <MessageSquare className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                    <span className="truncate">{channel.name}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}