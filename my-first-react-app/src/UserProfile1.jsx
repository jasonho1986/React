import { useState, useEffect } from 'react';

// --- Mock Data Setup (Moved outside for reusability/clarity) ---
const mockUsers = {
  1: { id: 1, name: 'John Doe', email: 'john@example.com', avatar: '1.jpg' },
  2: { id: 2, name: 'Jane Smith', email: 'jane@example.com', avatar: '2.jpg' }
};

const mockPosts = {
  1: [
    { id: 1, title: 'My First Post!', content: 'Hello world!', date: '2024-01-15' },
    { id: 2, title: 'React Tips', content: 'useEffect is powerful!', date: '2024-01-16' }
  ],
  2: [
    { id: 3, title: 'Javascript Tricks', content: 'Meow Meow meowww!', date: '2024-01-17' }
  ]
};

// ===============================================
// 1. Core Data Fetching Component (Original UserProfile1)
// ===============================================
function UserProfile({ userId }) { // Renamed to UserProfile for clarity
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState({
    user: false,
    posts: false
  });
  const [error, setError] = useState({
    user: null,
    posts: null
  });

  // ==============================
  // 1. Fetch User Data
  // ==============================
  useEffect(() => {
    if (!userId) {
      setUser(null);
      // Clear posts as well if user becomes null
      setPosts([]);
      return;
    }

    const abortController = new AbortController();

    const fetchUser = async () => {
      setLoading(prev => ({ ...prev, user: true }));
      setError(prev => ({ ...prev, user: null }));

      try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Use standard fetch URL
        const response = await fetch(`/api/users/${userId}`, {
          signal: abortController.signal
        });

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const userData = await response.json();
        setUser(userData);
      } catch (err) {
        if (err.name !== 'AbortError') {
          // Only set error if it's not a cleanup-related abort
          setError(prev => ({ ...prev, user: err.message }));
        }
      } finally {
        // Only set loading to false if fetch was not aborted
        if (!abortController.signal.aborted) {
          setLoading(prev => ({ ...prev, user: false }));
        }
      }
    };

    fetchUser();

    // Cleanup function: abort any pending fetch request
    return () => {
      abortController.abort();
    };

  }, [userId]);

  // ==============================
  // 2. Fetch User Posts (depends on 'user' state)
  // ==============================
  useEffect(() => {
    // Only fetch posts if user data is successfully loaded
    // Check for user.id to ensure the user object has a valid ID for the API call
    if (!user || !user.id) {
      setPosts([]);
      return;
    }

    const abortController = new AbortController();

    const fetchPosts = async () => {
      setLoading(prev => ({ ...prev, posts: true }));
      setError(prev => ({ ...prev, posts: null }));

      try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 800));

        // Use user.id for the API call
        const response = await fetch(`/api/users/${user.id}/posts`, {
          signal: abortController.signal
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch posts: ${response.status}`);
        }

        const postsData = await response.json();
        setPosts(postsData);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(prev => ({ ...prev, posts: err.message }));
        }
      } finally {
        // Only set loading to false if fetch was not aborted
        if (!abortController.signal.aborted) {
          setLoading(prev => ({ ...prev, posts: false }));
        }
      }
    };

    fetchPosts();

    // Cleanup function: abort any pending fetch request
    return () => {
      abortController.abort();
    };

  }, [user]); // Rerun when 'user' state changes (i.e., when user data is fetched)

  // ==============================
  // 3. Update Page Title
  // ==============================
  useEffect(() => {
    if (user) {
      document.title = `Profile: ${user.name}`;
    } else {
      document.title = 'User Profile';
    }

    // Cleanup function: reset the page title when the component unmounts
    return () => {
      document.title = 'React App';
    };
  }, [user]);

  // ==============================
  // 4. Mock API Setup (for demonstration) - IMPORTANT: Corrected URL matching logic
  // ==============================
  // This useEffect is kept in the UserProfile component for this integrated example,
  // but in a real app, mock setup should be outside the component rendering cycle.
  useEffect(() => {
    const originalFetch = window.fetch;
    window.fetch = async (url, options) => {
      if (options?.signal?.aborted) {
        // Simulate throwing AbortError if the fetch was aborted
        const err = new Error('AbortError');
        err.name = 'AbortError';
        throw err;
      }

      // Regex to match URLs like /api/users/1 or /api/users/2/posts
      const userMatch = url.match(/\/api\/users\/(\d+)/);
      const isPostsFetch = url.endsWith('/posts');

      if (userMatch) {
        const currentUserId = userMatch[1];

        // 1. Mock User Fetch: Matches /api/users/1 (and NOT /api/users/1/posts)
        if (!isPostsFetch) {
          const user = mockUsers[currentUserId];
          if (user) {
            return {
              ok: true,
              json: async () => user,
              status: 200
            };
          } else {
            return { ok: false, status: 404, json: async () => ({ message: 'User not found' }) };
          }
        }

        // 2. Mock Posts Fetch: Matches /api/users/1/posts
        if (isPostsFetch) {
          const posts = mockPosts[currentUserId] || [];

          return {
            ok: true,
            json: async () => posts,
            status: 200
          };
        }
      }

      // Fallback to original fetch for other requests
      return originalFetch(url, options);
    };

    // Cleanup: restore original fetch function
    return () => {
      window.fetch = originalFetch;
    };

  }, []); // Empty dependency array means this runs only once on mount


  // ==============================
  // 5. Render Logic
  // ==============================

  if (!userId) {
    return (
      <div className="user-profile">
        <p>Please select a user to view their profile.</p>
      </div>
    );
  }

  return (
    <div className="user-profile">
      <div className="user-section">
        <h2>User Profile (ID: {userId})</h2>

        {loading.user && <div className="loading">Loading user...</div>}

        {error.user && (
          <div className="error">
            Error loading user: **{error.user}**
          </div>
        )}

        {user && !loading.user && (
          <div className="user-info">
            <img src={user.avatar} alt={user.name} />
            <h5>{user.name}</h5>
            <p>{user.email}</p>
          </div>
        )}
      </div>

      <hr />

      <div className="posts-section">
        <h3>User Posts</h3>

        {/* Only show loading posts if user data is available (avoids flashing loader on initial load) */}
        {user && loading.posts && <div className="loading">Loading posts...</div>}

        {error.posts && (
          <div className="error">
            Error loading posts: **{error.posts}**
          </div>
        )}

        {posts.length > 0 && !loading.posts && (
          <div className="posts-list">
            {posts.map((post) => (
              <div key={post.id} className="post-card">
                <h4>{post.title}</h4>
                <p>{post.content}</p>
                <small>{post.date}</small>
              </div>
            ))}
          </div>
        )}

        {/* Show 'No posts' message only when loading is complete, no error, and a user is present */}
        {posts.length === 0 && !loading.posts && !error.posts && user && (
          <p>No posts found for this user.</p>
        )}
      </div>
    </div>
  );
}

// ===============================================
// 2. Application Wrapper Component (Replaces the second UserProfile1)
// ===============================================
function UserProfileApp() { // Renamed the outer component to UserProfileApp
  const [selectedUserId, setSelectedUserId] = useState(null); // Define state for selected user ID

  return(
    <div style={{ padding: '20px', border: '1px solid #ccc' }}>
      <h2>Example 3: Data Fetching with Loading States</h2>
      <h3>Select a User</h3>
      <div style={{ display: "flex", gap: "10px" }}>
        {Object.values(mockUsers).map((user) => (
          <button
            key={user.id}
            onClick={() => setSelectedUserId(user.id)}
            style={{ fontWeight: selectedUserId === user.id ? 'bold' : 'normal' }}
          >
            {user.name} (ID: {user.id})
          </button>
        ))}
        <button onClick={() => setSelectedUserId(999)}>
            Unknown User (ID: 999)
        </button>
        <button onClick={() => setSelectedUserId(null)}>
            Clear Selection
        </button>
      </div>
      <hr />
      {/* Pass the state to the data-fetching component */}
      <UserProfile userId={selectedUserId} /> 
    </div>
  );
}

export default UserProfileApp;