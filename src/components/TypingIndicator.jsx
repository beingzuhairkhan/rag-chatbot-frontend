import '../styles/typingIndicator.scss'
const TypingIndicator = () => {
  return (
    <div className="message assistant typing-indicator">
      <div className="message-avatar">
        <div className="bot-icon">🤖</div>
      </div>
      
      <div className="message-content">
        <div className="message-header">
          <span className="message-role">Assistant</span>
        </div>
        
        <div className="typing-animation">
          <span className="typing-dot"></span>
          <span className="typing-dot"></span>
          <span className="typing-dot"></span>
        </div>
      </div>
    </div>
  );
};

export default TypingIndicator;