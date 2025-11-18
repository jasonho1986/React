import { useState, useEffect } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react'; // Ensure this is imported

// A simple recursive component to display comments and replies (kept external for clarity)
const Comment = ({ comment, likeComment, setReplyingTo }) => (
  <div style={{ margin: '10px', padding: '10px', border: '1px solid #ccc' }}>
    <p><strong>{comment.author}</strong>: {comment.content}</p>
    <p>Likes: {comment.likes} | <button onClick={() => likeComment(comment.id)}>Like</button> | <button onClick={() => setReplyingTo(comment.id)}>Reply</button></p>
    {comment.replies.length > 0 && (
      <div style={{ marginLeft: '20px', borderLeft: '2px solid #eee' }}>
        {comment.replies.map(reply => (
          <Comment key={reply.id} comment={reply} likeComment={likeComment} setReplyingTo={setReplyingTo} />
        ))}
      </div>
    )}
  </div>
);

function CommentsSystem() {
  // --- State Declarations ---
  const [isLoading, setIsLoading] = useState(true); // New state for loading
  const [comments, setComments] = useState([
    // ... (Your initial comments array)
    {
      id: 1,
      author: 'John Doe',
      content: 'This is a great post!',
      timestamp: new Date('2024-01-15T10:30:00'),
      likes: 5,
      replies: [
        {
          id: 2,
          author: 'Jane Smith',
          content: 'I totally agree!',
          timestamp: new Date('2024-01-15T11:00:00'),
          likes: 2,
          replies: []
        }
      ]
    },
    {
      id: 3,
      author: 'Bob Wilson',
      content: 'Thanks for sharing this information.',
      timestamp: new Date('2024-01-15T12:00:00'),
      likes: 3,
      replies: []
    }
  ]);

  const [newComment, setNewComment] = useState('');
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyContent, setReplyContent] = useState('');

  // --- Effect for Loading Delay ---
  // Use useEffect to simulate a network call or simply enforce a minimum view time for the Lottie.
  useEffect(() => {
    // Replace the setTimeout with your actual data fetching logic if you were fetching comments.
    // For this example, we'll use a 2-second delay.
    const timer = setTimeout(() => {
      setIsLoading(false); // Set loading to false after the delay/fetch is complete
    }, 2000); // 2000 milliseconds = 2 seconds

    return () => clearTimeout(timer); // Cleanup the timer
  }, []); // Run only once on mount

  // --- Helper Functions (No changes needed here) ---
  const addComment = () => {
    if (newComment.trim()) {
      const comment = {
        id: Date.now(),
        author: 'Current User',
        content: newComment,
        timestamp: new Date(),
        likes: 0,
        replies: []
      };

      setComments(prev => [...prev, comment]);
      setNewComment('');
    }
  };

  const addReply = (parentId) => {
    if (replyContent.trim()) {
      const reply = {
        id: Date.now(),
        author: 'Current User',
        content: replyContent,
        timestamp: new Date(),
        likes: 0,
        replies: []
      };

      const addReplyToComment = (commentsArray) => {
        return commentsArray.map(comment => {
          if (comment.id === parentId) {
            return { ...comment, replies: [...comment.replies, reply] };
          } else if (comment.replies.length > 0) {
            return { ...comment, replies: addReplyToComment(comment.replies) };
          }
          return comment;
        });
      };

      setComments(prev => addReplyToComment(prev));
      setReplyContent('');
      setReplyingTo(null);
    }
  };

  const likeComment = (commentId) => {
    const updateLikes = (commentsArray) => {
      return commentsArray.map(comment => {
        if (comment.id === commentId) {
          return { ...comment, likes: comment.likes + 1 };
        } else if (comment.replies.length > 0) {
          return { ...comment, replies: updateLikes(comment.replies) };
        }
        return comment;
      });
    };

    setComments(prev => updateLikes(prev));
  };


  // --- Conditional Render (JSX) ---

  // 1. Show Lottie and Loading text while isLoading is true
  if (isLoading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '300px' }}>
        <DotLottieReact
          src="https://lottie.host/95334178-7fab-4c96-a3ba-5948734c0cf0/a0uBzOPfoq.json"
          loop
          autoplay
          style={{ width: "150px", height: "150px" }}
        />
        <p>Loading Comments...</p>
      </div>
    );
  }

  // 2. Show the full comments system once isLoading is false
  return (
    <div>
      <h2>Comments</h2>
      {/* Input area for new comment */}
      <textarea
        value={newComment}
        onChange={(e) => setNewComment(e.target.value)}
        placeholder="Write a new comment..."
      />
      <button onClick={addComment}>Submit Comment</button>

      {/* Placeholder for Reply Input, only visible when replyingTo is set */}
      {replyingTo && (
        <div>
          <h4>Replying to comment ID: {replyingTo}</h4>
          <textarea
            value={replyContent}
            onChange={(e) => setReplyContent(e.target.value)}
            placeholder="Write your reply..."
          />
          <button onClick={() => addReply(replyingTo)}>Submit Reply</button>
          <button onClick={() => setReplyingTo(null)}>Cancel</button>
        </div>
      )}

      {/* Placeholder for displaying comments */}
      <div>
        {comments.map(comment => (
          <Comment key={comment.id} comment={comment} likeComment={likeComment} setReplyingTo={setReplyingTo} />
        ))}
      </div>
    </div>
  );
}

export default CommentsSystem;