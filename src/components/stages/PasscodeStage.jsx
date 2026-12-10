import React, { useEffect, useState } from 'react';
import { Delete, HelpCircle } from 'lucide-react';
import { CherryBlossomIcon } from '../CherryBlossomIcon';
import { sound } from '../../utils/sound';

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'back'];

export function PasscodeStage({ passcode, title, subtitle, hint, onUnlock }) {
  const [digits, setDigits] = useState('');
  const [errorState, setErrorState] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const handleDigit = (val) => {
    if (errorState) return;
    if (val === 'back') {
      sound.tap(0);
      setDigits((prev) => prev.slice(0, -1));
      return;
    }
    if (!val || digits.length >= 4) return;

    sound.tap(Number(val));
    const next = digits + val;
    setDigits(next);

    if (next.length === 4) {
      if (next === passcode) {
        setTimeout(() => {
          sound.unlock();
          onUnlock();
        }, 220);
      } else {
        setTimeout(() => {
          sound.error();
          setErrorState(true);
        }, 120);
        setTimeout(() => {
          setErrorState(false);
          setDigits('');
        }, 620);
      }
    }
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key >= '0' && e.key <= '9') {
        handleDigit(e.key);
      } else if (e.key === 'Backspace') {
        handleDigit('back');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: errorState ? '#f3a1a1' : '#fbf3e4',
        transition: 'background-color 0.25s ease',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 16px',
      }}
    >
      {/* Subtle radial glow behind card */}
      <div
        className="animate-fade-up"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          maxWidth: 340,
          width: '100%',
        }}
      >
        <div style={{ marginBottom: 14 }}>
          <CherryBlossomIcon size={58} />
        </div>

        <h2
          style={{
            fontFamily: 'var(--font-script)',
            fontSize: '2.1rem',
            fontWeight: 600,
            color: '#4e2736',
            marginBottom: 2,
            textAlign: 'center',
          }}
        >
          {title}
        </h2>
        <p
          style={{
            fontFamily: 'var(--font-script)',
            fontSize: '1.05rem',
            color: '#8c5c6e',
            marginBottom: 22,
          }}
        >
          {subtitle}
        </p>

        {/* 4 Passcode Dots */}
        <div
          className={errorState ? 'animate-shake' : ''}
          style={{
            display: 'flex',
            gap: 14,
            marginBottom: 26,
          }}
        >
          {[0, 1, 2, 3].map((idx) => {
            const filled = idx < digits.length;
            return (
              <div
                key={idx}
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  background: errorState
                    ? '#b91c1c'
                    : filled
                    ? '#dc688f'
                    : 'rgba(130, 82, 98, 0.16)',
                  transform: filled ? 'scale(1.18)' : 'scale(1)',
                  transition: 'all 0.18s cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
              />
            );
          })}
        </div>

        {/* 3x4 Keypad */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 58px)',
            gap: '14px 20px',
            justifyContent: 'center',
          }}
        >
          {KEYS.map((key, i) => {
            if (key === '') {
              return <div key={`empty-${i}`} />;
            }
            const isBack = key === 'back';
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleDigit(key)}
                aria-label={isBack ? 'Backspace' : `Digit ${key}`}
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: '50%',
                  border: '1px solid rgba(255, 255, 255, 0.8)',
                  background: errorState
                    ? 'rgba(255, 255, 255, 0.38)'
                    : 'rgba(255, 255, 255, 0.88)',
                  boxShadow: '0 4px 14px rgba(125, 65, 85, 0.08)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '1.15rem',
                  fontWeight: 600,
                  color: '#5a3242',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'transform 0.12s ease, background 0.15s ease',
                }}
                onMouseDown={(e) => (e.currentTarget.style.transform = 'scale(0.92)')}
                onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              >
                {isBack ? <Delete size={17} strokeWidth={2} /> : key}
              </button>
            );
          })}
        </div>

        {/* Subtle hint toggle */}
        <div style={{ marginTop: 22, minHeight: 26, display: 'flex', alignItems: 'center' }}>
          {showHint ? (
            <span
              onClick={() => setShowHint(false)}
              style={{
                fontSize: 12,
                color: '#8c5c6e',
                background: 'rgba(255,255,255,0.65)',
                padding: '4px 12px',
                borderRadius: 999,
                cursor: 'pointer',
              }}
            >
              {hint || `Passcode: ${passcode}`}
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setShowHint(true)}
              style={{
                background: 'none',
                border: 'none',
                color: '#a37586',
                fontSize: 12,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                cursor: 'pointer',
                opacity: 0.85,
              }}
            >
              <HelpCircle size={13} />
              <span>Hint</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
