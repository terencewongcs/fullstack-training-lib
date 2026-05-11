/* What's wrong with below codes */

import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  }

  return (
    <div>
      <button onClick={increment()}>Increment</button>
      <p>Count: {count}</p>
    </div>
  )
}

export default App;

// The issue with the provided code is that the increment function is being called immediately when the component renders, instead of being passed as a reference to the onClick event handler. This causes the counter to increment automatically when the component renders, and clicking the button will not increment the count as expected.

import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <button onClick={increment}>Increment</button>
      <p>Count: {count}</p>
    </div>
  );
}

export default App;