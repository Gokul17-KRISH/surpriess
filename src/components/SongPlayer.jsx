import React, { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play } from 'lucide-react';
import { sound } from '../utils/sound';

let ytApiLoadingPromise = null;

function loadYouTubeIframeAPI() {
  if (typeof window === 'undefined') return Promise.reject();
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (ytApiLoadingPromise) return ytApiLoadingPromise;

  ytApiLoadingPromise = new Promise((resolve) => {
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevCallback?.();
      resolve(window.YT);
    };
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(tag);
  });

  return ytApiLoadingPromise;
}

export function SongPlayer({
  youtubeId,
  songTitle,
  songArtist,
  playing,
  muted,
  onTogglePlay,
  onFallbackToSynth,
}) {
  const playerContainerRef = useRef(null);
  const ytPlayerRef = useRef(null);
  const isActuallyPlayingRef = useRef(false);
  const playingRef = useRef(playing);
  const mutedRef = useRef(muted);
  playingRef.current = playing;
  mutedRef.current = muted;

  const [ytReady, setYtReady] = useState(false);
  const [ytFailed, setYtFailed] = useState(false);

  useEffect(() => {
    if (!youtubeId) return;
    let cancelled = false;

    loadYouTubeIframeAPI()
      .then((YT) => {
        if (cancelled || !playerContainerRef.current) return;
        ytPlayerRef.current = new YT.Player(playerContainerRef.current, {
          videoId: youtubeId,
          width: '200',
          height: '120',
          playerVars: {
            autoplay: 1,
            controls: 0,
            loop: 1,
            playlist: youtubeId,
            playsinline: 1,
            rel: 0,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (cancelled) return;
              setYtReady(true);
              if (mutedRef.current) {
                event.target.mute();
              } else {
                event.target.unMute();
                event.target.setVolume(75);
              }
              if (playingRef.current && !mutedRef.current) {
                event.target.playVideo();
              }
            },
            onStateChange: (event) => {
              if (cancelled) return;
              // 1 = PLAYING
              isActuallyPlayingRef.current = event.data === 1;
            },
            onError: () => {
              if (cancelled) return;
              setYtFailed(true);
              onFallbackToSynth?.();
            },
          },
        });
      })
      .catch(() => {
        if (!cancelled) {
          setYtFailed(true);
          onFallbackToSynth?.();
        }
      });

    return () => {
      cancelled = true;
      try {
        ytPlayerRef.current?.destroy?.();
      } catch {
        // Ignore cleanup errors
      }
      ytPlayerRef.current = null;
    };
  }, [youtubeId]);

  // Unlock autoplay synchronously on the very first user touch/click anywhere on the page
  useEffect(() => {
    const tryUnlockPlayback = () => {
      if (!playingRef.current || mutedRef.current) return;
      const p = ytPlayerRef.current;
      if (ytReady && p && !ytFailed) {
        if (!isActuallyPlayingRef.current) {
          try {
            p.unMute();
            p.setVolume(75);
            p.playVideo();
          } catch {
            // Ignore
          }
        }
      } else if (ytFailed) {
        sound.startMusic();
      }
    };

    window.addEventListener('pointerdown', tryUnlockPlayback, { capture: true, passive: true });
    window.addEventListener('touchstart', tryUnlockPlayback, { capture: true, passive: true });
    window.addEventListener('keydown', tryUnlockPlayback, { capture: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', tryUnlockPlayback, { capture: true });
      window.removeEventListener('touchstart', tryUnlockPlayback, { capture: true });
      window.removeEventListener('keydown', tryUnlockPlayback, { capture: true });
    };
  }, [ytReady, ytFailed]);

  // Sync play/pause & mute with YouTube player (or synth fallback)
  useEffect(() => {
    const p = ytPlayerRef.current;
    if (ytReady && p && !ytFailed) {
      try {
        if (muted) {
          p.mute();
        } else {
          p.unMute();
          p.setVolume(75);
        }
        if (playing && !muted) {
          sound.stopMusic();
          p.playVideo();
        } else {
          p.pauseVideo();
        }
      } catch {
        // Ignore YT API timing errors
      }
    } else if (ytFailed) {
      if (playing && !muted) {
        sound.startMusic();
      } else {
        sound.stopMusic();
      }
    }
  }, [playing, muted, ytReady, ytFailed]);

  return (
    <>
      {/* Hidden YouTube player (kept minimally rendered so browsers allow audio playback) */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          bottom: 4,
          left: 4,
          width: 200,
          height: 120,
          opacity: 0.001,
          pointerEvents: 'none',
          zIndex: -1,
          overflow: 'hidden',
        }}
      >
        <div ref={playerContainerRef} />
      </div>

      {/* Subtle Now Playing Pill */}
      <button
        type="button"
        onClick={onTogglePlay}
        title={playing ? 'Pause Marakkavillayae (Jersey)' : 'Play Marakkavillayae (Jersey)'}
        style={{
          position: 'fixed',
          bottom: 22,
          left: 20,
          zIndex: 42,
          height: 38,
          padding: '0 14px 0 10px',
          borderRadius: 999,
          border: '1px solid rgba(125, 41, 72, 0.12)',
          background: playing ? 'rgba(255, 240, 245, 0.92)' : 'rgba(255, 255, 255, 0.72)',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 4px 16px rgba(92, 45, 62, 0.1)',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          cursor: 'pointer',
          color: '#5c2d3e',
          maxWidth: 'calc(100vw - 110px)',
          transition: 'transform 0.18s ease, background 0.2s ease',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.03)')}
        onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
      >
        <span
          style={{
            width: 24,
            height: 24,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #e05283 0%, #9e2a4e 100%)',
            color: '#fff',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {playing ? <Pause size={12} fill="#fff" /> : <Play size={12} fill="#fff" style={{ marginLeft: 1 }} />}
        </span>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            lineHeight: 1.15,
            overflow: 'hidden',
          }}
        >
          <span
            style={{
              fontSize: 11.5,
              fontWeight: 700,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              maxWidth: 165,
            }}
          >
            {songTitle}
          </span>
          <span
            style={{
              fontSize: 9.5,
              color: '#8e5a6d',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              maxWidth: 165,
            }}
          >
            {songArtist}
          </span>
        </div>

        <Music
          size={13}
          style={{
            color: '#c94b75',
            opacity: playing ? 1 : 0.45,
            flexShrink: 0,
          }}
        />
      </button>
    </>
  );
}
