const API_BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/api`;
let sessionId = '';

async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;

  const defaultHeaders = {
    'Content-Type': 'application/json',
    'X-Session-Id': sessionId || localStorage.getItem('chatSessionId') || ''
  };

  const response = await fetch(url, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers
    }
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`);
  }

  const data = await response.json();

  // Update session ID if server provides one
  const serverSessionId = response.headers.get('X-Session-Id');
  if (serverSessionId && serverSessionId !== sessionId) {
    sessionId = serverSessionId;
    localStorage.setItem('chatSessionId', serverSessionId);
  }

  return data;
}

export const chatApi = {
  getChatHistory(newSessionId) {
    sessionId = newSessionId;
    return request('/chat/history');
  },

  sendMessage(newSessionId, message) {
    sessionId = newSessionId;
    return request('/chat/message', {
      method: 'POST',
      body: JSON.stringify({ message })
    });
  },

  clearSession(newSessionId) {
    sessionId = newSessionId;
    return request('/chat/clear', { method: 'DELETE' });
  },

  getSessionInfo(newSessionId) {
    sessionId = newSessionId;
    return request('/chat/session');
  }
};
