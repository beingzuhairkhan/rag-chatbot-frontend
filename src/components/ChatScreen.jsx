import { useState, useEffect, useRef } from 'react';
import { MessageCircle, Trash2, Loader2 } from 'lucide-react';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import TypingIndicator from './TypingIndicator';
import { chatApi } from '../services/chatApi';
import { socketService } from '../services/socketService';
import '../styles/chat.scss';

const ChatScreen = ({ sessionId }) => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    initializeChat();
    return () => {
      socketService.disconnect();
    };
  }, [sessionId]);

  const initializeChat = async () => {
    try {
      setIsLoading(true);

      // Initialize socket connection
      socketService.connect();
      setupSocketListeners();

      // Join session
      await socketService.joinSession(sessionId);

      // Load chat history
      const history = await chatApi.getChatHistory(sessionId);
      setMessages(history.messages || []);

      setIsConnected(true);
      setError(null);
    } catch (err) {
      console.error('Failed to initialize chat:', err);
      setError('Failed to connect to chat service');
    } finally {
      setIsLoading(false);
    }
  };

  const setupSocketListeners = () => {
    socketService.on('chat_history', (data) => {
      setMessages(data.messages || []);
    });

    socketService.on('message_chunk', (data) => {
      setMessages((prev) => {
        const lastMessage = prev[prev.length - 1];
        if (lastMessage && lastMessage.role === 'assistant' && lastMessage.streaming) {
          const updated = [...prev];
          updated[updated.length - 1] = {
            ...lastMessage,
            content: lastMessage.content + data.content,
          };
          return updated;
        } else {
          return [
            ...prev,
            {
              id: Date.now().toString(),
              role: 'assistant',
              content: data.content,
              timestamp: new Date().toISOString(),
              type: 'text',
              streaming: true,
            },
          ];
        }
      });
    });

    socketService.on('message_complete', (data) => {
      setMessages((prev) => {
        const updated = [...prev];
        const lastMessage = updated[updated.length - 1];
        if (lastMessage && lastMessage.streaming) {
          updated[updated.length - 1] = {
            ...lastMessage,
            streaming: false,
            sources: data.sources,
          };
        }
        return updated;
      });
      setIsTyping(false);
    });

    socketService.on('typing', (data) => {
      setIsTyping(data.isTyping);
    });

    socketService.on('session_cleared', () => {
      setMessages([]);
    });

    socketService.on('error', (data) => {
      setError(data.message);
      setIsTyping(false);
    });

    socketService.on('connect', () => {
      setIsConnected(true);
      setError(null);
    });

    socketService.on('disconnect', () => {
      setIsConnected(false);
    });
  };

  const handleSendMessage = async (content) => {
    if (!content.trim() || isTyping) return;

    const userMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date().toISOString(),
      type: 'text',
    };

    setMessages((prev) => [...prev, userMessage]);
    setError(null);

    try {
      if (socketService.isConnected()) {
        await socketService.sendMessage(content.trim(), sessionId);
      } else {
        setIsTyping(true);
        const response = await chatApi.sendMessage(sessionId, content.trim());

        const assistantMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: response.response,
          timestamp: new Date().toISOString(),
          type: 'text',
          sources: response.sources,
        };

        setMessages((prev) => [...prev, assistantMessage]);
        setIsTyping(false);
      }
    } catch (err) {
      console.error('Failed to send message:', err);
      setError('Failed to send message. Please try again.');
      setIsTyping(false);
    }
  };

  const handleClearSession = async () => {
    if (!window.confirm('Are you sure you want to clear this chat session?')) return;

    try {
      if (socketService.isConnected()) {
        await socketService.clearSession(sessionId);
      } else {
        await chatApi.clearSession(sessionId);
        setMessages([]);
      }
    } catch (err) {
      console.error('Failed to clear session:', err);
      setError('Failed to clear session');
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  if (isLoading) {
    return (
      <div className="chat-loading">
        <Loader2 className="loading-spinner" size={32} />
        <p>Connecting to news assistant...</p>
      </div>
    );
  }

  return (
    <div className="chat-screen">
      <div className="chat-header">
        <div className="chat-title">
          <MessageCircle size={24} />
        </div>
        <div className="chat-controls">
          <div className={`connection-status ${isConnected ? 'connected' : 'disconnected'}`}>
            <div className="status-dot"></div>
            {isConnected ? 'Connected' : 'Disconnected'}
          </div>
          <button
            onClick={handleClearSession}
            className="clear-btn"
            title="Clear chat session"
            disabled={messages.length === 0}
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {error && (
        <div className="chat-error">
          <p>{error}</p>
          <button onClick={() => setError(null)}>×</button>
        </div>
      )}

      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="welcome-message">
            <h3>👋 Welcome to News Assistant!</h3>
          </div>
        ) : (
          <MessageList messages={messages} />
        )}

        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      <MessageInput
        onSendMessage={handleSendMessage}
        disabled={isTyping || !isConnected}
        placeholder={isConnected ? 'Ask me about the news...' : 'Connecting...'}
      />
    </div>
  );
};

export default ChatScreen;
