// Zustand store: preferências do usuário (persistíveis)
import create from 'zustand';

type SettingsState = { theme: 'light' | 'dark' };
export const useSettingsStore = create<SettingsState>(() => ({ theme: 'dark' }));
