'use client';

import { ArrowRight, Minus, Plus, Maximize2, Share2, User } from 'lucide-react';
import { useLooksyStore } from '@/store';

export function TopBar() {
  const {
    inputUrl,
    setInputUrl,
    rootUrl,
    isCrawling,
    zoomLevel,
    setZoomLevel,
  } = useLooksyStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Trigger crawl
    console.log('Starting crawl for:', inputUrl);
  };

  const handleZoomIn = () => {
    setZoomLevel(Math.min(zoomLevel + 10, 200));
  };

  const handleZoomOut = () => {
    setZoomLevel(Math.max(zoomLevel - 10, 10));
  };

  return (
    <header
      className="h-14 flex items-center justify-between px-4 border-b"
      style={{
        backgroundColor: 'var(--surface-elevated)',
        borderColor: 'var(--border)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      {/* Left: Logo + URL Input */}
      <div className="flex items-center gap-4">
        {/* Logo */}
        <h1
          className="text-lg font-bold cursor-pointer select-none"
          style={{ fontFamily: 'var(--font-fraunces)' }}
        >
          l<span style={{ color: 'var(--accent)' }}>oo</span>ksy
        </h1>

        {/* URL Input */}
        <form onSubmit={handleSubmit} className="flex items-center">
          <div
            className="flex items-center overflow-hidden"
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-full)',
              width: '320px',
            }}
          >
            {rootUrl ? (
              <span
                className="px-4 py-2 text-sm truncate"
                style={{ color: 'var(--text-secondary)' }}
              >
                {new URL(rootUrl).hostname}
              </span>
            ) : (
              <input
                type="url"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                placeholder="Paste your product URL"
                className="flex-1 px-4 py-2 text-sm bg-transparent outline-none"
                style={{
                  fontFamily: 'var(--font-jakarta)',
                  color: 'var(--text)',
                }}
                disabled={isCrawling}
              />
            )}
            <button
              type="submit"
              disabled={isCrawling || !inputUrl}
              className="flex items-center justify-center w-7 h-7 mr-1.5 transition-colors disabled:opacity-50"
              style={{
                backgroundColor: inputUrl ? 'var(--accent)' : 'var(--border)',
                color: inputUrl ? '#fff' : 'var(--text-muted)',
                borderRadius: '4px',
              }}
            >
              <ArrowRight size={14} />
            </button>
          </div>
        </form>
      </div>

      {/* Right: Zoom controls + Share + Account */}
      <div className="flex items-center gap-3">
        {/* Zoom controls */}
        <div
          className="flex items-center gap-1 px-2 py-1 rounded-lg"
          style={{
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--border)',
          }}
        >
          <button
            onClick={handleZoomOut}
            className="p-1 rounded transition-colors hover:bg-[var(--accent-bg)]"
          >
            <Minus size={14} style={{ color: 'var(--text-secondary)' }} />
          </button>
          <span
            className="w-12 text-center text-xs font-medium"
            style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-jakarta)' }}
          >
            {zoomLevel}%
          </span>
          <button
            onClick={handleZoomIn}
            className="p-1 rounded transition-colors hover:bg-[var(--accent-bg)]"
          >
            <Plus size={14} style={{ color: 'var(--text-secondary)' }} />
          </button>
        </div>

        {/* Fit to screen */}
        <button
          className="p-2 rounded-lg transition-colors hover:bg-[var(--accent-bg)]"
          style={{
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--border)',
          }}
          title="Fit to screen"
        >
          <Maximize2 size={16} style={{ color: 'var(--text-secondary)' }} />
        </button>

        {/* Share button */}
        <button
          className="flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-full transition-colors"
          style={{
            backgroundColor: 'var(--accent)',
            color: '#fff',
            fontFamily: 'var(--font-jakarta)',
          }}
        >
          <Share2 size={14} />
          Share
        </button>

        {/* Account avatar */}
        <button
          className="w-8 h-8 rounded-full flex items-center justify-center"
          style={{
            backgroundColor: 'var(--accent-bg)',
            border: '1px solid var(--border)',
          }}
        >
          <User size={16} style={{ color: 'var(--accent)' }} />
        </button>
      </div>
    </header>
  );
}
