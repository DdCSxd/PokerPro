// Hook para transformar dados em séries compatíveis com Recharts
export function useChartData<T = any>(raw: T[]) {
  // placeholder: normalização será implementada
  return raw as unknown as T[];
}
