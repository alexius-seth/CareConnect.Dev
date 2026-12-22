// app/dashboard/omnichannel-inbox/page.tsx
'use client';

import { useMemo, useState } from 'react';
import { ChevronDown, Plus } from 'lucide-react';
import { INITIAL_INBOX_THREADS } from '@/data/mockOmnichannel';
import { InboxChannel, InboxStatus, InboxThread } from '@/types/omnichannel';
import { ConversationListPanel } from '@/components/omnichannel/ConversationListPanel';
import { ChatThreadPanel } from '@/components/omnichannel/ChatThreadPanel';

export default function OmnichannelInboxPage() {
  const [threads, setThreads] = useState<InboxThread[]>(INITIAL_INBOX_THREADS);
  const [statusFilter, setStatusFilter] = useState<InboxStatus>('Open');
  const [activeChannel, setActiveChannel] = useState<InboxChannel>('Message');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>('th-1');

  const filteredThreads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return threads.filter((t) => {
      const matchesStatus = t.status === statusFilter;
      const matchesChannel = t.channel === activeChannel;
      const matchesQuery =
        !q ||
        t.contactName.toLowerCase().includes(q) ||
        t.lastMessage.toLowerCase().includes(q);
      return matchesStatus && matchesChannel && matchesQuery;
    });
  }, [threads, statusFilter, activeChannel, searchQuery]);

  const activeThread =
    threads.find(
      (t) =>
        t.id === selectedThreadId &&
        t.status === statusFilter &&
        t.channel === activeChannel
    ) ??
    filteredThreads[0] ??
    null;

  const handleSendMessage = (threadId: string, text: string) => {
    const now = new Date().toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
    });

    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              lastMessage: text,
              lastTimestamp: 'Just now',
              messages: [
                ...t.messages,
                {
                  id: `msg-${Date.now()}`,
                  sender: 'agent',
                  text,
                  time: now,
                },
              ],
            }
          : t
      )
    );
  };

  const handleNewSms = () => {
    const newThread: InboxThread = {
      id: `th-${Date.now()}`,
      contactName: 'New SMS Recipient',
      channel: 'SMS',
      platform: 'sms',
      status: 'Open',
      lastMessage: 'Draft SMS started',
      lastTimestamp: 'Just now',
      messages: [],
    };
    setActiveChannel('SMS');
    setStatusFilter('Open');
    setThreads((prev) => [newThread, ...prev]);
    setSelectedThreadId(newThread.id);
  };

  return (
    <div className="space-y-3">
      {/* Top Controls */}
      <div className="flex items-center justify-end gap-2">
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as InboxStatus)}
            aria-label="Filter conversations by status"
            className="appearance-none rounded-lg border border-slate-200 bg-white py-1.5 pr-8 pl-3 text-xs font-semibold text-brand-navy shadow-2xs focus:border-brand-blue focus:outline-none"
          >
            <option value="Open">Open</option>
            <option value="Pending">Pending</option>
            <option value="Resolved">Resolved</option>
          </select>
          <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
        </div>

        <button
          type="button"
          onClick={handleNewSms}
          className="inline-flex items-center gap-1.5 rounded-lg bg-brand-mint px-3 py-1.5 text-xs font-semibold text-brand-navy transition hover:bg-brand-mint-hover"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>New SMS</span>
        </button>
      </div>

      {/* Two-Column Inbox Layout */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <div className="lg:col-span-4 xl:col-span-3">
          <ConversationListPanel
            threads={filteredThreads}
            selectedThreadId={activeThread?.id ?? null}
            onSelectThread={setSelectedThreadId}
            activeChannel={activeChannel}
            onChannelChange={setActiveChannel}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        </div>

        <div className="lg:col-span-8 xl:col-span-9">
          {/* Keyed so an unsent draft never carries over to another contact */}
          <ChatThreadPanel
            key={activeThread?.id ?? 'none'}
            thread={activeThread}
            onSendMessage={handleSendMessage}
          />
        </div>
      </div>
    </div>
  );
}