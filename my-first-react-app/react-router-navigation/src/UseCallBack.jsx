import { useState, memo, useCallback } from 'react';

// --- Child Component ---
// Uses React.memo for optimization. It will only re-render if its props change.
// The issue is demonstrating that a function prop created on every parent render
// (like the 'without useCallback' one) is considered a new prop, causing re-render.
const ChildComponent = memo(({ name, onButtonClick, label }) => {
  console.log(`🤖 ChildComponent rendered for: ${label}`);
  let borderColor = "blue";
  if (label === "Without useCallback") { borderColor = "red"; }
  if (label === "With useCallback") { borderColor = "green"; }

  return (
    <div style={{ border: `2px solid ${borderColor}`, padding: '10px', margin: '5px' }}>
      <div>Hello, {name}! ({label})</div>
      <button onClick={onButtonClick}>Click me</button>
    </div>
  );
});

// --- Parent Component ---
const UseCallBack = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('React');
  const names = ['John', 'Alice', 'Bob', 'Sarah', 'Mike'];

  // This function doesn't depend on 'count', but it is a function.
  // It is redefined on every render of UseCallBack.
  const changeName = () => {
    const randomName = names[Math.floor(Math.random() * names.length)];
    setName(randomName);
  };

  // 1. Function **WITHOUT** useCallback.
  // This function object is recreated on *every* render of UseCallBack,
  // even if 'count' (which causes a re-render) hasn't changed its value
  // relative to this function's logic.
  // This causes the ChildComponent (RED border) to re-render when 'count' changes.
  const handleClickWithoutCallback = () => {
    console.log('Clicked without useCallback! Current Count:', count);
  };
  
  // 2. Function **WITH** useCallback.
  // The 'useCallback' hook memorizes the function. Since the dependency array [name]
  // only contains 'name', the function is *only* recreated when 'name' changes.
  // This prevents the ChildComponent (GREEN border) from re-rendering when 'count' changes.
  const handleClickWithCallback = useCallback(() => {
    console.log('Clicked with useCallback! Current Name:', name);
  }, [name]); // Dependency on 'name'

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
      <button onClick={changeName}>Change Name</button>

      <hr />

      <h3>Same Component, Different Callback Approaches:</h3>

      {/* RED border - WITHOUT useCallback: Will re-render when 'count' or 'name' changes */}
      <ChildComponent 
        name={name} 
        onButtonClick={handleClickWithoutCallback} 
        label="Without useCallback" 
      />

      {/* GREEN border - WITH useCallback: Will re-render ONLY when 'name' changes */}
      <ChildComponent 
        name={name} 
        onButtonClick={handleClickWithCallback} 
        label="With useCallback" 
      />
    </div>
  );
};

export default UseCallBack;