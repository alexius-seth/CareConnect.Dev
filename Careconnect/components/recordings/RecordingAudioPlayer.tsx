// components/recordings/RecordingAudioPlayer.tsx
'use client';

import { useEffect, useState } from 'react';
import { MoreVertical, Pause, Play, Volume2, VolumeX } from 'lucide-react';

interface RecordingAudioPlayerProps {
  durationSeconds: number;
  lengthLabel: string;
  onDownload?: () => void;
}

function formatClock(sec: number) {
  const clamped = Math.max(0, Math.floor(sec));
  const mins = Math.floor(clamped / 60);
  const rem = clamped % 60;
  return `${mins}:${rem.toString().padStart(2, '0')}`;
}

export function RecordingAudioPlayer({
  durationSeconds,
  lengthLabel,
  onDownload,
}: RecordingAudioPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setElapsed((prev) => {
        if (prev + 1 >= durationSeconds) {
          setPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [playing, durationSeconds]);

  const progressPct =
    durationSeconds > 0 ? Math.min(100, (elapsed / durationSeconds) * 100) : 0;

  return (
    <div className="relative inline-flex h-8 w-64 items-center gap-2 rounded-full bg-[#5D7A96] px-3 text-white shadow-2xs">
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? 'Pause recording' : 'Play recording'}
        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition hover:bg-white/15"
      >
        {playing ? (
          <Pause className="h-3.5 w-3.5 fill-current" />
        ) : (
          <Play className="h-3.5 w-3.5 fill-current" />
        )}
      </button>

      <span className="shrink-0 text-[10px] font-medium tabular-nums">
        {formatClock(elapsed)} / {lengthLabel}
      </span>

      <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/30">
        <div
          className="h-full rounded-full bg-white transition-all"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <button
        type="button"
        onClick={() => setMuted((m) => !m)}
        aria-label={muted ? 'Unmute recording' : 'Mute recording'}
        className="shrink-0 rounded-full p-0.5 transition hover:bg-white/15"
      >
        {muted ? (
          <VolumeX className="h-3.5 w-3.5" />
        ) : (
          <Volume2 className="h-3.5 w-3.5" />
        )}
      </button>

      <button
        type="button"
        onClick={() => setMenuOpen((o) => !o)}
        aria-label="Recording options"
        className="shrink-0 rounded-full p-0.5 transition hover:bg-white/15"
      >
        <MoreVertical className="h-3.5 w-3.5" />
      </button>

      {menuOpen && (
        <div className="absolute top-9 right-1 z-20 w-32 rounded-lg border border-slate-200 bg-white py-1 text-left text-xs text-[#1E3A5F] shadow-lg">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onDownload?.();
            }}
            className="block w-full px-3 py-1.5 text-left hover:bg-slate-100"
          >
            Download audio
          </button>
        </div>
      )}
    </div>
  );
}