// Hook useSocket: gerencia conexão WebSocket básica
import { useEffect, useRef } from 'react';

export function useSocket(url: string) {
  const wsRef = useRef<WebSocket | null>(null);
  useEffect(() => {
    wsRef.current = new WebSocket(url);
    return () => { wsRef.current?.close(); };
  }, [url]);
  return wsRef;
}
