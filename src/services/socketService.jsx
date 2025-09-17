import { io } from 'socket.io-client';

let socket = null;

export const socketService = {
  connect: () => {
    if (!socket) {
      socket = io(import.meta.env.VITE_API_BASE_URL );
    }
  },
  disconnect: () => {
    if (socket) socket.disconnect();
    socket = null;
  },
  isConnected: () => socket && socket.connected,
  joinSession: (sessionId) => {
    if (socket) socket.emit('join_session', { sessionId });
  },
  sendMessage: (message, sessionId) => {
    if (socket) socket.emit('send_message', { message, sessionId });
  },
  clearSession: (sessionId) => {
    if (socket) socket.emit('clear_session', { sessionId });
  },
  on: (event, callback) => {
    if (socket) socket.on(event, callback);
  }
};
