'use client';

import { useState } from 'react';
import { Megaphone, Hash, MessageSquare } from 'lucide-react';
import { ChannelSidebar } from '@/components/secure-messaging/ChannelSidebar';
import { MessageList } from '@/components/secure-messaging/MessageList';
import { MessageComposer } from '@/components/secure-messaging/MessageComposer';
import { INITIAL_MESSAGES, MESSAGING_CHANNELS } from '@/data/mockMessaging';
import {
  ChatMessage,
  MessagePriority,
  MessagingChannel,
} from '@/types/messaging';

export default function MessagingPage() {
  const [channels, setChannels] =
    useState<MessagingChannel[]>(MESSAGING_CHANNELS);
  const [activeChannelId, setActiveChannelId] = useState<string>('all-staff');
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);

  const activeChannel =
    channels.find((c) => c.id === activeChannelId) ?? channels[0];

  const channelMessages = messages.filter(
    (m) => m.channelId === activeChannel.id
  );

  const handleSendMessage = (content: string, priority: MessagePriority) => {
    const now = new Date();
    const timestamp =
      now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) +
      ', ' +
      now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });

    const newMsg: ChatMessage = {
      id: `msg-${crypto.randomUUID()}`,
      channelId: activeChannel.id,
      senderName: 'You',
      senderExt: '1000',
      timestamp,
      content,
      priority,
      isOwn: true,
    };

    setMessages((prev) => [...prev, newMsg]);
  };

  const handleAcknowledge = (messageId: string) => {
    setMessages((prev) =>
      prev.map((m) =>
        m.id === messageId
          ? { ...m, acknowledgedBy: 'System Administrator' }
          : m
      )
    );
  };

  const handleNewDirectMessage = () => {
    const newId = `dm-${crypto.randomUUID()}`;
    const newDm: MessagingChannel = {
      id: newId,
      name: 'Dr. Hannah Gonzales',
      type: 'direct',
    };
    setChannels((prev) => [...prev, newDm]);
    setActiveChannelId(newId);
  };

  const ChannelIcon =
    activeChannel.type === 'broadcast'
      ? Megaphone
      : activeChannel.type === 'department'
      ? Hash
      : MessageSquare;

  return (
    <div className="flex h-[calc(100dvh-5.5rem)] flex-col gap-3 pt-3 md:flex-row">
      {/* Left Channel Sidebar */}
      <ChannelSidebar
        channels={channels}
        activeChannelId={activeChannelId}
        onSelectChannel={setActiveChannelId}
        onNewDirectMessage={handleNewDirectMessage}
      />

      {/* Right Chat Panel */}
      <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-2xs">
        {/* Channel Header */}
        <header className="flex shrink-0 items-center gap-2 border-b border-slate-100 px-4 py-3 sm:px-5">
          <ChannelIcon className="h-4 w-4 text-brand-navy" />
          <h2 className="text-sm font-bold text-brand-navy">
            {activeChannel.name}
          </h2>
        </header>

        {/* Messages */}
        <MessageList
          messages={channelMessages}
          onAcknowledge={handleAcknowledge}
        />

        {/* Keyed so a draft and its priority never carry over to another channel */}
        <MessageComposer
          key={activeChannel.id}
          activeChannel={activeChannel}
          onSendMessage={handleSendMessage}
        />
      </section>
    </div>
  );
}