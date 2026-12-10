import React from 'react';
import { ChevronLeft, ArrowRight, Volume2, VolumeX, Music, SlidersHorizontal, RotateCcw } from 'lucide-react';

export function BackButton({ onClick }) {
  if (!onClick) return null;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Go back"
      style={{
        position: 'fixed',
        top: 20,
        left: 20,
        zIndex: 40,
        width: 38,
        height: 38,
        borderRadius: '50%',
        border: 'none',
        background: 'rgba(255, 255, 255, 0.55)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#5c2d3e',
        cursor: 'pointer',
        boxShadow: '0 2px 10px rgba(92, 45, 62, 0.08)',
        transition: 'transform 0.2s ease, background 0.2s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.08)';
        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.85)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.55)';
      }}
    >
      <ChevronLeft size={20} strokeWidth={2} />
    </button>
  );
}

export function NextButton({ onClick, label = 'Next' }) {
  if (!onClick) return null;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="animate-pop-in"
      style={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 40,
        width: 46,
        height: 46,
        borderRadius: '50%',
        border: '1px solid rgba(125, 41, 72, 0.1)',
        background: 'rgba(255, 255, 255, 0.92)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#5c2d3e',
        cursor: 'pointer',
        boxShadow: '0 6px 20px rgba(125, 41, 72, 0.14)',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.1)';
        e.currentTarget.style.boxShadow = '0 8px 26px rgba(125, 41, 72, 0.22)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.boxShadow = '0 6px 20px rgba(125, 41, 72, 0.14)';
      }}
    >
      <ArrowRight size={20} strokeWidth={2} />
    </button>
  );
}

export function TopRightControls({
  muted,
  onToggleMute,
  musicPlaying,
  onToggleMusic,
  onOpenCustomize,
  onRestart,
  showRestart,
}) {
  const pillStyle = {
    height: 34,
    padding: '0 11px',
    borderRadius: 999,
    border: '1px solid rgba(125, 41, 72, 0.1)',
    background: 'rgba(255, 255, 255, 0.62)',
    backdropFilter: 'blur(8px)',
    color: '#6d3048',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 5,
    fontSize: 12,
    fontWeight: 600,
    cursor: 'pointer',
    boxShadow: '0 2px 10px rgba(92, 45, 62, 0.07)',
    transition: 'transform 0.18s ease, background 0.18s ease',
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 18,
        right: 18,
        zIndex: 45,
        display: 'flex',
        alignItems: 'center',
        gap: 8,
      }}
    >
      {showRestart && (
        <button
          type="button"
          onClick={onRestart}
          title="Replay from start"
          style={pillStyle}
        >
          <RotateCcw size={14} />
          <span>Replay</span>
        </button>
      )}
      <button
        type="button"
        onClick={onToggleMusic}
        title={musicPlaying ? 'Pause melody' : 'Play music-box melody'}
        style={{
          ...pillStyle,
          background: musicPlaying ? 'rgba(252, 224, 234, 0.9)' : pillStyle.background,
        }}
      >
        <Music size={14} />
        <span style={{ display: 'none' }}>Music</span>
      </button>
      <button
        type="button"
        onClick={onToggleMute}
        title={muted ? 'Unmute sounds' : 'Mute sounds'}
        style={pillStyle}
      >
        {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
      </button>
      <button
        type="button"
        onClick={onOpenCustomize}
        title="Customize text, passcode & photos"
        style={pillStyle}
      >
        <SlidersHorizontal size={14} />
        <span>Customize</span>
      </button>
    </div>
  );
}
