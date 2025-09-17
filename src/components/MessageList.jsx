import  { useRef, useEffect } from 'react';
import { User, Bot, ExternalLink, Clock } from 'lucide-react';
import '../styles/MessageList.scss';

const MessageList = ({ messages }) => {
  const containerRef = useRef(null);

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderSources = (sources) => {
    if (!sources || sources.length === 0) return null;

    return (
      <div className="message-sources">
        <h4>📚 Sources:</h4>
        <ul>
          {sources.map((source, index) => (
            <li key={index}>
              <div className="source-item">
                <div className="source-title">
                  {source.url ? (
                    <a href={source.url} target="_blank" rel="noopener noreferrer">
                      {source.title} <ExternalLink size={14} />
                    </a>
                  ) : (
                    <span>{source.title}</span>
                  )}
                </div>
                <div className="source-meta">
                  <span className="source-name">{source.source}</span>
                  {source.publishedAt && (
                    <span className="source-date">
                      <Clock size={12} />
                      {new Date(source.publishedAt).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="message-list" ref={containerRef}>
      {messages.map((message) => (
        <div
          key={message.id}
          className={`message ${message.role} ${message.streaming ? 'streaming' : ''}`}
        >
          <div className="message-avatar">
            {message.role === 'user' ? <User size={20} /> : <Bot size={20} />}
          </div>

          <div className="message-content">
            <div className="message-header">
              <span className="message-role">{message.role === 'user' ? 'You' : 'Assistant'}</span>
              <span className="message-time">{formatTimestamp(message.timestamp)}</span>
            </div>

            <div className="message-text">
              {message.content.split('\n').map((line, index) => (
                <p key={index}>{line}</p>
              ))}
              {message.streaming && <span className="typing-cursor">|</span>}
            </div>

            {message.sources && renderSources(message.sources)}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MessageList;
