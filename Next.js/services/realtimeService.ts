// Gerenciador de conexões em tempo real (WebSocket / Socket.IO)
export const realtimeService = {
  connect(url: string) {
    const ws = new WebSocket(url);
    return ws;
  }
};
