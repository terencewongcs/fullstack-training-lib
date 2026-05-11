/* Analyze the below code and advise what is wrong with using setState() inside the render() method: */

import React, { Component } from "react";

class App extends Component {
  state = {
	  counter: 0,
  };
 
  render() {
	  this.setState({ counter: this.state.counter + 1 });
	  return <div>Counter: {this.state.counter}</div>;
  }
}

export default App;
// Using setState() inside the render() method is problematic because it causes an infinite loop. Here's why:

// Render Method: The render() method is called to display the component's output.
// setState(): Calling setState() triggers a re-render of the component.
// Infinite Loop: Since setState() is inside the render() method, every time the component re-renders, setState() is called again, causing another re-render, and so on indefinitely.
// To fix this, you should avoid calling setState() inside the render() method. Instead, use lifecycle methods like componentDidMount() or event handlers.



import React, { Component } from "react";

class App extends Component {
  state = {
    counter: 0,
  };

  componentDidMount() {
    this.incrementCounter();
  }

  incrementCounter = () => {
    this.setState({ counter: this.state.counter + 1 });
  };

  render() {
    return <div>Counter: {this.state.counter}</div>;
  }
}

export default App;