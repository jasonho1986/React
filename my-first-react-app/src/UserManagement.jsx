// import React, { useState, useCallback, useEffect } from 'react'; // 1. Added 'React' and 'useEffect' import

// function UserManagement() {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState({
//     fetch: false,
//     create: false,
//     update: false,
//     delete: false,
//   });

//   const [error, setError] = useState(null);
//   const [newUser, setNewUser] = useState({ name: "", email: "", role: 'user' });
//   const [editingUser, setEditingUser] = useState(null);

//   // Mock API base URL (JSONPlaceholder's users endpoint is usually /users)
//   const API_BASE = 'https://jsonplaceholder.typicode.com';

//   // --- Utility Function ---

//   // Generic API call function
//   const apiCall = useCallback(async (endpoint, options = {}) => {
//     const url = `${API_BASE}/${endpoint}`;
//     const config = {
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       ...options
//     };

//     const response = await fetch(url, config);

//     if (!response.ok) {
//       // Attempt to read error message from body if available
//       let errorBody = await response.text();
//       try {
//         errorBody = JSON.parse(errorBody);
//       } catch {
//         // Not a JSON error body
//       }

//       const errorMessage = typeof errorBody === 'object' && errorBody !== null && 'message' in errorBody
//         ? errorBody.message
//         : response.statusText;

//       throw new Error(`API Error: ${response.status} (${errorMessage})`);
//     }

//     // JSONPlaceholder /users endpoints return an array of objects
//     // For delete, it often returns an empty object or status 204 (No Content), so handle accordingly.
//     if (options.method === 'DELETE' || response.status === 204) {
//       return null;
//     }

//     return response.json();
//   }, [API_BASE]); // Use useCallback for optimization and API_BASE dependency

//   // --- CRUD Operations ---

//   // Fetch all users
//   const fetchUsers = useCallback(async () => {
//     setLoading(prev => ({ ...prev, fetch: true }));
//     setError(null);

//     try {
//       // JSONPlaceholder is used here, which returns posts/todos/users (mock data)
//       // The mock data doesn't have a 'role' field, but we can map one in for consistency
//       const userData = await apiCall('/users');
//       // Adding a default 'role' for the mock data consistency
//       const usersWithRole = userData.map(user => ({
//         ...user,
//         role: user.id % 3 === 0 ? 'admin' : 'user', // simple mock role assignment
//       }));
//       setUsers(usersWithRole);
//     } catch (err) {
//       setError(`Failed to fetch users: ${err.message}`);
//     } finally {
//       setLoading(prev => ({ ...prev, fetch: false }));
//     }
//   }, [apiCall]);

//   // Create new user
//   const createUser = useCallback(async (userData) => {
//     setLoading(prev => ({ ...prev, create: true }));
//     setError(null);

//     try {
//       // JSONPlaceholder simulates creation (returns the posted object + 'id: 101'), but doesn't persist.
//       const newUserResponse = await apiCall('/users', {
//         method: 'POST',
//         body: JSON.stringify(userData)
//       });

//       // We'll use the ID returned by the API call, falling back to Date.now() if necessary.
//       const userToAdd = {
//         ...userData,
//         id: newUserResponse.id || Date.now(),
//         // JSONPlaceholder response for POST is: { name: "...", email: "...", role: "...", id: 101 }
//         // We'll trust the name/email/role from our input for a consistent state update
//       };

//       setUsers(prev => [...prev, userToAdd]);
//       setNewUser({ name: '', email: '', role: 'user' }); // Clear form

//       return userToAdd;
//     } catch (err) {
//       setError(`Failed to create user: ${err.message}`);
//       // Re-throw to allow component-level handling if needed (e.g., stopping a form spinner)
//       throw err;
//     } finally {
//       setLoading(prev => ({ ...prev, create: false }));
//     }
//   }, [apiCall]);

//   // Update user
//   const updateUser = useCallback(async (userId, userData) => {
//     setLoading(prev => ({ ...prev, update: true }));
//     setError(null);

//     try {
//       // JSONPlaceholder simulates update (returns the PUT object)
//       await apiCall(`/users/${userId}`, {
//         method: 'PUT',
//         body: JSON.stringify(userData)
//       });

//       // Update local state with the new data
//       setUsers(prev => prev.map(user =>
//         user.id === userId ? { ...user, ...userData } : user
//       ));
//       setEditingUser(null); // Clear editing state

