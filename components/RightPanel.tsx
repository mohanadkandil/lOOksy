'use client';

import { X, Camera, Search, Palette, CheckCircle, Loader2, Circle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLooksyStore } from '@/store';

const agentIcons: Record<string, React.ReactNode> = {
  capture: <Camera size={16} />,
  context: <Search size={16} />,
  design: <Palette size={16} />,
  quality: <CheckCircle size={16} />,
};

const statusIcons: Record<string, React.ReactNode> = {
  pending: <Circle size={14} style={{ color: 'var(--text-muted)' }} />,
  running: <Loader2 size={14} className="animate-spin" style={{ color: 'var(--accent)' }} />,
  done: <CheckCircle size={14} style={{ color: 'var(--success)' }} />,
  error: <X size={14} style={{ color: 'var(--error)' }} />,
};

export function RightPanel() {
  const { isRightPanelOpen, setIsRightPanelOpen, agents } = useLooksyStore();

  // Show actual agents or placeholder when empty
  const displayAgents = agents.length > 0 ? agents : [
    { name: 'capture', status: 'pending' as const, message: 'Ready to capture page' },
    { name: 'context', status: 'pending' as const, message: 'Waiting...' },
    { name: 'design', status: 'pending' as const, message: 'Waiting...' },
    { name: 'quality', status: 'pending' as const, message: 'Waiting...' },
  ];

  return (
    <AnimatePresence>
      {isRightPanelOpen && (
        <motion.aside
          initial={{ x: '100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '100%', opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="absolute top-0 right-0 h-full w-80 border-l flex flex-col z-40"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between px-4 py-3 border-b"
            style={{ borderColor: 'var(--border)' }}
          >
            <h3
              className="text-sm font-semibold"
              style={{ fontFamily: 'var(--font-jakarta)', color: 'var(--text)' }}
            >
              Agent Activity
            </h3>
            <button
              onClick={() => setIsRightPanelOpen(false)}
              className="p-1 rounded-lg transition-colors hover:bg-[var(--accent-bg)]"
            >
              <X size={16} style={{ color: 'var(--text-secondary)' }} />
            </button>
          </div>

          {/* Agent Status List */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="space-y-3">
              {displayAgents.map((agent) => (
                <div
                  key={agent.name}
                  className="flex items-start gap-3 p-3 rounded-xl transition-colors"
                  style={{
                    backgroundColor:
                      agent.status === 'running' ? 'var(--accent-bg)' :
                      agent.status === 'done' ? 'var(--success-bg)' :
                      'var(--bg)',
                    border: '1px solid',
                    borderColor:
                      agent.status === 'running' ? 'rgba(184,134,11,0.2)' :
                      agent.status === 'done' ? 'rgba(91,140,90,0.2)' :
                      'var(--border)',
                  }}
                >
                  {/* Icon */}
                  <div
                    className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{
                      backgroundColor: 'var(--surface)',
                      color:
                        agent.status === 'done' ? 'var(--success)' :
                        agent.status === 'running' ? 'var(--accent)' :
                        'var(--text-muted)',
                    }}
                  >
                    {agentIcons[agent.name]}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className="text-sm font-medium capitalize"
                        style={{ fontFamily: 'var(--font-jakarta)', color: 'var(--text)' }}
                      >
                        {agent.name}
                      </span>
                      {statusIcons[agent.status]}
                    </div>
                    <p
                      className="text-xs mt-0.5 leading-relaxed"
                      style={{ fontFamily: 'var(--font-jakarta)', color: 'var(--text-secondary)' }}
                    >
                      {agent.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Preview Area (placeholder) */}
          <div
            className="p-4 border-t"
            style={{ borderColor: 'var(--border)' }}
          >
            <div
              className="h-40 rounded-xl flex items-center justify-center"
              style={{
                backgroundColor: 'var(--bg)',
                border: '1px dashed var(--border)',
              }}
            >
              <span
                className="text-xs text-center px-4"
                style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-jakarta)' }}
              >
                Before/after preview will appear here once the design agent finishes
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div
            className="p-4 border-t flex gap-2"
            style={{ borderColor: 'var(--border)' }}
          >
            <button
              className="flex-1 py-2.5 rounded-xl text-sm font-medium transition-colors"
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
                color: 'var(--text-secondary)',
                fontFamily: 'var(--font-jakarta)',
              }}
            >
              Discard
            </button>
            <button
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-colors"
              style={{
                backgroundColor: 'var(--accent)',
                color: '#fff',
                fontFamily: 'var(--font-jakarta)',
              }}
            >
              Apply
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
