import React, { useReducer, useState } from 'react';
import './ChatRoom.css';

// --- State Management Design ---

// 1. Initial State Structure
const initialChatState = {
  // Key: Room ID, Value: Room Data
  rooms: {
    'general': {
      id: 'general',
      name: 'General Chat',
      messages: [
        { id: 1, userId: 'user1', content: 'Welcome to the General Chat!', timestamp: Date.now() - 50000, reactions: {}, repliesTo: null },
        { id: 2, userId: 'user2', content: 'Hey everyone!', timestamp: Date.now() - 40000, reactions: { 'user1': '👍' }, repliesTo: null },
        { id: 3, userId: 'user1', content: 'This is a test message with a reply.', timestamp: Date.now() - 30000, reactions: {}, repliesTo: null },
        { id: 4, userId: 'user2', content: 'Replying to the test message.', timestamp: Date.now() - 20000, reactions: {}, repliesTo: 3 },
      ],
      unreadCount: 0,
    },
    'support': {
      id: 'support',
      name: 'Support Channel',
      messages: [
        { id: 5, userId: 'user3', content: 'I need help with my account.', timestamp: Date.now() - 10000, reactions: {}, repliesTo: null },
      ],
      unreadCount: 1,
    }
  },
  // Key: User ID, Value: Status ('online', 'offline', 'typing')
  userStatuses: {
    'user1': 'online',
    'user2': 'typing',
    'user3': 'offline',
    'currentUser': 'online', // The current user's status
  },
  currentRoomId: 'general',
  nextMessageId: 6,
};

// 2. Reducer Function
function chatReducer(state, action) {
  switch (action.type) {
    case 'SET_CURRENT_ROOM':
      // Reset unread count when switching to a room
      return {
        ...state,
        currentRoomId: action.payload.roomId,
        rooms: {
          ...state.rooms,
          [action.payload.roomId]: {
            ...state.rooms[action.payload.roomId],
            unreadCount: 0,
          },
        },
      };

    case 'SEND_MESSAGE': {
      const { roomId, userId, content, repliesTo } = action.payload;
      const newMessage = {
        id: state.nextMessageId,
        userId,
        content,
        timestamp: Date.now(),
        reactions: {},
        repliesTo: repliesTo || null,
      };

      // Add message to the specified room
      const updatedRooms = {
        ...state.rooms,
        [roomId]: {
          ...state.rooms[roomId],
          messages: [...state.rooms[roomId].messages, newMessage],
        },
      };

      // Increment unread count for all other rooms (simplified: we only have 2 rooms)
      const roomIds = Object.keys(updatedRooms);
      roomIds.forEach(id => {
        if (id !== roomId && id !== state.currentRoomId) {
          updatedRooms[id].unreadCount += 1;
        }
      });

      return {
        ...state,
        rooms: updatedRooms,
        nextMessageId: state.nextMessageId + 1,
      };
    }

    case 'UPDATE_USER_STATUS': {
      const { userId, status } = action.payload;
      return {
        ...state,
        userStatuses: {
          ...state.userStatuses,
          [userId]: status,
        },
      };
    }

    case 'TOGGLE_REACTION': {
      const { roomId, messageId, userId, reaction } = action.payload;
      const room = state.rooms[roomId];
      const messageIndex = room.messages.findIndex(m => m.id === messageId);

      if (messageIndex === -1) return state;

      const message = room.messages[messageIndex];
      const newReactions = { ...message.reactions };

      if (newReactions[userId] === reaction) {
        // User is removing their reaction
        delete newReactions[userId];
      } else {
        // User is adding or changing their reaction
        newReactions[userId] = reaction;
      }

      const updatedMessage = { ...message, reactions: newReactions };
      const updatedMessages = room.messages.map((m, index) =>
        index === messageIndex ? updatedMessage : m
      );

      return {
        ...state,
        rooms: {
          ...state.rooms,
          [roomId]: {
            ...room,
            messages: updatedMessages,
          },
        },
      };
    }

    case 'INCREMENT_UNREAD_COUNT': {
      const { roomId } = action.payload;
      if (roomId === state.currentRoomId) return state; // Don't count for the active room

      return {
        ...state,
        rooms: {
          ...state.rooms,
          [roomId]: {
            ...state.rooms[roomId],
            unreadCount: state.rooms[roomId].unreadCount + 1,
          },
        },
      };
    }

    default:
      return state;
  }
}

// --- Component Implementation ---

