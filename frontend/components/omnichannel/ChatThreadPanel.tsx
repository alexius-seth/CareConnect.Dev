// components/omnichannel/ChatThreadPanel.tsx
'use client';

import { useState } from 'react';
import {
  CheckCheck,
  Mic,
  MoreVertical,
  Paperclip,
  Phone,
  Send,
  UserCircle2,
  Video,
} from 'lucide-react';
import { InboxThread } from '@/types/omnichannel';

interface ChatThreadPanelProps {
  thread: InboxThread | null;
  onSendMessage: (threadId: string, text: string) => void;
}

export function ChatThreadPanel({
  thread,
  onSendMessage,
}: ChatThreadPanelProps) {
  const [draft, setDraft] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!thread || !draft.trim()) return;
    onSendMessage(thread.id, draft.trim());
    setDraft('');
  };

  if (!thread) {
    return (
      <section className="flex h-[38rem] items-center justify-center rounded-xl border border-slate-200/80 bg-white text-xs font-medium text-slate-400 shadow-2xs">
        Select a conversation to view messages.
      </section>
    );
  }

  return (
    <section className="flex h-[38rem] flex-col rounded-xl border border-slate-200/80 bg-white shadow-2xs">
      {/* Chat Header */}
      <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <UserCircle2 className="h-8 w-8 stroke-[1.3] text-brand-navy" />
          <p className="text-xs font-bold text-brand-navy">
            {thread.contactName}
          </p>
        </div>

        <div className="flex items-center gap-3 text-brand-navy">
          <button
            type="button"
            aria-label="Start video call"
            className="rounded-md p-1 transition hover:bg-slate-100"
          >
            <Video className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Start voice call"
            className="rounded-md p-1 transition hover:bg-slate-100"
          >
            <Phone className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Conversation options"
            className="rounded-md p-1 transition hover:bg-slate-100"
          >
            <MoreVertical className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="card-scroll flex-1 space-y-2.5 overflow-y-auto px-4 py-4">
        {thread.messages.map((msg) => {
          const isAgent = msg.sender === 'agent';
          return (
            <div
              key={msg.id}
              className={`flex ${isAgent ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[75%] rounded-lg px-3 py-2 text-[11px] leading-relaxed whitespace-pre-line ${
                  isAgent
                    ? 'bg-brand-blue text-white'
                    : 'border border-slate-200/80 bg-white text-brand-navy'
                }`}
              >
                <span>{msg.text}</span>
                <span
                  className={`ml-2 inline-flex items-center gap-0.5 text-[9px] ${
                    isAgent ? 'text-white/80' : 'text-slate-400'
                  }`}
                >
                  {msg.time}
                  <CheckCheck className="h-2.5 w-2.5" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Message Composer */}
      <form
        onSubmit={handleSubmit}
        className="shrink-0 px-4 pt-2 pb-3"
      >
        <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50/70 px-3 py-1.5">
          <button
            type="button"
            aria-label="Attach file"
            className="text-slate-500 transition hover:text-brand-navy"
          >
            <Paperclip className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-label="Record voice note"
            className="text-slate-500 transition hover:text-brand-navy"
          >
            <Mic className="h-3.5 w-3.5" />
          </button>
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Type a message"
            className="min-w-0 flex-1 bg-transparent text-xs text-brand-navy placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="text-slate-600 transition hover:text-brand-blue"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </div>
      </form>
    </section>
  );
}