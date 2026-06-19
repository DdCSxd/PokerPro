// Zustand store: UI global (sidebar, modais, theme)
import create from 'zustand';

type UIState = { sidebarOpen: boolean; toggleSidebar?: () => void };
export const useUIStore = create<UIState>(() => ({ sidebarOpen: true }));
