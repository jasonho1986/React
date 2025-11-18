// import React from 'react';
// import Header from './Header';
// import Sidebar from './Sidebar';
// import MainContent from './MainContent';
// import Footer from './Footer';
// import './Dashboard.css';

// const Dashboard = () => {
//   return (
//     <div className="dashboard-container">
//       <Header userName="Kitty" />
      
//       <div className="dashboard-body">
//         <Sidebar />
        
//         <div className="dashboard-main">
//           <MainContent />
//           <Footer />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;

import { useState } from 'react';
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

function Dashboard() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [notifications, setNotifications] = useState([]);

  const login = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      if (Math.random() > 0.3) { // 70% success rate
        setUser({
          id: 1,
          name: 'John Doe',
          role: 'admin',
          avatar: 'https://via.placeholder.com/50'
        });
        setNotifications([
          { id: 1, message: 'Welcome back!', type: 'success' },
          { id: 2, message: 'You have 3 pending tasks', type: 'info' }
        ]);
      } else {
        throw new Error('Login failed. Please try again.');
      }
    } catch (err) {
      // It's important to cast 'err' to 'Error' or check if it has a 'message' property
      // before trying to access err.message, but for this simulation, we'll assume it's an Error object.
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setNotifications([]);
    setError(null);
  };

  const dismissNotification = (id) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  // The function must return the JSX, and all JSX must be contained within a single root element.
  return (
    <div className="dashboard">
      <header>
        <h1>Dashboard</h1>
        {user ? (
          <div className="user-info">
            <img src={user.avatar} alt="User Avatar" style={{ width: 50, height: 50, borderRadius: '50%', marginRight: 10 }} />
            <span>Welcome, {user.name}</span>
            <button onClick={logout}>Logout</button>
          </div>
        ) : (
          <button onClick={login} disabled={isLoading}>
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        )}
      </header>
      
      {/* --- Main Content and Notifications --- */}
      
      <main>
        {/* Error Banner */}
        {error && (
          <div className="error-banner" style={{ border: '1px solid red', padding: 10, margin: '10px 0', backgroundColor: '#fee' }}>
            <p>❌ **Error:** {error}</p>
            <button onClick={() => setError(null)} style={{ marginLeft: 10, cursor: 'pointer' }}>x</button>
          </div>
        )}

        {/* Loading Spinner */}
        {isLoading && (
        <div>
  <DotLottieReact
    src="https://lottie.host/95334178-7fab-4c96-a3ba-5948734c0cf0/a0uBzOPfoq.json" // Insert your asset link here!!
    loop
    autoplay
    style={{ width: "150px", height: "150px" }}
  />
  <p>Loading...</p>
</div>
        )}

        {/* Logged-in Content */}
        {user ? (
          <> {/* Fragment to group dashboard content and notifications */}
            <div className="dashboard-content">
              <h2>Welcome to your dashboard, {user.name}!</h2>

              {user.role === 'admin' && (
                <div className="admin-panel" style={{ border: '1px solid #ccc', padding: 15, marginTop: 15 }}>
                  <h3>Admin Controls</h3>
                  <button style={{ margin: 5 }}>Manage Users</button>
                  <button style={{ margin: 5 }}>View Analytics</button>
                  <button style={{ margin: 5 }}>System Settings</button>
                </div>
              )}
            </div>

            {/* Notifications Display (Moved inside the main structure) */}
            <div className="notifications-area" style={{ marginTop: 20 }}>
              {notifications.length > 0 ? (
                <>
                  <h3>Notifications ({notifications.length})</h3>
                  <div className="notifications-list">
                    {notifications.map((notification) => (
                      <div
                        key={notification.id}
                        className={`notification ${notification.type}`}
                        style={{
                          border: `1px solid ${notification.type === 'success' ? 'green' : 'blue'}`,
                          padding: 10,
                          margin: '5px 0',
                          backgroundColor: notification.type === 'success' ? '#efe' : '#eef',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center'
                        }}
                      >
                        <span>{notification.message}</span>
                        <button onClick={() => dismissNotification(notification.id)} style={{ cursor: 'pointer' }}>
                          x
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <p>No new notifications</p>
              )}
            </div>
          </>
        ) : (
          /* Welcome/Prompt to Login Message */
          !isLoading && !error && (
            <div className="welcome-message" style={{ border: '1px dashed #999', padding: 20, textAlign: 'center', marginTop: 30 }}>
              <h2>Please log in to access your dashboard 🔒</h2>
              <p>Click the login button to get started</p>
            </div>
          )
        )}
      </main>
    </div>
  );
}

// Don't forget to export the component so it can be used!
export default Dashboard;