// Helper component to display a single message
const Message = React.memo(({ message, allMessages, dispatch, currentRoomId, currentUser }) => {
  const isCurrentUser = message.userId === currentUser;
  const replyToMessage = message.repliesTo ? allMessages.find(m => m.id === message.repliesTo) : null;

  const handleReaction = (reaction) => {
    dispatch({
      type: 'TOGGLE_REACTION',
      payload: {
        roomId: currentRoomId,
        messageId: message.id,
        userId: currentUser,
        reaction,
      }
    });
  };

  const reactionCounts = Object.values(message.reactions).reduce((acc, reaction) => {
    acc[reaction] = (acc[reaction] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className={`message ${isCurrentUser ? 'current-user' : 'other-user'}`}>
      <div className="message-header">
        <span className="message-user">{message.userId}</span>
        <span className="message-timestamp">{new Date(message.timestamp).toLocaleTimeString()}</span>
      </div>
      {replyToMessage && (
        <div className="message-reply-preview">
          Replying to: <em>{replyToMessage.content.substring(0, 30)}...</em>
        </div>
      )}
      <div className="message-content">{message.content}</div>
      <div className="message-footer">
        <div className="message-reactions">
          {Object.entries(reactionCounts).map(([reaction, count]) => (
            <span key={reaction} className="reaction-badge" onClick={() => handleReaction(reaction)}>
              {reaction} {count}
            </span>
          ))}
        </div>
        <div className="message-actions">
          <button onClick={() => handleReaction('👍')}>👍</button>
          <button onClick={() => handleReaction('🐈‍⬛')}>🐈‍⬛</button>
          <button onClick={() => handleReaction('😂')}>😂</button>
          <button onClick={() => handleReaction('↩️')}>Reply</button>
        </div>
      </div>
    </div>
  );
});

// Main Chat Room Component
export default function ChatRoom() {
  const [state, dispatch] = useReducer(chatReducer, initialChatState);
  const [messageInput, setMessageInput] = useState('');
  const [replyingTo, setReplyingTo] = useState(null);

  const currentRoom = state.rooms[state.currentRoomId];
  const currentUser = 'currentUser'; // Hardcoded current user ID for simulation

  // Simulate user typing status update
  const handleMessageInputChange = (e) => {
    setMessageInput(e.target.value);
    // In a real app, this would dispatch an action to update userStatuses with 'typing'
    // dispatch({ type: 'UPDATE_USER_STATUS', payload: { userId: currentUser, status: e.target.value ? 'typing' : 'online' } });
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messageInput.trim()) return;

    dispatch({
      type: 'SEND_MESSAGE',
      payload: {
        roomId: state.currentRoomId,
        userId: currentUser,
        content: messageInput.trim(),
        repliesTo: replyingTo,
      },
    });

    setMessageInput('');
    setReplyingTo(null);

    // Simulate unread count increment for other rooms when a message is sent
    Object.keys(state.rooms).forEach(roomId => {
      if (roomId !== state.currentRoomId) {
        dispatch({ type: 'INCREMENT_UNREAD_COUNT', payload: { roomId } });
      }
    });
  };

  const handleRoomChange = (roomId) => {
    dispatch({ type: 'SET_CURRENT_ROOM', payload: { roomId } });
    setReplyingTo(null);
  };

  const handleReplyClick = (messageId) => {
    setReplyingTo(messageId);
    // Focus on input field
  };

  // Find the message being replied to
  const replyToMessage = replyingTo ? currentRoom.messages.find(m => m.id === replyingTo) : null;

  return (
    <div className="chat-app">
      <aside className="sidebar">
        <h2>Rooms</h2>
        <div className="room-list">
          {Object.values(state.rooms).map(room => (
            <div
              key={room.id}
              className={`room-item ${room.id === state.currentRoomId ? 'active' : ''}`}
              onClick={() => handleRoomChange(room.id)}
            >
              <span>{room.name}</span>
              {room.unreadCount > 0 && <span className="unread-badge">{room.unreadCount}</span>}
            </div>
          ))}
        </div>

        <h2>Users</h2>
        <div className="user-list">
          {Object.entries(state.userStatuses).map(([userId, status]) => (
            <div key={userId} className="user-item">
              <span className={`status-indicator ${status}`}></span>
              <span>{userId} {userId === currentUser ? '(You)' : ''}</span>
              {status === 'typing' && <span className="typing-indicator">...typing</span>}
            </div>
          ))}
        </div>
      </aside>

      <main className="chat-main">
        <header className="chat-header">
          <h1>{currentRoom.name}</h1>
        </header>

        <div className="message-list">
          {currentRoom.messages.map(message => (
            <Message
              key={message.id}
              message={message}
              allMessages={currentRoom.messages}
              dispatch={dispatch}
              currentRoomId={state.currentRoomId}
              currentUser={currentUser}
              onReplyClick={handleReplyClick}
            />
          ))}
        </div>

        <footer className="chat-footer">
          {replyToMessage && (
            <div className="reply-context">
              Replying to <strong>{replyToMessage.userId}</strong>: {replyToMessage.content.substring(0, 50)}...
              <button onClick={() => setReplyingTo(null)}>Cancel</button>
            </div>
          )}
          <form onSubmit={handleSendMessage} className="message-form">
            <input
              type="text"
              value={messageInput}
              onChange={handleMessageInputChange}
              placeholder="Type a message..."
            />
            <button type="submit">Send</button>
          </form>
        </footer>
      </main>
    </div>
  );
}