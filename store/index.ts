import { create } from 'zustand';

export interface PageData {
  id: string;
  url: string;
  title: string;
  label: string;
  screenshotUrl?: string;
  hasModifications: boolean;
  modificationCount: number;
  captureStatus: 'loading' | 'captured' | 'error';
  canvasX: number;
  canvasY: number;
}

export interface AgentStatus {
  name: string;
  status: 'pending' | 'running' | 'done' | 'error';
  message?: string;
}

interface LooksyState {
  // URL input state
  inputUrl: string;
  setInputUrl: (url: string) => void;
  rootUrl: string | null;
  setRootUrl: (url: string | null) => void;

  // Crawling state
  isCrawling: boolean;
  setIsCrawling: (crawling: boolean) => void;

  // Pages
  pages: PageData[];
  setPages: (pages: PageData[]) => void;
  addPage: (page: PageData) => void;
  updatePage: (id: string, updates: Partial<PageData>) => void;
  selectedPageId: string | null;
  setSelectedPageId: (id: string | null) => void;

  // Edit mode (zoomed into a page)
  isEditMode: boolean;
  setIsEditMode: (editMode: boolean) => void;
  editingPageId: string | null;
  setEditingPageId: (id: string | null) => void;

  // Selected element (for modifications)
  selectedElementId: string | null;
  setSelectedElementId: (id: string | null) => void;
  selectedElementInfo: { tag: string; label: string } | null;
  setSelectedElementInfo: (info: { tag: string; label: string } | null) => void;

  // Command bar
  commandText: string;
  setCommandText: (text: string) => void;

  // Right panel
  isRightPanelOpen: boolean;
  setIsRightPanelOpen: (open: boolean) => void;

  // Agent pipeline status
  agents: AgentStatus[];
  setAgents: (agents: AgentStatus[]) => void;
  updateAgent: (name: string, updates: Partial<AgentStatus>) => void;

  // Zoom
  zoomLevel: number;
  setZoomLevel: (zoom: number) => void;

  // Left panel collapse
  isLeftPanelCollapsed: boolean;
  setIsLeftPanelCollapsed: (collapsed: boolean) => void;
}

export const useLooksyStore = create<LooksyState>((set) => ({
  // URL input state
  inputUrl: '',
  setInputUrl: (url) => set({ inputUrl: url }),
  rootUrl: null,
  setRootUrl: (url) => set({ rootUrl: url }),

  // Crawling state
  isCrawling: false,
  setIsCrawling: (crawling) => set({ isCrawling: crawling }),

  // Pages
  pages: [],
  setPages: (pages) => set({ pages }),
  addPage: (page) => set((state) => ({ pages: [...state.pages, page] })),
  updatePage: (id, updates) => set((state) => ({
    pages: state.pages.map((p) => (p.id === id ? { ...p, ...updates } : p)),
  })),
  selectedPageId: null,
  setSelectedPageId: (id) => set({ selectedPageId: id }),

  // Edit mode
  isEditMode: false,
  setIsEditMode: (editMode) => set({ isEditMode: editMode }),
  editingPageId: null,
  setEditingPageId: (id) => set({ editingPageId: id }),

  // Selected element
  selectedElementId: null,
  setSelectedElementId: (id) => set({ selectedElementId: id }),
  selectedElementInfo: null,
  setSelectedElementInfo: (info) => set({ selectedElementInfo: info }),

  // Command bar
  commandText: '',
  setCommandText: (text) => set({ commandText: text }),

  // Right panel
  isRightPanelOpen: false,
  setIsRightPanelOpen: (open) => set({ isRightPanelOpen: open }),

  // Agent pipeline
  agents: [],
  setAgents: (agents) => set({ agents }),
  updateAgent: (name, updates) => set((state) => ({
    agents: state.agents.map((a) => (a.name === name ? { ...a, ...updates } : a)),
  })),

  // Zoom
  zoomLevel: 100,
  setZoomLevel: (zoom) => set({ zoomLevel: zoom }),

  // Left panel
  isLeftPanelCollapsed: false,
  setIsLeftPanelCollapsed: (collapsed) => set({ isLeftPanelCollapsed: collapsed }),
}));