//     } catch (err) {
//       setError(`Failed to update user ID ${userId}: ${err.message}`);
//       throw err;
//     } finally {
//       setLoading(prev => ({ ...prev, update: false }));
//     }
//   }, [apiCall]);

//   // Delete user (was missing)
//   const deleteUser = useCallback(async (userId) => {
//     setLoading(prev => ({ ...prev, delete: true }));
//     setError(null);

//     try {
//       // JSONPlaceholder simulates delete (returns 200 OK with empty object or 204 No Content)
//       await apiCall(`/users/${userId}`, {
//         method: 'DELETE',
//       });

//       // Filter the deleted user out of the local state
//       setUsers(prev => prev.filter(user => user.id !== userId));

//     } catch (err) {
//       setError(`Failed to delete user ID ${userId}: ${err.message}`);
//       throw err;
//     } finally {
//       setLoading(prev => ({ ...prev, delete: false }));
//     }
//   }, [apiCall]);

//   // --- Effects and Handlers ---

//   // Load users on component mount
//   useEffect(() => {
//     fetchUsers();
//   }, [fetchUsers]); // Dependency array: fetchUsers is a dependency since it's defined outside

//   const handleCreateSubmit = async (e) => {
//     e.preventDefault();

//     if (!newUser.name || !newUser.email) {
//       setError('Name and email are required for creation.');
//       return;
//     }

//     try {
//       await createUser(newUser);
//     } catch (err) {
//       // Error already set in createUser, but we catch to prevent unhandled promise rejection
//       console.error('Create user submission failed:', err);
//     }
//   };

//   const handleUpdateSubmit = async (e) => {
//     e.preventDefault();

//     if (!editingUser.name || !editingUser.email) {
//       setError('Name and email are required for update.');
//       return;
//     }

//     try {
//       // Only send the necessary update fields
//       const { id, name, email, role } = editingUser;
//       await updateUser(id, { name, email, role });
//     } catch (err) {
//       console.error('Update user submission failed:', err);
//     }
//   };

//   const handleDeleteClick = async (userId) => {
//     if (window.confirm('Are you sure you want to delete this user?')) {
//       try {
//         await deleteUser(userId);
//       } catch (err) {
//         console.error('Delete user failed:', err);
//       }
//     }
//   };

//   // --- Render (Missing in original code) ---

//   return (
//     <div className="user-management-container" style={{ padding: '20px', maxWidth: '800px', margin: 'auto' }}>
//       <h1>User Management System</h1>
//       {error && <div style={{ color: 'red', border: '1px solid red', padding: '10px', marginBottom: '15px' }}>Error: {error}</div>}

//       {/* --- Create User Form --- */}
//       <div style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '20px' }}>
//         <h2>Create New User</h2>
//         <form onSubmit={handleCreateSubmit} style={{ display: 'flex', gap: '10px' }}>
//           <input
//             type="text"
//             placeholder="Name"
//             value={newUser.name}
//             onChange={(e) => setNewUser(prev => ({ ...prev, name: e.target.value }))}
//             disabled={loading.create}
//             required
//           />
//           <input
//             type="email"
//             placeholder="Email"
//             value={newUser.email}
//             onChange={(e) => setNewUser(prev => ({ ...prev, email: e.target.value }))}
//             disabled={loading.create}
//             required
//           />
//           <select
//             value={newUser.role}
//             onChange={(e) => setNewUser(prev => ({ ...prev, role: e.target.value }))}
//             disabled={loading.create}
//           >
//             <option value="user">User</option>
//             <option value="admin">Admin</option>
//           </select>
//           <button type="submit" disabled={loading.create}>
//             {loading.create ? 'Creating...' : 'Create User'}
//           </button>
//         </form>
//       </div>

