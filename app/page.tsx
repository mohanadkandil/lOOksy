'use client';

import dynamic from 'next/dynamic';
import { TopBar } from '@/components/TopBar';
import { LeftPanel } from '@/components/LeftPanel';
import { CommandBar } from '@/components/CommandBar';
import { RightPanel } from '@/components/RightPanel';

// Dynamic import for tldraw Canvas to avoid SSR issues
const Canvas = dynamic(
  () => import('@/components/Canvas').then((mod) => mod.Canvas),
  {
    ssr: false,
    loading: () => (
      <div
        className="w-full h-full flex items-center justify-center canvas-bg"
        style={{ backgroundColor: 'var(--bg)' }}
      >
        <div className="text-center">
          <div
            className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin mx-auto mb-3"
            style={{ borderColor: 'var(--accent)', borderTopColor: 'transparent' }}
          />
          <span
            className="text-sm"
            style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-jakarta)' }}
          >
            Loading canvas...
          </span>
        </div>
      </div>
    ),
  }
);

export default function Home() {
  return (
    <div
      className="h-screen flex flex-col overflow-hidden"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      {/* Top Bar */}
      <TopBar />

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Panel */}
        <LeftPanel />

        {/* Canvas Area */}
        <main className="flex-1 relative overflow-hidden">
          <Canvas />

          {/* Right Panel (slides over canvas) */}
          <RightPanel />
        </main>
      </div>

      {/* Command Bar (fixed at bottom) */}
      <CommandBar />
    </div>
  );
}
