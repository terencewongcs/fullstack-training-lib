/* What will be logged to the console after the button is clicked: */

class App extends React.Component {
  
  state = { count: 0 };
  
  handleClick = () => {
    this.setState({ 
      count: this.state.count + 1 
    }, () => {
      console.log(`Count: ${this.state.count}`);
    });
    console.log(`Count: ${this.state.count}`);
  };

  render() {
    return (
      <div>
        <h1>Count: {this.state.count}</h1>
        <button onClick={this.handleClick}>Click me!</button>
      </div>
    );
  }
}

// Count: 0
// Count: 1
Initial State: The initial state of count is 0.

Button Click (handleClick function):

When the button is clicked, handleClick is called.
Inside handleClick, setState is used to increment count by 1 (this.state.count + 1).
setState is asynchronous, so React schedules an update to count.
Immediately after calling setState, console.log(Count: ${this.state.count}); logs the current state of count. At this moment, this.state.count still reflects the old value (0), because the state update is not yet processed.
Callback in setState:

The callback function provided to setState (() => { console.log(Count: ${this.state.count}); }) is invoked after the state has been updated and the component has re-rendered.
Here, console.log(Count: ${this.state.count}); logs the updated value of count, which is 1 after incrementing.
