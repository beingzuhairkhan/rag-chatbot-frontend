import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic } from 'lucide-react';

const MessageInput = ({ 
  onSendMessage, 
  disabled = false, 
  placeholder = "Type your message..." 
}) => {
  const [message, setMessage] = useState('');
  const textareaRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim() || disabled) return;
    
    onSendMessage(message);
    setMessage('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleChange = (e) => {
    setMessage(e.target.value);
    
    // Auto-resize textarea
    const textarea = e.target;
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px';
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  }, []);

  return (
    <form onSubmit={handleSubmit} className="message-input">
      <div className="input-container">
        <textarea
          ref={textareaRef}
          value={message}
          onChange={handleChange}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          disabled={disabled}
          rows={1}
          maxLength={1000}
        />
        
        <div className="input-actions">
          <button
            type="submit"
            disabled={disabled || !message.trim()}
            className="send-button icon-style"
            title="Send message (Enter)"
          >
           <Send size={20} className='' />
          </button>
        </div>
      </div>
      
      <div className="input-footer">
        <span className="character-count">
          {message.length}/1000
        </span>
      </div>
    </form>
  );
};

export default MessageInput;
