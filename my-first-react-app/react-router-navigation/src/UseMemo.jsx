import { useState, memo } from 'react';

// Remove/Add memo from the code, and observe:
// without memo - rendered regardless which button is clicked.
// with memo - only render when changeName is triggered (props changed)
const ChildComponent = memo(({ name }) => {
  console.log('ChildComponent rendered for:', name);
  return <div>Hello, {name}!</div>;
});

const UseMemo = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('Meow');
  const names = ['John', 'Alice', 'Bob', 'Sarah', 'Mike'];

  const changeName = () => {
    const randomName = names[Math.floor(Math.random() * names.length)];
    setName(randomName);
  };

  // --- The JSX must be returned here, inside the function body ---
  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>

      <button onClick={changeName}>Change Name</button>
      <ChildComponent name={name} />
    </div>
  );
}; // The function is now properly closed after the return statement

export default UseMemo;