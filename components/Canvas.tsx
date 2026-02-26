'use client';

import { useCallback } from 'react';
import {
  Tldraw,
  TLComponents,
  Editor,
  createShapeId,
} from 'tldraw';
import 'tldraw/tldraw.css';
import { useLooksyStore } from '@/store';

// Hide most of tldraw's default UI - we'll build our own
const components: TLComponents = {
  Toolbar: null,
  StylePanel: null,
  PageMenu: null,
  MainMenu: null,
  ContextMenu: null,
  HelpMenu: null,
  NavigationPanel: null,
  ZoomMenu: null,
  ActionsMenu: null,
  QuickActions: null,
  Minimap: null,
  DebugPanel: null,
  DebugMenu: null,
  MenuPanel: null,
  TopPanel: null,
  SharePanel: null,
};

export function Canvas() {
  const { setZoomLevel, pages } = useLooksyStore();

  // Demo pages to show on canvas
  const demoPages = pages.length > 0 ? pages : [
    { id: '1', url: '/', label: 'Homepage', title: 'Home', canvasX: 0, canvasY: 0 },
    { id: '2', url: '/pricing', label: 'Pricing', title: 'Pricing', canvasX: 450, canvasY: 0 },
    { id: '3', url: '/about', label: 'About', title: 'About Us', canvasX: 225, canvasY: 550 },
    { id: '4', url: '/features', label: 'Features', title: 'Features', canvasX: -225, canvasY: 550 },
  ];

  const handleMount = useCallback((editor: Editor) => {
    // Set the default tool to hand for panning
    editor.setCurrentTool('hand');

    // Create page cards as frame shapes on the canvas
    demoPages.forEach((page) => {
      const shapeId = createShapeId(page.id);

      // Create a frame shape for each page (acts as our page card)
      editor.createShape({
        id: shapeId,
        type: 'frame',
        x: page.canvasX,
        y: page.canvasY,
        props: {
          w: 320,
          h: 480,
          name: `${page.label} (${page.url})`,
        },
      });
    });

    // Zoom to fit all content with padding
    editor.zoomToFit({ animation: { duration: 300 } });

    // Listen for camera changes to update zoom level display
    const removeListener = editor.store.listen(
      () => {
        const zoom = Math.round(editor.getZoomLevel() * 100);
        setZoomLevel(zoom);
      },
      { source: 'user', scope: 'document' }
    );

    return () => {
      removeListener();
    };
  }, [demoPages, setZoomLevel]);

  return (
    <div className="relative w-full h-full canvas-bg">
      <Tldraw
        components={components}
        onMount={handleMount}
        inferDarkMode={false}
      />

      {/* Overlay instruction when no pages */}
      {pages.length === 0 && (
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ zIndex: 100 }}
        >
          <div
            className="text-center p-8 rounded-2xl max-w-md pointer-events-auto"
            style={{
              backgroundColor: 'var(--surface)',
              boxShadow: 'var(--shadow-lg)',
              border: '1px solid var(--border)',
            }}
          >
            <h2
              className="text-xl font-semibold mb-2"
              style={{ fontFamily: 'var(--font-fraunces)', color: 'var(--text)' }}
            >
              See your product in a whole new way
            </h2>
            <p
              className="text-sm mb-4"
              style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-jakarta)' }}
            >
              Paste your product URL in the top bar to start exploring your entire product on an infinite canvas.
            </p>
            <div
              className="text-xs"
              style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-jakarta)' }}
            >
              Demo page frames shown below. Pan and zoom to explore.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
