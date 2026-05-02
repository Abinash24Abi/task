import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';

function ChatBot() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: '🌿 Hello! I am your Green AI Assistant. I can help you with sustainability tips, tell jokes, share quotes, and answer questions!',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const getAIResponse = async (userMessage) => {
    const msg = userMessage.toLowerCase();
    
    try {
      // Fetch joke
      let joke = "Why don't scientists trust atoms? Because they make up everything!";
      try {
        const jokeRes = await axios.get('https://v2.jokeapi.dev/joke/Any?format=json&type=single');
        joke = jokeRes.data.joke;
      } catch (e) {
        console.log('Joke API failed, using fallback');
      }

      // Fetch quote
      let quote = "The best time to plant a tree was 20 years ago. The second best time is now.";
      try {
        const quoteRes = await axios.get('https://api.quotable.io/random');
        quote = quoteRes.data.content;
      } catch (e) {
        console.log('Quote API failed, using fallback');
      }

      // Fetch advice
      let advice = "Start small, think big! Every sustainable choice matters.";
      try {
        const adviceRes = await axios.get('https://api.adviceslip.com/advice');
        advice = adviceRes.data.slip.advice;
      } catch (e) {
        console.log('Advice API failed, using fallback');
      }

      // Contextual responses
      if (msg.includes('joke') || msg.includes('funny') || msg.includes('laugh')) {
        return {
          text: `😄 ${joke}`,
          emoji: '😂'
        };
      }
      else if (msg.includes('quote') || msg.includes('inspire') || msg.includes('motivate')) {
        return {
          text: `📖 "${quote}"`,
          emoji: '💭'
        };
      }
      else if (msg.includes('advice') || msg.includes('suggest') || msg.includes('tip')) {
        return {
          text: `💡 ${advice}`,
          emoji: '✨'
        };
      }
      else if (msg.includes('sustain') || msg.includes('green') || msg.includes('eco') || msg.includes('environment') || msg.includes('planet')) {
        return {
          text: `🌱 Great sustainability tip: ${advice}\n\n🌍 Other tips:\n• Reduce single-use plastics\n• Plant trees\n• Use renewable energy\n• Recycle properly\n\nWant more specific tips?`,
          emoji: '🌍'
        };
      }
      else if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey') || msg.includes('greetings')) {
        return {
          text: `👋 Hello! I'm your AI assistant. Ask me for jokes, quotes, sustainability tips, or just chat with me!`,
          emoji: '🤖'
        };
      }
      else if (msg.includes('help') || msg.includes('what can you do') || msg.includes('capabilities')) {
        return {
          text: `🎯 I can help you with:\n\n• Tell jokes 😄\n• Share inspirational quotes 📖\n• Give eco-friendly advice 🌱\n• Answer general questions 💬\n• Provide sustainability tips 🌍\n\nJust ask me anything!`,
          emoji: '🆘'
        };
      }
      else if (msg.includes('thank') || msg.includes('thanks') || msg.includes('appreciate')) {
        return {
          text: `🙏 You're very welcome! Happy to help you! Remember to stay green and eco-friendly! 🌿\n\nAnything else I can assist you with?`,
          emoji: '💚'
        };
      }
      else if (msg.includes('bye') || msg.includes('goodbye') || msg.includes('see you')) {
        return {
          text: `👋 Goodbye! Stay green and have a great day! Come back anytime you need assistance. 🌿`,
          emoji: '💚'
        };
      }
      else {
        return {
          text: `🤔 That's an interesting question! Here's something to think about: "${quote}"\n\n💡 Also, here's a joke for you: ${joke}\n\nWhat else would you like to know? I can help with jokes, quotes, sustainability tips, and more!`,
          emoji: '💭'
        };
      }
    } catch (error) {
      return {
        text: `🌿 I'm here to help! Tell me more about "${userMessage.substring(0, 50)}". I can share jokes, quotes, or sustainability tips!`,
        emoji: '🤖'
      };
    }
  };

  const sendMessage = async () => {
    if (!input.trim()) return;
    
    const userMsg = {
      id: Date.now(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    
    const response = await getAIResponse(input);
    
    const assistantMsg = {
      id: Date.now() + 1,
      role: 'assistant',
      content: response.text,
      emoji: response.emoji,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, assistantMsg]);
    setLoading(false);
    
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: Date.now(),
        role: 'assistant',
        content: '✨ Chat cleared! How can I help you today? Ask me for jokes, quotes, or sustainability tips!',
        timestamp: new Date()
      }
    ]);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div className="chat-header-content">
          <div className="chat-icon">🤖</div>
          <div>
            <h2 className="chat-title">AI Assistant</h2>
            <p className="chat-status">Online • Ready to help</p>
          </div>
        </div>
        <button onClick={clearChat} className="clear-chat-btn">
          🗑️ Clear Chat
        </button>
      </div>

      <div className="chat-messages-area">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`message-wrapper ${msg.role === 'user' ? 'user-message-wrapper' : 'ai-message-wrapper'}`}
          >
            <div className="message-avatar">
              {msg.role === 'user' ? '👤' : '🤖'}
            </div>
            <div className={`message-bubble ${msg.role === 'user' ? 'user-bubble' : 'ai-bubble'}`}>
              {msg.emoji && <span className="message-emoji">{msg.emoji}</span>}
              <div className="message-content">
                {msg.content.split('\n').map((line, i) => (
                  <React.Fragment key={i}>
                    {line}
                    {i < msg.content.split('\n').length - 1 && <br />}
                  </React.Fragment>
                ))}
              </div>
              <div className="message-time">
                {msg.timestamp.toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}
        
        {loading && (
          <div className="message-wrapper ai-message-wrapper">
            <div className="message-avatar">🤖</div>
            <div className="message-bubble ai-bubble">
              <div className="typing-indicator">
                <span>.</span><span>.</span><span>.</span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area">
        <div className="input-wrapper">
          <textarea
            ref={inputRef}
            className="chat-input"
            placeholder="Type your message here... (Press Enter to send)"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            rows="1"
          />
          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            className="send-btn"
          >
            📤 Send
          </button>
        </div>
        
        <div className="suggestions">
          <button onClick={() => setInput("Tell me a joke")} className="suggestion-btn">
            😂 Joke
          </button>
          <button onClick={() => setInput("Give me a quote")} className="suggestion-btn">
            📖 Quote
          </button>
          <button onClick={() => setInput("Sustainability tips")} className="suggestion-btn">
            🌱 Green Tips
          </button>
          <button onClick={() => setInput("What can you do?")} className="suggestion-btn">
            🎯 Help
          </button>
          <button onClick={() => setInput("Say goodbye")} className="suggestion-btn">
            👋 Bye
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChatBot;