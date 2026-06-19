// Tipagens de mãos e ações
export type Card = string; // ex: 'As', 'Kh'
export interface Action { playerId: string; type: string; amount?: number }
export interface Hand { id: string; actions: Action[] }
