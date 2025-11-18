import React, { useState, useEffect, useRef } from 'react';
import './ChatSimulator.css'; // Assuming you'll create a simple CSS file

// --- Helper Functions ---

// Function to generate a random simulated message
const generateMessage = (id) => {
  const messages = [
    "Hey Bay, Watcha doing?",
    "Send me picture plz?",
    "WTH!!, Screw u !.",
    "lol.",
    "wooohooooo",
    "Just a quick test message.",
  ];
  const randomText = messages[Math.floor(Math.random() * messages.length)];
  return {
    id: id,
    text: randomText,
    sender: 'Simulated User',
    timestamp: new Date().toLocaleTimeString(),
  };
};

// --- Main Component ---

const ChatSimulator = () => {
  // State for the list of messages
  const [messages, setMessages] = useState([]);
  // State for the online/offline status
  const [isOnline, setIsOnline] = useState(true);
  // State for the typing indicator
  const [isTyping, setIsTyping] = useState(false);
  
  // Ref for the chat container to handle auto-scrolling
  const chatBottomRef = useRef(null);

  // --- Requirement: Auto-generate messages every few seconds (and cleanup on unmount) ---
  useEffect(() => {
    let messageInterval;
    let messageCounter = 0; // Simple counter for unique message IDs
    
    // Function to generate a message and set up the typing sequence
    const startSimulatedSequence = () => {
      // 1. Show typing indicator briefly
      setIsTyping(true);
      
      // 2. Set a timeout for the message to 'arrive' after the 'typing' pause
      const typingTimeout = setTimeout(() => {
        setIsTyping(false); // Hide typing indicator
        messageCounter++;
        const newMessage = generateMessage(messageCounter);
        
        // Add the new message to the list
        setMessages((prevMessages) => [...prevMessages, newMessage]);
      }, 1500); // Wait 1.5 seconds for the typing effect

      // Clean up the timeout if the component unmounts during the typing phase
      return typingTimeout;
    };
    
    // Start the interval for the message sequence
    messageInterval = setInterval(() => {
      // Clear the previous timeout if it exists (for a clean restart of the sequence)
      const timeoutId = startSimulatedSequence();
      
      // We don't need to manually clear timeoutId here, 
      // but we do need to clean up the messageInterval
    }, 5000); // Repeat every 5 seconds (5000ms)

    // --- Requirement: Clean up intervals on unmount ---
    return () => {
      clearInterval(messageInterval);
    };
  }, []);

  // --- Requirement: Scroll to bottom when new messages arrive ---
  useEffect(() => {
    if (chatBottomRef.current) {
      // Smoothly scroll the element into view
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]); // Dependency array: run this effect whenever 'messages' changes

  // --- Requirement: Handle online/offline status (simulated toggle) ---
  const toggleStatus = () => {
    setIsOnline(!isOnline);
    // Cleanup typing indicator if status goes offline
    if (isOnline) {
      setIsTyping(false);
    }
  };

  // --- Rendered Component ---
  return (
    <div className="chat-container">
      <header className={`chat-header ${isOnline ? 'online' : 'offline'}`}>
        <div className="status-indicator" onClick={toggleStatus}>
          <span className={`dot ${isOnline ? 'online' : 'offline'}`}></span>
          <span className="status-text">
            Naughty Bunny is {isOnline ? 'Online' : 'Offline'}
          </span>
        </div>
      </header>

      <main className="chat-messages">
        {messages.map((msg) => (
          <div key={msg.id} className="message received">
            <div className="message-content">
              <p>{msg.text}</p>
              <span className="message-time">{msg.timestamp}</span>
            </div>
          </div>
        ))}
        
        {/* --- Requirement: Typing indicators with cleanup --- */}
        {isTyping && isOnline && (
          <div className="typing-indicator">
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
            <span>Simulated User is typing...</span>
          </div>
        )}
        
        {/* Element to scroll into view */}
        <div ref={chatBottomRef} />
      </main>

      <footer className="chat-footer">
        <input type="text" placeholder="Type a message..." disabled={!isOnline} />
        <button disabled={!isOnline}>Send</button>
      </footer>
    </div>
  );
};

export default ChatSimulator;