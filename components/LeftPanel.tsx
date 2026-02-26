'use client';

import { ChevronLeft, ChevronRight, FileText, Palette, Edit3 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLooksyStore } from '@/store';

export function LeftPanel() {
  const {
    pages,
    selectedPageId,
    setSelectedPageId,
    isLeftPanelCollapsed,
    setIsLeftPanelCollapsed,
  } = useLooksyStore();

  // Mock pages for demo
  const mockPages = pages.length > 0 ? pages : [
    { id: '1', url: '/', label: 'Homepage', title: 'Home', hasModifications: false, modificationCount: 0, screenshotUrl: '', captureStatus: 'captured' as const, canvasX: 0, canvasY: 0 },
    { id: '2', url: '/pricing', label: 'Pricing', title: 'Pricing', hasModifications: true, modificationCount: 2, screenshotUrl: '', captureStatus: 'captured' as const, canvasX: 500, canvasY: 0 },
    { id: '3', url: '/about', label: 'About', title: 'About Us', hasModifications: false, modificationCount: 0, screenshotUrl: '', captureStatus: 'captured' as const, canvasX: 250, canvasY: 400 },
    { id: '4', url: '/features', label: 'Features', title: 'Features', hasModifications: true, modificationCount: 1, screenshotUrl: '', captureStatus: 'captured' as const, canvasX: -250, canvasY: 400 },
  ];

  const modifications = mockPages
    .filter((p) => p.modificationCount > 0)
    .flatMap((p) =>
      Array.from({ length: p.modificationCount }, (_, i) => ({
        id: `${p.id}-mod-${i}`,
        pageUrl: p.url,
        description: `Modification ${i + 1}`,
        status: 'pending' as const,
      }))
    );

  return (
    <AnimatePresence initial={false}>
      <motion.aside
        initial={false}
        animate={{
          width: isLeftPanelCollapsed ? 48 : 280,
        }}
        transition={{ duration: 0.2, ease: 'easeInOut' }}
        className="relative h-full border-r flex flex-col"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border)',
        }}
      >
        {/* Collapse toggle */}
        <button
          onClick={() => setIsLeftPanelCollapsed(!isLeftPanelCollapsed)}
          className="absolute -right-3 top-4 z-10 w-6 h-6 rounded-full flex items-center justify-center transition-colors"
          style={{
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--border)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          {isLeftPanelCollapsed ? (
            <ChevronRight size={14} style={{ color: 'var(--text-secondary)' }} />
          ) : (
            <ChevronLeft size={14} style={{ color: 'var(--text-secondary)' }} />
          )}
        </button>

        {!isLeftPanelCollapsed && (
          <div className="flex-1 overflow-y-auto p-4">
            {/* Pages Section */}
            <section className="mb-6">
              <h3
                className="text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-2"
                style={{
                  color: 'var(--text-muted)',
                  fontFamily: 'var(--font-jakarta)',
                  letterSpacing: '0.06em',
                }}
              >
                <FileText size={12} />
                Pages
              </h3>
              <div className="space-y-1">
                {mockPages.map((page) => (
                  <button
                    key={page.id}
                    onClick={() => setSelectedPageId(page.id)}
                    className="w-full flex items-center gap-3 p-2 rounded-lg text-left transition-colors"
                    style={{
                      backgroundColor:
                        selectedPageId === page.id ? 'var(--accent-bg)' : 'transparent',
                      borderLeft:
                        selectedPageId === page.id
                          ? '3px solid var(--border-active)'
                          : '3px solid transparent',
                    }}
                  >
                    {/* Thumbnail placeholder */}
                    <div
                      className="w-10 h-7 rounded flex-shrink-0"
                      style={{
                        backgroundColor: 'var(--border)',
                        border: '1px solid var(--border-hover)',
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <span
                        className="text-sm block truncate"
                        style={{
                          color: 'var(--text)',
                          fontFamily: 'var(--font-jakarta)',
                        }}
                      >
                        {page.url}
                      </span>
                    </div>
                    {page.modificationCount > 0 && (
                      <span
                        className="text-xs px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: 'var(--accent-bg)',
                          color: 'var(--accent)',
                          border: '1px solid rgba(184,134,11,0.2)',
                          fontFamily: 'var(--font-jakarta)',
                          fontWeight: 500,
                        }}
                      >
                        {page.modificationCount}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </section>

            {/* Modifications Section */}
            {modifications.length > 0 && (
              <section className="mb-6">
                <h3
                  className="text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-2"
                  style={{
                    color: 'var(--text-muted)',
                    fontFamily: 'var(--font-jakarta)',
                    letterSpacing: '0.06em',
                  }}
                >
                  <Edit3 size={12} />
                  Changes
                  <span
                    className="text-xs px-2 py-0.5 rounded-full ml-auto"
                    style={{
                      backgroundColor: 'var(--accent-bg)',
                      color: 'var(--accent)',
                      fontWeight: 500,
                    }}
                  >
                    {modifications.length}
                  </span>
                </h3>
                <div className="space-y-1">
                  {modifications.map((mod) => (
                    <div
                      key={mod.id}
                      className="p-2 rounded-lg cursor-pointer transition-colors hover:bg-[var(--accent-bg-hover)]"
                      style={{ backgroundColor: 'var(--accent-bg)' }}
                    >
                      <span
                        className="text-xs block"
                        style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-jakarta)' }}
                      >
                        {mod.pageUrl}
                      </span>
                      <span
                        className="text-sm block truncate"
                        style={{ color: 'var(--text)', fontFamily: 'var(--font-jakarta)' }}
                      >
                        {mod.description}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Design System Section (placeholder) */}
            <section>
              <h3
                className="text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-2"
                style={{
                  color: 'var(--text-muted)',
                  fontFamily: 'var(--font-jakarta)',
                  letterSpacing: '0.06em',
                }}
              >
                <Palette size={12} />
                Design System
              </h3>
              <div
                className="p-3 rounded-lg text-center"
                style={{
                  backgroundColor: 'var(--bg)',
                  border: '1px dashed var(--border)',
                }}
              >
                <span
                  className="text-xs"
                  style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-jakarta)' }}
                >
                  Crawl a site to extract design tokens
                </span>
              </div>
            </section>
          </div>
        )}

        {/* Collapsed state icons */}
        {isLeftPanelCollapsed && (
          <div className="flex flex-col items-center gap-4 pt-12">
            <FileText size={18} style={{ color: 'var(--text-muted)' }} />
            <Edit3 size={18} style={{ color: 'var(--text-muted)' }} />
            <Palette size={18} style={{ color: 'var(--text-muted)' }} />
          </div>
        )}
      </motion.aside>
    </AnimatePresence>
  );
}
