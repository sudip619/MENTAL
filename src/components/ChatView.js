// frontend/src/components/ChatView.js
import React, { useState, useEffect, useRef } from 'react';
import { makeAuthenticatedRequest } from '../services/api';
import MoodSelector from './MoodSelector';

function ChatView({ showAlert }) {
  const [messages, setMessages] = useState([]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false); // NEW: State to track loading
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]); // MODIFIED: Also scroll when loading indicator appears/disappears

  useEffect(() => {
    if (messages.length === 0) {
        setMessages([
          { role: 'assistant', content: "Hello! I'm your AI Therapist. How can I help you today?" }
        ]);
    }
  }, []);


  const sendMessage = async () => {
    const userMessage = userInput.trim();
    if (!userMessage || isLoading) return; // MODIFIED: Prevent sending while loading

    setIsLoading(true); // NEW: Set loading to true
    setMessages((prevMessages) => [...prevMessages, { role: 'user', content: userMessage }]);
    setUserInput('');

    try {
      const response = await makeAuthenticatedRequest('/chat', 'POST', { message: userMessage });
      const data = await response.json();

      if (response.ok) {
        const botReply = data.reply;
        setMessages((prevMessages) => [...prevMessages, { role: 'assistant', content: botReply }]);
      } else {
        setMessages((prevMessages) => [...prevMessages, { role: 'assistant', content: `Error: ${data.message || 'Failed to get AI response.'}` }]);
        showAlert(data.message || 'Failed to get AI response.', false);
      }
    } catch (error) {
      console.error('Error sending message to AI:', error);
      setMessages((prevMessages) => [...prevMessages, { role: 'assistant', content: `Network Error: ${error.message}` }]);
      showAlert('Network error or failed to get AI response.', false);
    } finally {
      setIsLoading(false); // NEW: Set loading to false after try/catch completes
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  return (
    // Main chat container
    <div className="flex flex-col w-full max-w-md bg-[#16213E] rounded-lg shadow-xl border border-[#00ADB5]/20 h-[600px] overflow-hidden">

      {/* Chat Messages Area */}
      <div className="flex-grow-[4] p-4 overflow-y-auto space-y-4 text-[#E0E0E0]" style={{ minHeight: '0' }}>
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] p-3 rounded-lg shadow-md break-words
                         ${msg.role === 'user'
                            ? 'bg-[#00ADB5] text-white rounded-br-none'
                            : 'bg-gray-700 text-white rounded-bl-none'
                          }`}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {/* NEW: Loading Indicator */}
        {isLoading && (
          <div className="flex justify-start">
            <div className="max-w-[80%] p-3 rounded-lg shadow-md bg-gray-700 text-white rounded-bl-none">
              <span className="inline-block animate-pulse">Typing...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Bottom Section (Input and Mood Selector) */}
      <div className="flex flex-col flex-grow-[1] bg-[#1A1A2E] border-t border-gray-700">
        {/* Input Area */}
        <div className="flex p-4">
          <input
            type="text"
            id="user-input"
            placeholder={isLoading ? "AI is responding..." : "Type a message..."} // MODIFIED: Dynamic placeholder
            className="flex-grow p-3 rounded-l-md bg-gray-700 text-white border border-gray-600
                       focus:outline-none focus:ring-2 focus:ring-[#FF69B4] focus:border-transparent placeholder-gray-400
                       disabled:opacity-50" // MODIFIED: Style for disabled state
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyPress={handleKeyPress}
            autoComplete="off"
            disabled={isLoading} // MODIFIED: Disable input while loading
          />
          <button
            onClick={sendMessage}
            className="bg-[#00ADB5] text-white px-6 py-3 rounded-r-md font-semibold
                       hover:bg-[#FF69B4] transition duration-300 focus:outline-none focus:ring-2 focus:ring-[#FF69B4]
                       disabled:bg-gray-500 disabled:cursor-not-allowed" // MODIFIED: Style for disabled state
            disabled={isLoading} // MODIFIED: Disable button while loading
          >
            Send
          </button>
        </div>

        {/* Mood Selector */}
        <div className="p-1 bg-[#1A1A2E] border-t border-gray-700 flex justify-center items-center flex-shrink-0">
            <MoodSelector showAlert={showAlert} />
        </div>
      </div>
    </div>
  );
}

export default ChatView;