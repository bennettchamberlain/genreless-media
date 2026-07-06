'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Player from '@vimeo/player';

const VIMEO_SRC =
  'https://player.vimeo.com/video/1092616169?background=1&autoplay=1&loop=1&byline=0&title=0&muted=1&controls=0&playsinline=1';

function VolumeIcon({ muted }: { muted: boolean }) {
  if (muted) {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
        <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
      </svg>
    );
  }

  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
    </svg>
  );
}

export default function HeroVideo({ className = '' }: { className?: string }) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerRef = useRef<Player | null>(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    if (!iframeRef.current) return;

    const player = new Player(iframeRef.current);
    playerRef.current = player;

    return () => {
      playerRef.current = null;
      player.destroy().catch(() => {});
    };
  }, []);

  const toggleMute = useCallback(async () => {
    const player = playerRef.current;
    if (!player) return;

    try {
      const muted = await player.getMuted();
      await player.setMuted(!muted);
      setIsMuted(!muted);
    } catch {
      // Player may not be ready yet; ignore.
    }
  }, []);

  return (
    <div className={`relative bg-black ${className}`}>
      <iframe
        ref={iframeRef}
        src={VIMEO_SRC}
        className="block w-full h-auto aspect-video"
        allow="autoplay; fullscreen"
        allowFullScreen
        style={{ border: 'none' }}
      />
      <button
        type="button"
        onClick={toggleMute}
        className="absolute bottom-4 right-4 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 transition-all duration-200 hover:bg-black/70"
        aria-label={isMuted ? 'Unmute video' : 'Mute video'}
      >
        <VolumeIcon muted={isMuted} />
      </button>
    </div>
  );
}
