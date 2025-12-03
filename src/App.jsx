import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { useGemini } from './hooks/useGemini';
import './App.css';

function App() {
  const { messages, loading, error, sendMessage } = useGemini();
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage(input);
    setInput('');
  };

  return (
    <div className="chat-container">
      <header>
        <h1>🤖 Mini Chatbot</h1>
      </header>

      <div className="messages-list">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.role}`}>
            <div className="message-content">
              <ReactMarkdown>{msg.text}</ReactMarkdown>
            </div>
          </div>
        ))}

        {loading && <div className="message model">Bot yazıyor...</div>}
        {error && <div className="error">{error}</div>}
      </div>

      <div className="input-area">
        <input
          type="text"
          value={input}
          placeholder="Bir şeyler sor..."
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <button onClick={handleSend} disabled={loading}>
          Gönder
        </button>
      </div>
    </div>
  );
}

export default App;