//       {/* --- Users List --- */}
//       <h2>User List ({users.length})</h2>
//       {loading.fetch ? (
//         <p>Loading users...</p>
//       ) : (
//         <table style={{ width: '100%', borderCollapse: 'collapse' }}>
//           <thead>
//             <tr style={{ background: '#f0f0f0' }}>
//               <th style={{ border: '1px solid #ccc', padding: '8px' }}>ID</th>
//               <th style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'left' }}>Name</th>
//               <th style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'left' }}>Email</th>
//               <th style={{ border: '1px solid #ccc', padding: '8px' }}>Role</th>
//               <th style={{ border: '1px solid #ccc', padding: '8px' }}>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {users.map((user) => (
//               <React.Fragment key={user.id}>
//                 {editingUser && editingUser.id === user.id ? (
//                   // --- Editing Row ---
//                   <tr>
//                     <td style={{ border: '1px solid #ccc', padding: '8px' }}>{user.id}</td>
//                     <td style={{ border: '1px solid #ccc', padding: '8px' }}>
//                       <input
//                         type="text"
//                         value={editingUser.name}
//                         onChange={(e) => setEditingUser(prev => ({ ...prev, name: e.target.value }))}
//                         disabled={loading.update}
//                       />
//                     </td>
//                     <td style={{ border: '1px solid #ccc', padding: '8px' }}>
//                       <input
//                         type="email"
//                         value={editingUser.email}
//                         onChange={(e) => setEditingUser(prev => ({ ...prev, email: e.target.value }))}
//                         disabled={loading.update}
//                       />
//                     </td>
//                     <td style={{ border: '1px solid #ccc', padding: '8px' }}>
//                       <select
//                         value={editingUser.role}
//                         onChange={(e) => setEditingUser(prev => ({ ...prev, role: e.target.value }))}
//                         disabled={loading.update}
//                       >
//                         <option value="user">User</option>
//                         <option value="admin">Admin</option>
//                       </select>
//                     </td>
//                     <td style={{ border: '1px solid #ccc', padding: '8px' }}>
//                       <button onClick={handleUpdateSubmit} disabled={loading.update} style={{ marginRight: '5px' }}>
//                         {loading.update ? 'Saving...' : 'Save'}
//                       </button>
//                       <button onClick={() => setEditingUser(null)} disabled={loading.update}>
//                         Cancel
//                       </button>
//                     </td>
//                   </tr>
//                 ) : (
//                   // --- Display Row ---
//                   <tr>
//                     <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>{user.id}</td>
//                     <td style={{ border: '1px solid #ccc', padding: '8px' }}>{user.name}</td>
//                     <td style={{ border: '1px solid #ccc', padding: '8px' }}>{user.email}</td>
//                     <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>{user.role}</td>
//                     <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>
//                       <button onClick={() => setEditingUser(user)} style={{ marginRight: '5px' }} disabled={loading.delete}>
//                         Edit
//                       </button>
//                       <button onClick={() => handleDeleteClick(user.id)} disabled={loading.delete || loading.fetch || loading.create || loading.update}>
//                         {loading.delete ? 'Deleting...' : 'Delete'}
//                       </button>
//                     </td>
//                   </tr>
//                 )}
//               </React.Fragment>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// }

// export default UserManagement;



/* ----------------------------- */

import React, { useState, useCallback, useEffect } from 'react';

