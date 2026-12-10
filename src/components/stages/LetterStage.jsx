import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, RotateCw } from 'lucide-react';
import { sound } from '../../utils/sound';

export function LetterStage({
  envelopeTitle,
  envelopeSubtitle,
  letterHeader,
  letterSubheader,
  letterBody,
}) {
  const [unsealed, setUnsealed] = useState(false);
  const [typedCount, setTypedCount] = useState(0);
  const [typingDone, setTypingDone] = useState(false);
  const scrollRef = useRef(null);

  const handleUnseal = () => {
    if (unsealed) return;
    sound.unlock();
    setUnsealed(true);
    setTypedCount(0);
    setTypingDone(false);
  };

  useEffect(() => {
    if (!unsealed || typingDone) return;

    const timer = setInterval(() => {
      setTypedCount((prev) => {
        const next = prev + 1;
        if (next >= letterBody.length) {
          clearInterval(timer);
          setTypingDone(true);
          return letterBody.length;
        }
        return next;
      });
    }, 28);

    return () => clearInterval(timer);
  }, [unsealed, typingDone, letterBody]);

  // Keep scrollable letter smoothly scrolled down as text types
  useEffect(() => {
    if (scrollRef.current && !typingDone) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [typedCount, typingDone]);

  const handleSkipOrReplay = (e) => {
    e.stopPropagation();
    if (!typingDone) {
      setTypedCount(letterBody.length);
      setTypingDone(true);
    } else {
      setTypedCount(0);
      setTypingDone(false);
    }
  };

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: 'radial-gradient(circle at 50% 45%, #fff8fa 0%, #fce8ef 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 18px',
        overflow: 'hidden',
      }}
    >
      {!unsealed ? (
        <div
          className="animate-fade-up"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 600,
              fontSize: 'clamp(1.7rem, 4.2vw, 2.45rem)',
              color: '#7d2948',
              marginBottom: 8,
            }}
          >
            {envelopeTitle}
          </h2>
          <p
            style={{
              fontSize: 13,
              color: '#9c6c7d',
              marginBottom: 34,
            }}
          >
            {envelopeSubtitle}
          </p>

          {/* Interactive Pastel Pink Envelope */}
          <button
            type="button"
            onClick={handleUnseal}
            aria-label="Tap envelope to unseal"
            style={{
              position: 'relative',
              width: 'min(310px, 80vw)',
              height: 'min(198px, 51vw)',
              borderRadius: 12,
              border: '1px solid rgba(255, 255, 255, 0.85)',
              background: 'linear-gradient(155deg, #ffe2ee 0%, #fbd0e2 100%)',
              boxShadow: '0 18px 40px rgba(155, 75, 104, 0.18)',
              cursor: 'pointer',
              padding: 0,
              overflow: 'hidden',
              transition: 'transform 0.25s ease, box-shadow 0.25s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px) scale(1.02)';
              e.currentTarget.style.boxShadow = '0 24px 48px rgba(155, 75, 104, 0.24)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 18px 40px rgba(155, 75, 104, 0.18)';
            }}
          >
            {/* Envelope flap SVG lines */}
            <svg
              viewBox="0 0 310 198"
              preserveAspectRatio="none"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
            >
              <polygon points="0,198 155,95 310,198" fill="rgba(255,255,255,0.22)" />
              <polygon points="0,0 155,112 310,0" fill="rgba(255, 240, 246, 0.65)" />
              <polyline
                points="0,0 155,112 310,0"
                fill="none"
                stroke="rgba(225, 145, 175, 0.55)"
                strokeWidth="1.5"
              />
              <polyline
                points="0,198 118,118"
                fill="none"
                stroke="rgba(225, 145, 175, 0.35)"
                strokeWidth="1.3"
              />
              <polyline
                points="310,198 192,118"
                fill="none"
                stroke="rgba(225, 145, 175, 0.35)"
                strokeWidth="1.3"
              />
            </svg>

            {/* Glossy Pink Wax Seal */}
            <div
              className="animate-pulse-soft"
              style={{
                position: 'absolute',
                left: '50%',
                top: '54%',
                transform: 'translate(-50%, -50%)',
                width: 52,
                height: 52,
                borderRadius: '50%',
                background: 'radial-gradient(circle at 35% 30%, #ff75a0 0%, #d81e63 72%, #a60e49 100%)',
                boxShadow: '0 6px 18px rgba(216, 30, 99, 0.42), inset 0 2px 4px rgba(255,255,255,0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
              }}
            >
              <Sparkles size={20} strokeWidth={2.2} />
            </div>
          </button>

          {/* Subtle ornamental divider underneath */}
          <div
            style={{
              marginTop: 28,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              opacity: 0.45,
            }}
          >
            <div style={{ width: 64, height: 1, background: '#9c6c7d' }} />
            <span style={{ fontSize: 10, color: '#9c6c7d' }}>✦</span>
            <div style={{ width: 64, height: 1, background: '#9c6c7d' }} />
          </div>
        </div>
      ) : (
        /* Unsealed Letter Card */
        <div
          className="animate-pop-in"
          style={{
            width: 'min(540px, 92vw)',
            maxHeight: '76vh',
            background: '#ffffff',
            borderRadius: 18,
            boxShadow: '0 22px 60px rgba(125, 41, 72, 0.14)',
            border: '1px solid rgba(255, 224, 234, 0.85)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: '24px 28px 16px',
              textAlign: 'center',
              borderBottom: '1px solid rgba(125, 41, 72, 0.08)',
              flexShrink: 0,
            }}
          >
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontWeight: 700,
                fontSize: '1.75rem',
                color: '#7d2948',
                marginBottom: 2,
              }}
            >
              {letterHeader}
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-script)',
                fontSize: '1rem',
                color: '#9e6b7c',
              }}
            >
              {letterSubheader}
            </p>
          </div>

          {/* Scrollable Typed Message */}
          <div
            ref={scrollRef}
            className="letter-scroll"
            onClick={() => {
              if (!typingDone) {
                setTypedCount(letterBody.length);
                setTypingDone(true);
              }
            }}
            style={{
              padding: '22px 28px 26px',
              overflowY: 'auto',
              fontFamily: 'var(--font-hand)',
              fontSize: '1.18rem',
              lineHeight: 1.72,
              color: '#462230',
              whiteSpace: 'pre-wrap',
              cursor: typingDone ? 'default' : 'pointer',
            }}
          >
            {letterBody.slice(0, typedCount)}
            {!typingDone && (
              <span
                className="animate-blink"
                style={{
                  display: 'inline-block',
                  width: 2,
                  height: '1.1em',
                  background: '#d81e63',
                  verticalAlign: 'text-bottom',
                  marginLeft: 2,
                }}
              />
            )}
          </div>

          {/* Subtle footer action */}
          <div
            style={{
              padding: '10px 24px 14px',
              display: 'flex',
              justifyContent: 'flex-end',
              borderTop: '1px solid rgba(125, 41, 72, 0.05)',
              flexShrink: 0,
            }}
          >
            <button
              type="button"
              onClick={handleSkipOrReplay}
              style={{
                background: 'none',
                border: 'none',
                color: '#9c6c7d',
                fontSize: 12,
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                cursor: 'pointer',
              }}
            >
              <RotateCw size={12} />
              <span>{typingDone ? 'Replay typing' : 'Show full letter'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
