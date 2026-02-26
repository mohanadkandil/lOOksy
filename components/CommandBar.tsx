'use client';

import { Target, Command } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLooksyStore } from '@/store';

export function CommandBar() {
  const {
    isEditMode,
    selectedElementInfo,
    commandText,
    setCommandText,
    setIsRightPanelOpen,
    zoomLevel,
  } = useLooksyStore();

  // Only show command bar when zoomed in (>80%) and in edit mode or has selection
  const shouldShow = zoomLevel >= 80 || isEditMode || selectedElementInfo;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commandText.trim()) return;

    // Open right panel to show agent activity
    setIsRightPanelOpen(true);

    // Simulate agent pipeline with delays
    const { setAgents, updateAgent } = useLooksyStore.getState();

    // Initialize agents
    setAgents([
      { name: 'capture', status: 'running', message: 'Capturing page snapshot...' },
      { name: 'context', status: 'pending', message: 'Waiting...' },
      { name: 'design', status: 'pending', message: 'Waiting...' },
      { name: 'quality', status: 'pending', message: 'Waiting...' },
    ]);

    // Simulate capture agent completing
    setTimeout(() => {
      updateAgent('capture', { status: 'done', message: 'Page snapshot ready — 847 elements, 23 stylesheets' });
      updateAgent('context', { status: 'running', message: 'Analyzing design system...' });
    }, 1000);

    // Simulate context agent completing
    setTimeout(() => {
      updateAgent('context', { status: 'done', message: 'Design system: Plus Jakarta Sans, 6 colors, 4px grid' });
      updateAgent('design', { status: 'running', message: `Generating variations for: "${commandText}"` });
    }, 2500);

    // Simulate design agent completing
    setTimeout(() => {
      updateAgent('design', { status: 'done', message: '2 variations generated using your design language' });
      updateAgent('quality', { status: 'running', message: 'Validating accessibility and consistency...' });
    }, 4500);

    // Simulate quality agent completing
    setTimeout(() => {
      updateAgent('quality', { status: 'done', message: 'Score: 9.2/10 — All checks passed' });
    }, 5500);

    // Clear command text
    setCommandText('');
  };

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
        >
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 px-3"
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-xl)',
              boxShadow: 'var(--shadow-lg)',
              backdropFilter: 'blur(8px)',
              width: '640px',
              maxWidth: 'calc(100vw - 48px)',
              height: '52px',
            }}
          >
            {/* Selected element chip */}
            {selectedElementInfo ? (
              <div
                className="flex items-center gap-2 px-3 py-1.5 rounded-full flex-shrink-0"
                style={{
                  backgroundColor: 'var(--accent-bg)',
                  border: '1px solid rgba(184,134,11,0.2)',
                }}
              >
                <Target size={14} style={{ color: 'var(--accent)' }} />
                <span
                  className="text-xs font-medium"
                  style={{ color: 'var(--accent)', fontFamily: 'var(--font-jakarta)' }}
                >
                  &lt;{selectedElementInfo.tag}&gt; {selectedElementInfo.label}
                </span>
              </div>
            ) : (
              <div
                className="flex items-center gap-2 px-3 py-1.5 rounded-full flex-shrink-0"
                style={{
                  backgroundColor: 'var(--bg)',
                  border: '1px dashed var(--border)',
                }}
              >
                <Target size={14} style={{ color: 'var(--text-muted)' }} />
                <span
                  className="text-xs"
                  style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-jakarta)' }}
                >
                  Select an element
                </span>
              </div>
            )}

            {/* Text input */}
            <input
              type="text"
              value={commandText}
              onChange={(e) => setCommandText(e.target.value)}
              placeholder="Describe your change..."
              className="flex-1 bg-transparent outline-none text-sm"
              style={{
                color: 'var(--text)',
                fontFamily: 'var(--font-jakarta)',
              }}
            />

            {/* Submit button */}
            <button
              type="submit"
              disabled={!commandText.trim()}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all disabled:opacity-50"
              style={{
                backgroundColor: commandText.trim() ? 'var(--accent)' : 'var(--border)',
                color: commandText.trim() ? '#fff' : 'var(--text-muted)',
                fontFamily: 'var(--font-jakarta)',
              }}
            >
              <span
                className="font-bold"
                style={{ fontFamily: 'var(--font-fraunces)' }}
              >
                L<span style={{ opacity: 0.9 }}>oo</span>ksy
              </span>
              <span
                className="flex items-center gap-1 text-xs opacity-70"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <Command size={10} />
                <span>Enter</span>
              </span>
            </button>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
