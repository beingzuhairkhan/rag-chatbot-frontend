import React, { useState, useEffect } from 'react';
import ChatScreen from './components/ChatScreen';
import './styles/global.scss';

function App() {
  const [sessionId, setSessionId] = useState('');
 const [showNotice, setShowNotice] = useState(true);
  useEffect(() => {
    // Get or create session ID
    let storedSessionId = localStorage.getItem('chatSessionId');
    if (!storedSessionId) {
      storedSessionId = 'sess-' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('chatSessionId', storedSessionId);
    }
    setSessionId(storedSessionId);
     const timer = setTimeout(() => setShowNotice(false), 20000);

    return () => clearTimeout(timer);
  }, []);

  const handleNewSession = () => {
    const newSessionId = 'sess-' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem('chatSessionId', newSessionId);
    setSessionId(newSessionId);
    window.location.reload(); // reset the chat
  };

  if (!sessionId) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner"></div>
        <p>Initializing chat session...</p>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1 className='hd' > News Assistant</h1>
      
        <button onClick={handleNewSession} className="new-session-btn">
          New Session
        </button>
      </header>
       {showNotice && (
        <div className="notice">
          ⚠️ Please wait, backend is deployed on Render and may take some time to start.
        </div>
      )}

      <main className="app-main">
        <ChatScreen sessionId={sessionId} />
      </main>


    </div>
  );
}

export default App;
