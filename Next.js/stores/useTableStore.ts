// Zustand store: mesas ativas e metadados
import create from 'zustand';

type TableState = { tables: Record<string, any> };
export const useTableStore = create<TableState>(() => ({ tables: {} }));
