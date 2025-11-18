// SystemMonitor.jsx

import React, { useEffect } from 'react';
import { useSystemMetrics } from './useSystemMetrics';

// Key for localStorage persistence
const STORAGE_KEY = 'systemMonitorMetrics';

const SystemMonitor = () => {
  const { metrics, alerts, THRESHOLDS } = useSystemMetrics();

  // --- Data Persistence in localStorage ---
  // Effect to load initial metrics from localStorage
  useEffect(() => {
    const savedMetrics = localStorage.getItem(STORAGE_KEY);
    if (savedMetrics) {
      // Note: In a real app, you would need a way to integrate
      // this initial state back into the `useSystemMetrics` hook's state.
      // For this simplified example, we'll just log it or use a separate state
      // to display 'last saved' data, as directly setting the hook's state
      // from outside might complicate the real-time simulation.
      console.log('Loaded previous metrics from localStorage:', JSON.parse(savedMetrics));
      // In a more robust solution, use a state in this component to show "Last Seen" data.
    }
  }, []);

  // Effect to save current metrics to localStorage every 5 seconds
  useEffect(() => {
    const saveInterval = setInterval(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(metrics));
    }, 5000); // Save every 5 seconds

    // Cleanup: Clear the save interval
    return () => {
      // This fulfills the "Cleanup all intervals" requirement for this persistence logic.
      clearInterval(saveInterval);
    };
  }, [metrics]); // Re-run when metrics change to get the latest values for saving

  // Function to render a single metric bar
  const renderMetric = (name, value, threshold) => {
    const isAlert = value >= threshold;
    const barStyle = {
      width: `${value}%`,
      backgroundColor: isAlert ? 'red' : 'limegreen',
      transition: 'width 0.5s ease-out',
      height: '20px',
      borderRadius: '4px',
    };

    return (
      <div style={{ marginBottom: '20px' }} key={name}>
        <h3 style={{ margin: '0 0 5px 0' }}>{name.toUpperCase()} Usage: <span style={{ color: isAlert ? 'red' : 'black', fontWeight: 'bold' }}>{value}%</span></h3>
        <div style={{ border: '1px solid #ccc', borderRadius: '4px', background: '#f0f0f0' }}>
          <div style={barStyle}></div>
        </div>
        <small style={{ color: '#666' }}>Threshold: {threshold}%</small>
      </div>
    );
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>System Monitor Dashboard 📊</h1>
      <p>Real-time data simulation with cleanup and local storage persistence.</p>

      {/* --- Alert System Display --- */}
      {Object.keys(alerts).length > 0 && (
        <div style={{ padding: '10px', backgroundColor: '#ffe0e0', border: '1px solid red', borderRadius: '5px', marginBottom: '20px' }}>
          <h2>🚨 System Alerts!</h2>
          {Object.values(alerts).map((alert, index) => (
            <p key={index} style={{ margin: '5px 0', fontWeight: 'bold' }}>{alert}</p>
          ))}
        </div>
      )}

      {/* --- Metrics Dashboard --- */}
      <div style={{ border: '1px solid #eee', padding: '20px', borderRadius: '8px' }}>
        {renderMetric('cpu', metrics.cpu, THRESHOLDS.cpu)}
        {renderMetric('memory', metrics.memory, THRESHOLDS.memory)}
        {renderMetric('network', metrics.network, THRESHOLDS.network)}
      </div>

      <small style={{ marginTop: '20px', display: 'block', color: '#888' }}>
        Data is being saved to localStorage every 5 seconds. Check your browser's Application tab!
      </small>
    </div>
  );
};

export default SystemMonitor;

// To run this:
// 1. Save the first block as 'useSystemMetrics.js'
// 2. Save the second block as 'SystemMonitor.jsx'
// 3. Import and render <SystemMonitor /> in your main App.js file.