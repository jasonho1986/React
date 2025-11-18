import { useState, useEffect } from 'react';

function RealTimeClock() {
  const [time, setTime] = useState(new Date());
  const [isRunning, setIsRunning] = useState(true);
  const [format24Hour, setFormat24Hour] = useState(false);

  // Helper function to format the time
  const formatTime = (date) => {
    const options = {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: !format24Hour // Uses the state variable format24Hour
    };
    // Using a common locale like 'en-US' for consistency
    return date.toLocaleTimeString('en-US', options);
  };

  // Helper function to format the date
  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Effect to update the time every second (1000ms)
  useEffect(() => {
    let interval;

    if (isRunning) {
      interval = setInterval(() => {
        setTime(new Date());
      }, 1000);
    }

    // Cleanup function: clears the interval when the component unmounts or isRunning changes to false
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isRunning]); // Dependency array: Re-run effect when isRunning changes

  // Effect to update the document title
  // Runs whenever 'time' or 'format24Hour' changes
  useEffect(() => {
    // We use the formatTime function defined inside the component
    document.title = `Clock - ${formatTime(time)}`;

    // Cleanup: Reset title when component unmounts
    return () => {
      document.title = 'React App'; // Or your default title
    };
  }, [time, format24Hour]); // Dependency array: Re-run effect when time or format24Hour changes

  return (
    <div className="clock-container">
      <h1>Simple Real-Time Clock</h1>
      <div className="date">{formatDate(time)}</div>
      <div className="time">{formatTime(time)}</div>

      <div className="controls">
        <button onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? 'Pause' : 'Resume'}
        </button>
        <label>
          <input
            type="checkbox"
            checked={format24Hour}
            onChange={(e) => setFormat24Hour(e.target.checked)}
          />
          24-hour format
        </label>
      </div>

      <div className="status">
        Clock is **{isRunning ? 'running' : 'paused'}**
      </div>
    </div>
  );
}

export default RealTimeClock;