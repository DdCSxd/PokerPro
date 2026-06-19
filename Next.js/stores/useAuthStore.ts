// Zustand store: autenticação (esqueleto)
import create from 'zustand';

type AuthState = { user: null | { id: string; name?: string }; token?: string };
export const useAuthStore = create<AuthState>(() => ({ user: null }));
