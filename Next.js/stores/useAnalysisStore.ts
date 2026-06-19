// Zustand store: cache de análises e resultados
import create from 'zustand';

type AnalysisState = { cache: Record<string, any> };
export const useAnalysisStore = create<AnalysisState>(() => ({ cache: {} }));
