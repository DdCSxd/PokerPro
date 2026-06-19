// Zustand store: mãos carregadas, filtros, paginação
import create from 'zustand';

type HandsState = { hands: any[] };
export const useHandsStore = create<HandsState>(() => ({ hands: [] }));
