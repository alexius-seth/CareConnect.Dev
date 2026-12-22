// app/dashboard/overhead-paging/page.tsx
'use client';

import { useState } from 'react';
import { INITIAL_RECENT_PAGES } from '@/data/mockOverheadPaging';
import {
  PagingPriority,
  PagingZone,
  RecentPageItem,
} from '@/types/overheadPaging';
import { NewAnnouncementCard } from '@/components/overhead-paging/NewAnnouncementCard';
import { RecentPagesCard } from '@/components/overhead-paging/RecentPagesCard';
import { NoticeBanner } from '@/components/ui/NoticeBanner';
import { useNotice } from '@/hooks/useNotice';

function getZoneCode(zone: PagingZone): string {
  switch (zone) {
    case 'Entire Hospital':
      return 'ALL';
    case 'Emergency Room':
      return 'ER';
    case 'Medical Ward':
      return 'MW';
    case 'Intensive Care Unit':
      return 'ICU';
    case 'Surgical Ward':
      return 'SW';
    case 'Pediatrics Ward':
      return 'PED';
  }
}

export default function OverheadPagingPage() {
  const [zone, setZone] = useState<PagingZone>('Entire Hospital');
  const [priority, setPriority] = useState<PagingPriority>('Normal');
  const [message, setMessage] = useState('');
  const [playAllZones, setPlayAllZones] = useState(true);
  const [recentPages, setRecentPages] =
    useState<RecentPageItem[]>(INITIAL_RECENT_PAGES);
  const { notice, showNotice } = useNotice();

  const handlePreviewVoice = () => {
    const textToSpeak = message.trim() || 'Sample hospital paging announcement.';
    showNotice(`Previewing voice (${priority}): "${textToSpeak}"`);
  };

  const handleSendAnnouncement = () => {
    const trimmed = message.trim();
    if (!trimmed) {
      showNotice('Enter or select an announcement message first.');
      return;
    }

    const newItem: RecentPageItem = {
      id: `pg-${Date.now()}`,
      zoneBadge: getZoneCode(zone),
      zoneBadgeVariant: priority === 'Normal' ? 'neutral' : 'alert',
      message: trimmed,
      meta: 'System Administrator · Just now',
    };

    setRecentPages((prev) => [newItem, ...prev]);
    setMessage('');
    showNotice(`Announcement queued for ${zone} (${priority}).`);
  };

  const handlePlayPage = (item: RecentPageItem) => {
    showNotice(`Playing [${item.zoneBadge}]: "${item.message}"`);
  };

  return (
    <div className="space-y-4">
      <NoticeBanner notice={notice} />

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <NewAnnouncementCard
            zone={zone}
            onZoneChange={setZone}
            priority={priority}
            onPriorityChange={setPriority}
            message={message}
            onMessageChange={setMessage}
            playAllZones={playAllZones}
            onPlayAllZonesChange={setPlayAllZones}
            onPreviewVoice={handlePreviewVoice}
            onSendAnnouncement={handleSendAnnouncement}
          />
        </div>

        <div className="lg:col-span-6">
          <RecentPagesCard pages={recentPages} onPlayPage={handlePlayPage} />
        </div>
      </div>
    </div>
  );
}