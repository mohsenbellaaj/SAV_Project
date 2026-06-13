import React, { useState, useEffect, useRef } from 'react';
import { api } from '../api';
import { MessageSquare, X, Send, Bot, User, CornerDownLeft } from 'lucide-react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Bienvenu! Comment pouvons-nous vous aider?",
      time: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [quickReplies, setQuickReplies] = useState([
    "Mes articles",
    "Mes réclamations",
    "Faire une réclamation"
  ]);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend) => {
    if (!textToSend.trim()) return;

    // Add user message
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: textToSend,
      time: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    try {
      const user = api.auth.getCurrentUser();
      const context = {
        currentUrl: window.location.href,
        hasActiveReclamations: false // Context to pass to n8n
      };
      
      const response = await api.chatbot.sendMessage(textToSend, context);
      
      setIsTyping(false);
      
      // Add bot message
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: 'bot',
        text: response.reply,
        time: new Date(),
        isMock: response.isMock
      }]);

      if (response.actions && response.actions.length > 0) {
        setQuickReplies(response.actions);
      } else {
        setQuickReplies([]);
      }
    } catch (error) {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: 'bot',
        text: "Désolé, famma mouchkela chwaya fel réseau. Najem n3awnek fi 7aja o5ra?",
        time: new Date()
      }]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  return (
    <>
      {/* Floating Button */}
      <div className="chatbot-bubble float-slow" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={26} /> : <MessageSquare size={26} />}
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="chatbot-window glass-panel animate-slide">
          {/* Header */}
          <div className="chatbot-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{
                background: 'rgba(255, 255, 255, 0.2)',
                padding: '0.4rem',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Bot size={18} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 'bold', margin: 0 }}>AquaTherm Agent</h4>
                <span style={{ fontSize: '0.7rem', opacity: 0.8 }}>En ligne</span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              style={{
                background: 'transparent',
                border: 'none',
                color: 'white',
                cursor: 'pointer'
              }}
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="chatbot-messages">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`chat-message ${msg.sender === 'user' ? 'chat-message-user' : 'chat-message-bot'}`}
              >
                <div style={{ display: 'flex', gap: '0.4rem', flexDirection: 'column' }}>
                  <span style={{ fontWeight: 500, fontSize: '0.85rem' }}>
                    {msg.text}
                  </span>
                  <span style={{ 
                    fontSize: '0.65rem', 
                    alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                    opacity: 0.6 
                  }}>
                    {msg.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    {msg.isMock && " (Bot Local)"}
                  </span>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="chat-message chat-message-bot" style={{ padding: '0.5rem 1rem' }}>
                <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
                  <span style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: 'var(--text-muted)',
                    animation: 'pulse-glow 1s infinite alternate'
                  }}></span>
                  <span style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: 'var(--text-muted)',
                    animation: 'pulse-glow 1s infinite alternate 0.2s'
                  }}></span>
                  <span style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: 'var(--text-muted)',
                    animation: 'pulse-glow 1s infinite alternate 0.4s'
                  }}></span>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          {quickReplies.length > 0 && (
            <div className="chat-quick-replies">
              {quickReplies.map((reply, idx) => (
                <button 
                  key={idx}
                  onClick={() => handleSendMessage(reply)}
                  className="quick-reply-btn"
                >
                  {reply}
                </button>
              ))}
            </div>
          )}

          {/* Input Area */}
          <form onSubmit={handleSubmit} className="chatbot-input-area">
            <input
              type="text"
              placeholder="Ekteb message..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="chatbot-input"
            />
            <button 
              type="submit" 
              className="btn btn-primary" 
              style={{
                width: '38px',
                height: '38px',
                padding: 0,
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