// ----------------------------------------------------------------------
// 🚨 IMPORTANT MOCKING NOTES 🚨
//
// 1. **Local JSON Fetch:** The GET/Read operation is updated to fetch
//    '/api/users.json' from your server's /public folder.
// 2. **CUD Operations:** POST, PUT, and DELETE cannot modify a static
//    file on the server from the client-side. The apiCall function
//    is updated to ONLY use the local file for GET. For CUD, it will
//    now just print a success message to the console and return mock data,
//    as if the API call succeeded, but the local state will be updated.
// ----------------------------------------------------------------------

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState({
    fetch: false,
    create: false,
    update: false,
    delete: false,
  });

  const [error, setError] = useState(null);
  const [newUser, setNewUser] = useState({ name: "", email: "", role: 'user' });
  const [editingUser, setEditingUser] = useState(null);

  // --- Configuration ---
  // The path to your local JSON file in the public folder
  const LOCAL_JSON_PATH = '/api/users.json';
  // Use a constant for mocking delay
  const MOCK_DELAY = 500; // milliseconds

  // --- Utility Function ---

  // Generic API call function
  const apiCall = useCallback(async (endpoint, options = {}) => {
    // Determine the action type
    const method = options.method || 'GET';
    const isLocalFetch = method === 'GET';

    setError(null); // Clear previous error

    // --- READ/FETCH Operation (Local File) ---
    if (isLocalFetch) {
      console.log(`[MOCK] Fetching data from local path: ${LOCAL_JSON_PATH}`);
      const url = LOCAL_JSON_PATH;

      try {
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`Failed to load local file: ${response.status} ${response.statusText}. Make sure ${url} exists in your public folder.`);
        }

        return response.json();
      } catch (err) {
        console.error(`Local file fetch failed: ${err.message}`);
        throw new Error(`Local file fetch failed: ${err.message}`);
      }
    }

    // --- CUD Operations (Frontend Mock) ---
    // Simulate latency for CUD operations
    await new Promise(resolve => setTimeout(resolve, MOCK_DELAY));

    const userData = options.body ? JSON.parse(options.body) : {};

    if (method === 'POST') {
      console.log('POST (Create) success with data:', userData);
      // Mock the response data structure, including a new ID
      const newId = Date.now(); // Simple unique ID mock
      return { ...userData, id: newId };
    }

    if (method === 'PUT') {
      console.log(`imulating PUT (Update) success for user ID: ${endpoint.split('/').pop()}`);
      // In a real scenario, this returns the updated object. For mock, we trust the input.
      return { ...userData };
    }

    if (method === 'DELETE') {
      console.log(`Simulating DELETE success for user ID: ${endpoint.split('/').pop()}`);
      return null; // Standard for a successful delete
    }

    // Fallback for other methods
    throw new Error(`Unsupported method or endpoint for local file mock: ${method} ${endpoint}`);
  }, [LOCAL_JSON_PATH]);

  // --- CRUD Operations ---

  // Fetch all users
  const fetchUsers = useCallback(async () => {
    setLoading(prev => ({ ...prev, fetch: true }));
    setError(null);

    try {
      // API call now points to the local JSON path via the updated apiCall logic
      const userData = await apiCall(); // No endpoint needed for local file fetch

      // Adding a default 'role' for consistency if your JSON doesn't have it
      const usersWithRole = userData.map(user => ({
        ...user,
        role: user.role || (user.id % 3 === 0 ? 'admin' : 'user'), // Use existing role or assign mock one
      }));
      setUsers(usersWithRole);
    } catch (err) {
      setError(`Failed to fetch users: ${err.message}`);
    } finally {
      setLoading(prev => ({ ...prev, fetch: false }));
    }
  }, [apiCall]);

  // Create new user (CUD is now a frontend-only mock)
  const createUser = useCallback(async (userData) => {
    setLoading(prev => ({ ...prev, create: true }));
    setError(null);

    try {
      // apiCall now performs the mock operation and returns the mock new user object
      const newUserResponse = await apiCall('/users', { // Endpoint used for mock logging
        method: 'POST',
        body: JSON.stringify(userData)
      });

      const userToAdd = {
        ...userData,
        id: newUserResponse.id, // Use the mock ID from the apiCall
      };

      setUsers(prev => [...prev, userToAdd]);
      setNewUser({ name: '', email: '', role: 'user' }); // Clear form

      return userToAdd;
    } catch (err) {
      setError(`Failed to create user (mock): ${err.message}`);
      throw err;
    } finally {
      setLoading(prev => ({ ...prev, create: false }));
    }
  }, [apiCall]);

  // Update user (CUD is now a frontend-only mock)
  const updateUser = useCallback(async (userId, userData) => {
    setLoading(prev => ({ ...prev, update: true }));
    setError(null);

    try {
      // apiCall performs the mock operation
      await apiCall(`/users/${userId}`, {
        method: 'PUT',
        body: JSON.stringify(userData)
      });

      // Update local state with the new data
      setUsers(prev => prev.map(user =>
        user.id === userId ? { ...user, ...userData } : user
      ));
      setEditingUser(null); // Clear editing state

    } catch (err) {
      setError(`Failed to update user ID ${userId} (mock): ${err.message}`);
      throw err;
    } finally {
      setLoading(prev => ({ ...prev, update: false }));
    }
  }, [apiCall]);

  // Delete user (CUD is now a frontend-only mock)
  const deleteUser = useCallback(async (userId) => {
    setLoading(prev => ({ ...prev, delete: true }));
    setError(null);

    try {
      // apiCall performs the mock operation
      await apiCall(`/users/${userId}`, {
        method: 'DELETE',
      });

      // Filter the deleted user out of the local state
      setUsers(prev => prev.filter(user => user.id !== userId));

    } catch (err) {
      setError(`Failed to delete user ID ${userId} (mock): ${err.message}`);
      throw err;
    } finally {
      setLoading(prev => ({ ...prev, delete: false }));
    }
  }, [apiCall]);

  // --- Effects and Handlers (No change needed here) ---

  // Load users on component mount
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleCreateSubmit = async (e) => {
    e.preventDefault();

    if (!newUser.name || !newUser.email) {
      setError('Name and email are required for creation.');
      return;
    }

    try {
      await createUser(newUser);
    } catch (err) {
      console.error('Create user submission failed:', err);
    }
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();

    if (!editingUser.name || !editingUser.email) {
      setError('Name and email are required for update.');
      return;
    }

    try {
      const { id, name, email, role } = editingUser;
      await updateUser(id, { name, email, role });
    } catch (err) {
      console.error('Update user submission failed:', err);
    }
  };

  const handleDeleteClick = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await deleteUser(userId);
      } catch (err) {
        console.error('Delete user failed:', err);
      }
    }
  };

  // --- Render (No change needed here) ---

  return (
    <div className="user-management-container" style={{ padding: '20px', maxWidth: '800px', margin: 'auto' }}>
      <h1>User Management System💡</h1>
      <p style={{ color: 'orange' }}>**Getting From Local File: **{LOCAL_JSON_PATH}**.</p>
      {error && <div style={{ color: 'red', border: '1px solid red', padding: '10px', marginBottom: '15px' }}>Error: {error}</div>}

      {/* --- Create User Form --- */}
      <div style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '20px' }}>
        <h2>Create New User</h2>
        <form onSubmit={handleCreateSubmit} style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            placeholder="Name"
            value={newUser.name}
            onChange={(e) => setNewUser(prev => ({ ...prev, name: e.target.value }))}
            disabled={loading.create}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={newUser.email}
            onChange={(e) => setNewUser(prev => ({ ...prev, email: e.target.value }))}
            disabled={loading.create}
            required
          />
          <select
            value={newUser.role}
            onChange={(e) => setNewUser(prev => ({ ...prev, role: e.target.value }))}
            disabled={loading.create}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
          <button type="submit" disabled={loading.create}>
            {loading.create ? 'Creating...' : 'Create User'}
          </button>
        </form>
      </div>

      {/* --- Users List --- */}
      <h2>User List ({users.length})</h2>
      {loading.fetch ? (
        <p>Loading users from local file...</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f0f0f0' }}>
              <th style={{ border: '1px solid #ccc', padding: '8px' }}>ID</th>
              <th style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'left' }}>Name</th>
              <th style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'left' }}>Email</th>
              <th style={{ border: '1px solid #ccc', padding: '8px' }}>Role</th>
              <th style={{ border: '1px solid #ccc', padding: '8px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <React.Fragment key={user.id}>
                {editingUser && editingUser.id === user.id ? (
                  // --- Editing Row ---
                  <tr>
                    <td style={{ border: '1px solid #ccc', padding: '8px' }}>{user.id}</td>
                    <td style={{ border: '1px solid #ccc', padding: '8px' }}>
                      <input
                        type="text"
                        value={editingUser.name}
                        onChange={(e) => setEditingUser(prev => ({ ...prev, name: e.target.value }))}
                        disabled={loading.update}
                      />
                    </td>
                    <td style={{ border: '1px solid #ccc', padding: '8px' }}>
                      <input
                        type="email"
                        value={editingUser.email}
                        onChange={(e) => setEditingUser(prev => ({ ...prev, email: e.target.value }))}
                        disabled={loading.update}
                      />
                    </td>
                    <td style={{ border: '1px solid #ccc', padding: '8px' }}>
                      <select
                        value={editingUser.role}
                        onChange={(e) => setEditingUser(prev => ({ ...prev, role: e.target.value }))}
                        disabled={loading.update}
                      >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td style={{ border: '1px solid #ccc', padding: '8px' }}>
                      <button onClick={handleUpdateSubmit} disabled={loading.update} style={{ marginRight: '5px' }}>
                        {loading.update ? 'Saving...' : 'Save (Mock)'}
                      </button>
                      <button onClick={() => setEditingUser(null)} disabled={loading.update}>
                        Cancel
                      </button>
                    </td>
                  </tr>
                ) : (
                  // --- Display Row ---
                  <tr>
                    <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>{user.id}</td>
                    <td style={{ border: '1px solid #ccc', padding: '8px' }}>{user.name}</td>
                    <td style={{ border: '1px solid #ccc', padding: '8px' }}>{user.email}</td>
                    <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>{user.role}</td>
                    <td style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>
                      <button onClick={() => setEditingUser(user)} style={{ marginRight: '5px' }} disabled={loading.delete}>
                        Edit
                      </button>
                      <button onClick={() => handleDeleteClick(user.id)} disabled={loading.delete || loading.fetch || loading.create || loading.update}>
                        {loading.delete ? 'Deleting...' : 'Delete'}
                      </button>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default UserManagement;