// Create a stopwatch application

// Use React state, event handlers and the setTimeout or setInterval functions to manage the timer’s state and actions.

/* Implement start function. */




















import React, { useState } from "react";

function App() {

  const start = () => {

  }

  const pause = () => {

  }

  const stop = () => {

  }

  return (
    <div>
      <button onClick={start}>Start</button>
      <button onClick={pause}>Pause</button>
      <button onClick={stop}>Stop</button>
      <p>Timer: {count}</p>
    </div>
  )
}

export default App;












import React, { useState, useEffect } from "react";

function App() {
  const [timer, setTimer] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let intervalId;

    if (isRunning) {
      intervalId = setInterval(() => {
        setTimer((prevTimer) => prevTimer + 1);
      }, 1000);
    } else {
      clearInterval(intervalId);
    }

    return () => clearInterval(intervalId);
  }, [isRunning]);

  const start = () => {
    setIsRunning(true);
  };

  const pause = () => {
    setIsRunning(false);
  };

  const stop = () => {
    setIsRunning(false);
    setTimer(0);
  };

  return (
    <div>
      <button onClick={start}>Start</button>
      <button onClick={pause}>Pause</button>
      <button onClick={stop}>Stop</button>
      <p>Timer: {timer}</p>
    </div>
  );
}

export default App;
