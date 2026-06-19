// Cliente HTTP centralizado (fetch wrapper)
export async function apiClient<T = any>(path: string, opts?: RequestInit) {
  const res = await fetch(path, opts);
  return (await res.json()) as T;
}
