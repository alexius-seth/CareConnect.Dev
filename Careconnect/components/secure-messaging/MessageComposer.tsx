'use client';

import { useState, KeyboardEvent } from 'react';
import { Send, ChevronDown } from 'lucide-react';
import { MessagePriority, MessagingChannel } from '@/types/messaging';

interface MessageComposerProps {
  activeChannel: MessagingChannel;
  onSendMessage: (content: string, priority: MessagePriority) => void;
}

const PRIORITY_OPTIONS: MessagePriority[] = ['Normal', 'Urgent', 'Stat'];

export function MessageComposer({
  activeChannel,
  onSendMessage,
}: MessageComposerProps) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<MessagePriority>('Normal');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onSendMessage(trimmed, priority);
    setText('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const placeholderPrefix =
    activeChannel.type === 'broadcast'
      ? `Message 📢 ${activeChannel.name}`
      : activeChannel.type === 'department'
      ? `Message # ${activeChannel.name}`
      : `Message ${activeChannel.name}`;

  return (
    <div className="flex items-center gap-2 border-t border-slate-100 bg-white px-3 py-3 sm:px-4">
      {/* Input Pill */}
      <div className="flex flex-1 items-center gap-2 rounded-full border border-slate-200 bg-slate-50/50 py-1.5 pl-4 pr-1.5 focus-within:border-brand-blue focus-within:bg-white">
        <textarea
          rows={1}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`${placeholderPrefix} ... (Enter to send, Shift + Enter for new line)`}
          className="max-h-24 flex-1 resize-none bg-transparent text-xs text-brand-navy placeholder:text-slate-400 focus:outline-none"
        />

        <button
          type="button"
          onClick={handleSend}
          disabled={!text.trim()}
          aria-label="Send message"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-mint text-brand-navy transition hover:bg-brand-mint-hover disabled:opacity-50"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Priority Dropdown */}
      <div className="relative shrink-0">
        <button
          type="button"
          onClick={() => setDropdownOpen((prev) => !prev)}
          className="flex min-w-[88px] items-center justify-between gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-brand-navy shadow-2xs transition hover:bg-slate-50"
        >
          <span>{priority}</span>
          <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
        </button>

        {dropdownOpen && (
          <div className="absolute bottom-full right-0 z-30 mb-1 w-28 overflow-hidden rounded-lg border border-slate-200 bg-white py-1 shadow-lg">
            {PRIORITY_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => {
                  setPriority(option);
                  setDropdownOpen(false);
                }}
                className={`flex w-full items-center px-3 py-1.5 text-left text-xs font-medium transition hover:bg-slate-100 ${
                  option === priority
                    ? 'bg-slate-50 font-bold text-brand-navy'
                    : 'text-slate-700'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}