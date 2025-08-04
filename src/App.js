import React, { useState } from 'react';
import axios from 'axios';
import './App.css';


function App() {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return; // Don't send empty messages

    const userMessage = { text: inputMessage, isUser: true };
    setMessages(prev => [...prev, userMessage]);
    setInputMessage(''); // Clear input immediately after sending

    try {
      console.log('Making API call...');
      const response = await axios.post('https://n8n.sourcesage.co/webhook/tourpackage-inquiry', {
        sessionId: 456,
        message: inputMessage
      });
      console.log('API Response:', response.data);

      const botMessage = { text: JSON.stringify(response.data), isUser: false };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.log('API Error:', error.response || error);
      const errorMessage = { text: 'Sorry, there was an error processing your request', isUser: false };
      setMessages(prev => [...prev, errorMessage]);
    }
  };

  return (
    <div className="app">
      <h1 className="title">Welcome to QQ Traveling</h1>
      <div className="chat-container">
        {messages.map((message, index) => (
          <div key={index} className={`message ${message.isUser ? 'user' : 'bot'}`}>
            {message.text}
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="input-form">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder="Type your message..."
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default App;