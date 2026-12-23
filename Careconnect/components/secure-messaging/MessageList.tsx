'use client';

import { AlarmClock } from 'lucide-react';
import { ChatMessage } from '@/types/messaging';

interface MessageListProps {
  messages: ChatMessage[];
  onAcknowledge: (messageId: string) => void;
}

export function MessageList({ messages, onAcknowledge }: MessageListProps) {
  if (messages.length === 0) {
    return (
      <div className="flex flex-1 items-center justify-center p-6 text-xs text-slate-400">
        No messages in this channel yet. Start a conversation below.
      </div>
    );
  }

  return (
    <div className="card-scroll flex-1 space-y-3.5 overflow-y-auto px-4 py-4 sm:px-5">
      {messages.map((msg) => {
        // System Escalation Notice (dashed centered card)
        if (msg.isSystem) {
          return (
            <div key={msg.id} className="flex justify-center py-2">
              <div className="flex max-w-md items-start gap-2.5 rounded-lg border border-dashed border-slate-300 bg-slate-50/70 px-4 py-2.5 text-[11px] text-slate-500">
                <AlarmClock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" />
                <div>
                  <p className="leading-snug">{msg.content}</p>
                  <p className="mt-0.5 text-[10px] text-slate-400 tabular-nums">
                    {msg.timestamp}
                  </p>
                </div>
              </div>
            </div>
          );
        }

        const isStat = msg.priority === 'Stat';
        const isUrgent = msg.priority === 'Urgent';

        // Outgoing Message (Right-aligned)
        if (msg.isOwn) {
          return (
            <div key={msg.id} className="flex justify-end">
              <div
                className={`max-w-[85%] rounded-xl px-4 py-2.5 text-right text-white shadow-2xs sm:max-w-[70%] ${
                  isStat
                    ? 'border-2 border-alert bg-[#5B7A94]'
                    : isUrgent
                    ? 'border-2 border-amber-500 bg-[#5B7A94]'
                    : 'bg-[#5B7A94]'
                }`}
              >
                <div className="mb-1 flex flex-wrap items-center justify-end gap-2 text-[10px]">
                  <span className="font-bold text-white">{msg.senderName}</span>
                  {msg.senderExt && (
                    <span className="text-slate-200 tabular-nums">
                      {msg.senderExt}
                    </span>
                  )}
                  <span className="text-slate-200 tabular-nums">
                    {msg.timestamp}
                  </span>
                  {isStat && (
                    <span className="rounded bg-[#FEE2E2] px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-[#991B1B] uppercase">
                      Stat
                    </span>
                  )}
                  {isUrgent && (
                    <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-amber-800 uppercase">
                      Urgent
                    </span>
                  )}
                </div>

                <p className="text-xs leading-relaxed text-white">
                  {msg.content}
                </p>

                {msg.acknowledgedBy && (
                  <p className="mt-1.5 text-[10px] text-slate-200/90">
                    Acknowledged by {msg.acknowledgedBy}
                  </p>
                )}
              </div>
            </div>
          );
        }

        // Incoming Message (Left-aligned)
        return (
          <div key={msg.id} className="flex justify-start">
            <div
              className={`max-w-[85%] rounded-xl bg-white px-4 py-2.5 text-left shadow-2xs sm:max-w-[65%] ${
                isStat
                  ? 'border border-alert'
                  : isUrgent
                  ? 'border border-amber-500'
                  : 'border border-slate-200/90'
              }`}
            >
              <div className="mb-1 flex flex-wrap items-center gap-2 text-[10px]">
                <span className="font-bold text-brand-navy">
                  {msg.senderName}
                </span>
                {msg.senderExt && (
                  <span className="text-slate-400 tabular-nums">
                    {msg.senderExt}
                  </span>
                )}
                <span className="text-slate-400 tabular-nums">
                  {msg.timestamp}
                </span>
                {isStat && (
                  <span className="rounded bg-[#FEE2E2] px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-[#991B1B] uppercase">
                    Stat
                  </span>
                )}
                {isUrgent && (
                  <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-amber-800 uppercase">
                    Urgent
                  </span>
                )}
              </div>

              <p className="text-xs leading-relaxed text-brand-navy">
                {msg.content}
              </p>

              {/* Acknowledge bar for STAT alerts */}
              {isStat && (
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {msg.acknowledgedBy ? (
                    <span className="text-[10px] font-medium text-emerald-700">
                      Acknowledged by {msg.acknowledgedBy}
                    </span>
                  ) : (
                    <>
                      <span className="text-[10px] text-slate-500">
                        Not yet acknowledge
                      </span>
                      <button
                        type="button"
                        onClick={() => onAcknowledge(msg.id)}
                        className="rounded bg-brand-mint px-2.5 py-0.5 text-[10px] font-bold text-brand-navy transition hover:bg-brand-mint-hover"
                      >
                        Acknowledge
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}