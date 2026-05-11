// What is wrong with using async/await in a useEffect hook in reference to the below code snippet?

import { useEffect, useState } from "react"

function App() {
  const [data, setData] = useState([]);

  useEffect(async () => {
    const response = await fetch("https://yesno.wtf/api");
    const json = await response.json();
    setData(json);

  }, []);

  return <div>{data.answer}</div>;
}

export default App;


Using async/await directly in a useEffect hook is problematic because the useEffect function should return either undefined or a cleanup function, not a promise. Declaring the effect function as async makes it return a promise, which React expects to be a cleanup function but can't handle properly.

Corrected Code:
To use async/await within a useEffect, define an async function inside the effect and call it:

jsx
Copy code
import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("https://yesno.wtf/api");
      const json = await response.json();
      setData(json);
    };

    fetchData();
  }, []);

  return <div>{data ? data.answer : "Loading..."}</div>;
}

export default App;
Explanation:
Define an Async Function: Inside useEffect, define an async function fetchData.
Call the Async Function: Call fetchData inside the useEffect. This keeps the effect function itself synchronous and compliant with React's expectations.
Loading State: Initialize data with null and render a loading message until the data is fetched.
Summary:
Avoid async in useEffect directly: Declaring useEffect as async makes it return a promise, which is not suitable for the useEffect cleanup function.
Use Inner Function: Define an async function inside the effect and invoke it. This keeps the useEffect function synchronous and prevents unexpected behavior.