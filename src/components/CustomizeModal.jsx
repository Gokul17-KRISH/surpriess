import React, { useState } from 'react';
import { X, Upload, Trash2, RotateCcw } from 'lucide-react';
import { DEFAULT_CONFIG } from '../config';

function compressImageFile(file, maxSize = 900) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function CustomizeModal({ config, onSave, onReset, onClose }) {
  const [draft, setDraft] = useState(() => ({
    ...config,
    greetingText: config.greetingLines.join('\n'),
  }));

  const handlePhotoUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const uploaded = [];
    for (const file of files) {
      try {
        const dataUrl = await compressImageFile(file);
        uploaded.push({
          id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          src: dataUrl,
          caption: file.name.replace(/\.[^.]+$/, ''),
        });
      } catch {
        // Skip unreadable image
      }
    }
    if (uploaded.length) {
      setDraft((prev) => ({
        ...prev,
        memories: [...prev.memories, ...uploaded],
      }));
    }
    e.target.value = '';
  };

  const handleSave = (e) => {
    e.preventDefault();
    const lines = draft.greetingText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    onSave({
      ...draft,
      greetingLines: lines.length ? lines : DEFAULT_CONFIG.greetingLines,
      memories: draft.memories.length ? draft.memories : DEFAULT_CONFIG.memories,
    });
    onClose();
  };

  const labelStyle = {
    display: 'block',
    fontSize: 12,
    fontWeight: 700,
    color: '#6d3048',
    marginBottom: 6,
    letterSpacing: '0.02em',
  };

  const inputStyle = {
    width: '100%',
    padding: '9px 12px',
    borderRadius: 10,
    border: '1px solid rgba(125, 41, 72, 0.18)',
    fontFamily: 'var(--font-sans)',
    fontSize: 13.5,
    color: '#462230',
    background: '#fffafb',
    outline: 'none',
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        background: 'rgba(60, 22, 36, 0.42)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
      onClick={onClose}
    >
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSave}
        style={{
          width: 'min(560px, 96vw)',
          maxHeight: '86vh',
          background: '#fff',
          borderRadius: 20,
          boxShadow: '0 24px 64px rgba(60, 22, 36, 0.25)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '16px 22px',
            borderBottom: '1px solid rgba(125, 41, 72, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', color: '#7d2948' }}>
            Customize Your Gift ✨
          </h3>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#7d2948',
              padding: 4,
            }}
          >
            <X size={20} />
          </button>
        </div>

        <div
          className="letter-scroll"
          style={{
            padding: '18px 22px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label style={labelStyle}>Question Title</label>
              <input
                type="text"
                value={draft.loveQuestionTitle}
                onChange={(e) => setDraft({ ...draft, loveQuestionTitle: e.target.value })}
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Cake Celebration Title</label>
              <input
                type="text"
                value={draft.cakeAfterTitle}
                onChange={(e) => setDraft({ ...draft, cakeAfterTitle: e.target.value })}
                style={inputStyle}
              />
            </div>
          </div>

          <div>
            <label style={labelStyle}>Greeting Lines (one per line)</label>
            <textarea
              rows={3}
              value={draft.greetingText}
              onChange={(e) => setDraft({ ...draft, greetingText: e.target.value })}
              style={{ ...inputStyle, resize: 'vertical' }}
            />
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <label style={{ ...labelStyle, marginBottom: 0 }}>
                Memory Photos ({draft.memories.length})
              </label>
              <label
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 12px',
                  borderRadius: 999,
                  background: '#fde4ec',
                  color: '#7d2948',
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                <Upload size={13} />
                <span>Add Photos</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handlePhotoUpload}
                  style={{ display: 'none' }}
                />
              </label>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {draft.memories.map((m, idx) => (
                <div
                  key={m.id || idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: 8,
                    borderRadius: 12,
                    background: '#fff7f9',
                    border: '1px solid rgba(125, 41, 72, 0.1)',
                  }}
                >
                  <img
                    src={m.src}
                    alt=""
                    style={{ width: 42, height: 42, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }}
                  />
                  <input
                    type="text"
                    value={m.caption || ''}
                    placeholder="Caption..."
                    onChange={(e) => {
                      const next = [...draft.memories];
                      next[idx] = { ...next[idx], caption: e.target.value };
                      setDraft({ ...draft, memories: next });
                    }}
                    style={{ ...inputStyle, padding: '6px 10px', fontSize: 12.5 }}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (draft.memories.length <= 1) return;
                      setDraft({
                        ...draft,
                        memories: draft.memories.filter((_, i) => i !== idx),
                      });
                    }}
                    title="Remove photo"
                    style={{
                      background: 'none',
                      border: 'none',
                      color: draft.memories.length <= 1 ? '#ccc' : '#be123c',
                      cursor: draft.memories.length <= 1 ? 'not-allowed' : 'pointer',
                      padding: 4,
                    }}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <label style={labelStyle}>Letter Header</label>
              <input
                type="text"
                value={draft.letterHeader}
                onChange={(e) => setDraft({ ...draft, letterHeader: e.target.value })}
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Letter Subheader</label>
              <input
                type="text"
                value={draft.letterSubheader}
                onChange={(e) => setDraft({ ...draft, letterSubheader: e.target.value })}
                style={inputStyle}
              />
            </div>
          </div>

          <div>
            <label style={labelStyle}>Birthday Letter Message</label>
            <textarea
              rows={6}
              value={draft.letterBody}
              onChange={(e) => setDraft({ ...draft, letterBody: e.target.value })}
              style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.5 }}
            />
          </div>
        </div>

        <div
          style={{
            padding: '14px 22px',
            borderTop: '1px solid rgba(125, 41, 72, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <button
            type="button"
            onClick={() => {
              onReset();
              onClose();
            }}
            style={{
              background: 'none',
              border: 'none',
              color: '#9c6c7d',
              fontSize: 12.5,
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              cursor: 'pointer',
            }}
          >
            <RotateCcw size={13} />
            <span>Reset Defaults</span>
          </button>

          <div style={{ display: 'flex', gap: 10 }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: '9px 16px',
                borderRadius: 999,
                border: '1px solid rgba(125, 41, 72, 0.16)',
                background: '#fff',
                color: '#6d3048',
                fontWeight: 600,
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{
                padding: '9px 20px',
                borderRadius: 999,
                border: 'none',
                background: 'linear-gradient(135deg, #e05283 0%, #9e2a4e 100%)',
                color: '#fff',
                fontWeight: 600,
                fontSize: 13,
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(158, 42, 78, 0.28)',
              }}
            >
              Save Changes
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
