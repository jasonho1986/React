import { useState, useMemo } from 'react';

const UseMemoHook = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');

  // Expensive calculation (simulated)
  const calcSimulation = useMemo(() => {
    console.log('Calculating value...');
    let result = 0;
    // The calculation depends only on 'count'
    for (let i = 0; i < 20000; i++) {
      result += count;
    }
    return result;
  }, [count]); // Dependency array ensures recalculation only when 'count' changes

  // The functional component must return the JSX
  return (
    <div>
      <h2>Count: {count}</h2>
      {/* The expensive result is displayed here */}
      <h3>Result: {calcSimulation}</h3> 

      <button onClick={() => setCount(count + 10000)}>Increment Count</button>

      <hr />
      <input 
        type="text" 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
        placeholder="Type your name" 
      />
      <p>Name: {name}</p>
    </div>
  );
}; // Correct position for the component's closing brace

export default UseMemoHook;