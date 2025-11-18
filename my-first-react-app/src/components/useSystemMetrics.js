// useSystemMetrics.js

import { useState, useEffect, useRef } from 'react';

// Configuration for simulation
const UPDATE_INTERVAL_MS = 1000;
const THRESHOLDS = {
  cpu: 85,
  memory: 90,
  network: 95,
};

/**
 * Custom hook to simulate and manage system metrics.
 * @returns {object} The current metrics, alerts, and threshold values.
 */
export const useSystemMetrics = () => {
  const [metrics, setMetrics] = useState({
    cpu: 0,
    memory: 0,
    network: 0,
  });
  const [alerts, setAlerts] = useState({});
  const intervalRefs = useRef({});

  // Function to simulate a metric increase/decrease
  const simulateMetric = (currentValue) => {
    // Randomly change the value within a reasonable range
    const change = (Math.random() - 0.5) * 5; // Change between -2.5 and +2.5
    let newValue = Math.min(100, Math.max(0, currentValue + change));
    // Keep it more dynamic, but smooth it out slightly by averaging with 50
    newValue = (newValue * 0.9 + 50 * 0.1);
    return parseFloat(newValue.toFixed(2));
  };

  // --- Real-time CPU, Memory, and Network Usage Simulation ---
  // We use separate useEffects to meet the "Multiple useEffect hooks for different metrics" requirement.

  // 1. CPU Monitoring Effect
  useEffect(() => {
    intervalRefs.current.cpu = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        cpu: simulateMetric(prev.cpu),
      }));
    }, UPDATE_INTERVAL_MS);

    // Cleanup: Clear interval when component unmounts
    return () => clearInterval(intervalRefs.current.cpu);
  }, []);

  // 2. Memory Monitoring Effect
  useEffect(() => {
    intervalRefs.current.memory = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        memory: simulateMetric(prev.memory),
      }));
    }, UPDATE_INTERVAL_MS);

    // Cleanup: Clear interval when component unmounts
    return () => clearInterval(intervalRefs.current.memory);
  }, []);

  // 3. Network Monitoring Effect
  useEffect(() => {
    intervalRefs.current.network = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        network: simulateMetric(prev.network),
      }));
    }, UPDATE_INTERVAL_MS);

    // Cleanup: Clear interval when component unmounts
    return () => clearInterval(intervalRefs.current.network);
  }, []);

  // --- Alert System for Threshold Violations ---
  useEffect(() => {
    const newAlerts = {};
    for (const key in metrics) {
      if (metrics[key] > THRESHOLDS[key]) {
        newAlerts[key] = `${key.toUpperCase()} usage is high: ${metrics[key]}%`;
      }
    }
    setAlerts(newAlerts);
  }, [metrics]); // Re-run whenever metrics change

  return { metrics, alerts, THRESHOLDS };
};